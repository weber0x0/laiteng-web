import { createClient } from 'next-sanity';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
dotenv.config({ path: '.env.local' });

// Validate required environment variables
const requiredEnvVars = ['NEXT_PUBLIC_SANITY_PROJECT_ID', 'NEXT_PUBLIC_SANITY_DATASET'];
for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
        console.error(`❌ Missing required environment variable: ${envVar}`);
        console.error(`Please create a .env.local file with the following variables:`);
        console.error(`NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here`);
        console.error(`NEXT_PUBLIC_SANITY_DATASET=production`);
        process.exit(1);
    }
}

console.log('✅ Environment variables loaded successfully');
// We need a token for write access! The public client is read-only usually.
// Wait, I don't have a write token. The user needs to provide one or I need to use `sanity login` session?
// `next-sanity` client with just projectId is read-only.
// I need a token with write permissions.
// OR I can use the `sanity` CLI to import? `sanity dataset import` accepts a NDJSON file.
// That might be easier. I can convert JSON to NDJSON and use `npx sanity dataset import`.
// But I need to handle images. `sanity dataset import` can handle image URLs if formatted correctly?
// No, usually it expects assets to be already uploaded or referenced.

// Let's try to use the client. But I need a token.
// I can ask the user to get a token, OR I can try to rely on `npx sanity login` credentials if I use the `@sanity/cli` packages?
// No, the simplest way is to ask the user for a token, OR use `npx sanity dataset import` which uses the logged-in user's credentials.

// Strategy Change:
// 1. Create a script to convert `products.json` to a Sanity-compatible NDJSON file.
// 2. Use `npx sanity dataset import data/products.ndjson` to import it.
// This avoids needing a token in the script because `npx sanity` uses the local login session.

// However, handling images with NDJSON import is tricky.
// Sanity import supports uploading images if the field is `_type: 'image'` and `_sanityAsset: 'image@file:///path/to/image.jpg'`.
// I can point to the local files in `public/images/...`.

// Let's try this approach. It's much more robust for authentication.

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const productsPath = path.join(__dirname, '../data/products.json');
const products = JSON.parse(fs.readFileSync(productsPath, 'utf-8'));

const ndjson = [];

// Helper to create category if not exists (we can't easily check existence in NDJSON stream, so we just emit them. Sanity import handles IDs)
// We will generate deterministic IDs for categories based on their names.

function generateId(str) {
    return str.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
}

const categories = new Set();

products.forEach(product => {
    // 1. Handle Category
    if (product.category) {
        const catId = `category-${generateId(product.category)}`;
        if (!categories.has(catId)) {
            ndjson.push({
                _id: catId,
                _type: 'category',
                title: product.category,
                slug: { _type: 'slug', current: generateId(product.category) }
            });
            categories.add(catId);
        }
    }

    // 2. Handle Product
    const productId = product.id || `product-${generateId(product.name)}`;

    // Transform specs
    const specifications = product.specs ? Object.entries(product.specs).map(([key, value]) => ({
        _key: key, // Add a key for array items
        label: key,
        value: value
    })) : [];

    // Handle Image
    // We assume the image path is relative to the project root, e.g., "/images/products/tq-black.jpg"
    // Sanity import expects `image@file://./public/images/products/tq-black.jpg`
    let mainImage = undefined;
    if (product.images && product.images.length > 0) {
        const imagePath = product.images[0];
        // Remove leading slash
        const relativePath = imagePath.startsWith('/') ? imagePath.slice(1) : imagePath;
        // Construct absolute path or relative to where we run the command
        // We will run from project root.
        mainImage = {
            _type: 'image',
            _sanityAsset: `image@file://./public/${relativePath}`
        };
    }

    const doc = {
        _id: productId,
        _type: 'product',
        title: product.name,
        slug: { _type: 'slug', current: productId }, // Use ID as slug for simplicity or generate from name
        sku: product.sku,
        nsn: product.nsn,
        description: product.description,
        features: product.features,
        specifications: specifications,
        certifications: product.certifications,
        categories: product.category ? [{
            _type: 'reference',
            _ref: `category-${generateId(product.category)}`
        }] : []
    };

    if (mainImage) {
        doc.mainImage = mainImage;
    }

    ndjson.push(doc);
});

// Write NDJSON
const outputPath = path.join(__dirname, '../data/products.ndjson');
const outputContent = ndjson.map(doc => JSON.stringify(doc)).join('\n');
fs.writeFileSync(outputPath, outputContent);

console.log(`Generated NDJSON at ${outputPath}`);
