import { createClient } from 'next-sanity';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '.env.local' });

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

const client = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
    apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01',
    useCdn: false,
    token: process.env.SANITY_API_TOKEN,
});

const DEFAULT_PROMPT = `你是一位专业的战术医疗产品内容生成专家。请根据产品名称生成完整的产品信息。

产品名称：{productName}

【重要】请严格按照以下JSON格式返回，不要添加任何解释文字：

{
  "name": "产品全称",
  "shortDescription": "50-100字的简短描述，用于SEO和列表展示",
  "description": "<p>200-300字的HTML格式详细描述</p>",
  "features": ["特点1", "特点2", "特点3", "特点4", "特点5"],
  "specifications": [
    {"label": "规格名称1", "value": "规格值1"},
    {"label": "规格名称2", "value": "规格值2"}
  ],
  "certifications": ["CE", "FDA", "TCCC"]
}

请生成该产品的真实、专业的内容。只返回JSON对象，不要任何其他文字。`;

async function setDefaultPrompt() {
    try {
        const settings = await client.fetch('*[_type == "settings"][0]');

        if (!settings) {
            console.log('创建新的 settings 文档...');
            await client.createOrReplace({
                _id: 'siteSettings',
                _type: 'settings',
                defaultPrompt: DEFAULT_PROMPT,
            });
            console.log('✅ 默认提示词已设置！');
        } else {
            console.log('更新现有 settings...');
            await client.createOrReplace({
                ...settings,
                defaultPrompt: DEFAULT_PROMPT,
            });
            console.log('✅ 默认提示词已更新！');
        }

        console.log('\n📝 提示词预览:');
        console.log(DEFAULT_PROMPT);
    } catch (error) {
        console.error('❌ 错误:', error);
    }
}

setDefaultPrompt();
