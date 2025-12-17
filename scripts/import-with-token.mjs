import { createClient } from '@sanity/client';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '.env.local' });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Validate required environment variables
const requiredEnvVars = ['NEXT_PUBLIC_SANITY_PROJECT_ID', 'NEXT_PUBLIC_SANITY_DATASET', 'SANITY_API_TOKEN'];
for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
        console.error(`❌ Missing required environment variable: ${envVar}`);
        console.error(`Please create a .env.local file with the following variables:`);
        console.error(`NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here`);
        console.error(`NEXT_PUBLIC_SANITY_DATASET=production`);
        console.error(`SANITY_API_TOKEN=your_sanity_api_token_here`);
        process.exit(1);
    }
}

console.log('✅ Environment variables loaded successfully');

// Create client with write token
const client = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-11-29',
    token: process.env.SANITY_API_TOKEN,
    useCdn: false
});

const productsPath = path.join(__dirname, '../data/products.json');
const products = JSON.parse(fs.readFileSync(productsPath, 'utf-8'));

console.log(`📦 准备导入 ${products.length} 个产品...`);

// Helper to create slug
function generateSlug(str) {
    return str.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
}

// Track categories
const categories = new Map();

async function importData() {
    try {
        // Step 1: Create categories
        console.log('\n📁 创建分类...');
        for (const product of products) {
            if (product.category && !categories.has(product.category)) {
                const categorySlug = generateSlug(product.category);
                const categoryDoc = {
                    _type: 'category',
                    _id: `category-${categorySlug}`,
                    title: product.category,
                    slug: {
                        _type: 'slug',
                        current: categorySlug
                    },
                    description: `${product.category} 相关产品`
                };

                const result = await client.createOrReplace(categoryDoc);
                categories.set(product.category, result._id);
                console.log(`  ✅ 创建分类: ${product.category}`);
            }
        }

        // Step 2: Create products
        console.log('\n📦 创建产品...');
        for (const product of products) {
            const productSlug = product.id || generateSlug(product.name);

            // Transform specs to array format
            const specifications = product.specs
                ? Object.entries(product.specs).map(([key, value]) => ({
                    _key: key.toLowerCase().replace(/\s/g, '-'),
                    label: key,
                    value: value
                }))
                : [];

            const productDoc = {
                _type: 'product',
                _id: productSlug,
                title: product.name,
                slug: {
                    _type: 'slug',
                    current: productSlug
                },
                sku: product.sku,
                nsn: product.nsn,
                description: product.description,
                features: product.features || [],
                specifications: specifications,
                certifications: product.certifications || [],
                categories: product.category ? [{
                    _type: 'reference',
                    _ref: categories.get(product.category)
                }] : []
            };

            const result = await client.createOrReplace(productDoc);
            console.log(`  ✅ 创建产品: ${product.name}`);
        }

        console.log('\n🎉 数据导入成功！');
        console.log(`   - ${categories.size} 个分类`);
        console.log(`   - ${products.length} 个产品`);
        console.log('\n请访问 http://localhost:3000/products 查看结果');

    } catch (error) {
        console.error('\n❌ 导入失败:', error.message);
        throw error;
    }
}

importData();
