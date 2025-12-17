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

async function checkSettings() {
    try {
        const settings = await client.fetch('*[_type == "settings"][0]');
        console.log('Settings found:', !!settings);
        if (settings) {
            console.log('AI Models:', settings.aiModels?.length);
            settings.aiModels?.forEach((m: any) => {
                console.log(`- Model: ${m.name}`);
                console.log(`  Provider: ${m.provider}`);
                console.log(`  Enabled: ${m.enabled}`);
                console.log(`  Has API Key: ${!!m.apiKey}`);
                console.log(`  API Key Length: ${m.apiKey?.length}`);
                console.log(`  Endpoint: ${m.apiEndpoint}`);
            });
        }
    } catch (error) {
        console.error('Error fetching settings:', error);
    }
}

checkSettings();
