const { createClient } = require('next-sanity');

const client = createClient({
    projectId: 'vddt9tau',
    dataset: 'production',
    apiVersion: '2024-01-01',
    useCdn: false,
});

async function checkImages() {
    try {
        console.log('Fetching products...');
        const products = await client.fetch(`*[_type == "product"]{
            title,
            "hasMainImage": defined(mainImage),
            "hasImages": defined(images) && count(images) > 0,
            mainImage,
            images
        }`);

        console.log('Product Image Check:');
        if (products.length === 0) {
            console.log('No products found.');
        }
        products.forEach(p => {
            console.log(`Product: ${p.title}`);
            console.log(`- Main Image: ${p.hasMainImage ? 'SET' : 'MISSING'}`);
            console.log(`- Gallery Images: ${p.hasImages ? 'SET (' + p.images.length + ')' : 'MISSING'}`);
        });
    } catch (error) {
        console.error('Error fetching:', error);
    }
}

checkImages();
