// 图片功能测试脚本
// 注意：使用ES6模块语法
import { urlFor } from '../sanity/lib/image.js';

// 测试图片数据
const testImages = [
  {
    _type: 'image',
    asset: {
      _ref: 'image-cbf4981973d8b5979718c874e90521c07974a1a4-803x804-jpg',
      _type: 'reference'
    }
  },
  {
    _type: 'image', 
    asset: {
      _ref: 'image-9608ab9f009f7039e77f7dc9045f55597b758ec5-803x804-jpg',
      _type: 'reference'
    }
  }
];

console.log('🧪 开始测试Sanity图片URL生成...\n');

testImages.forEach((image, index) => {
  try {
    const imageUrl = urlFor(image).width(600).url();
    console.log(`✅ 测试图片 ${index + 1}:`);
    console.log(`   URL: ${imageUrl}`);
    console.log(`   状态: 成功生成\n`);
  } catch (error) {
    console.log(`❌ 测试图片 ${index + 1} 失败:`);
    console.log(`   错误: ${error.message}\n`);
  }
});

// 测试环境变量
console.log('🔍 环境变量检查:');
console.log(`   SANITY_PROJECT_ID: ${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '未设置'}`);
console.log(`   SANITY_DATASET: ${process.env.NEXT_PUBLIC_SANITY_DATASET || '未设置'}`);

// 访问本地服务器测试页面
console.log('\n🌐 建议测试的URL:');
console.log('   首页: http://localhost:3001/');
console.log('   产品列表: http://localhost:3001/products');
console.log('   产品详情: http://localhost:3001/products/trauma-bandage');