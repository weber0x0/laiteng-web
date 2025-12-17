/**
 * Blog Seed Script - 创建 5 篇专业医疗博客文章
 * 运行方式: npx tsx scripts/seed-blog.ts
 */

import { createClient } from '@sanity/client';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const client = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
    apiVersion: '2024-11-29',
    token: process.env.SANITY_API_TOKEN,
    useCdn: false,
});

interface BlogPost {
    _type: 'blogPost';
    title: string;
    slug: { _type: 'slug'; current: string };
    excerpt: string;
    content: string;
    category: 'news' | 'industry' | 'technical' | 'product';
    tags: string[];
    author: string;
    isPublished: boolean;
    publishedAt: string;
    seo: {
        metaTitle: string;
        metaDescription: string;
        keywords: string[];
    };
}

const blogPosts: BlogPost[] = [
    {
        _type: 'blogPost',
        title: 'TCCC战术战伤救护指南：黄金时间的生死抉择',
        slug: { _type: 'slug', current: 'tccc-tactical-combat-casualty-care-guide' },
        excerpt: '深入解析TCCC（战术战伤救护）核心原则，了解如何在战场或紧急环境中进行有效的伤员救治，把握"黄金小时"内的关键救治措施。',
        content: `
<article>
  <h2>什么是TCCC？</h2>
  <p>战术战伤救护（Tactical Combat Casualty Care, TCCC）是由美国军方特种作战医学委员会（CoTCCC）制定的战场急救标准。自1996年首次发布以来，TCCC已成为全球军事和战术医疗的黄金标准。</p>
  
  <h2>TCCC的三个救护阶段</h2>
  
  <h3>1. 火线救护（Care Under Fire）</h3>
  <p>在敌方火力威胁下进行的紧急救治：</p>
  <ul>
    <li>首要任务：消除威胁、寻求掩护</li>
    <li>关键操作：止血带应用于大量出血的肢体</li>
    <li>原则：自救互救，快速行动</li>
  </ul>
  
  <h3>2. 战术区域救护（Tactical Field Care）</h3>
  <p>在相对安全的环境下进行的系统评估和治疗：</p>
  <ul>
    <li>MARCH原则：大出血(Massive hemorrhage)、气道(Airway)、呼吸(Respiration)、循环(Circulation)、体温(Hypothermia)</li>
    <li>全面检查和处理伤口</li>
    <li>建立静脉通路，给予液体复苏</li>
  </ul>
  
  <h3>3. 战术后送救护（Tactical Evacuation Care）</h3>
  <p>在转运过程中持续的医疗监护和治疗。</p>
  
  <h2>TCCC核心装备</h2>
  <p>每位战术人员应配备的基本医疗装备：</p>
  <ul>
    <li><strong>止血带</strong>：CAT或SOFT-T等认证产品</li>
    <li><strong>止血敷料</strong>：壳聚糖或高岭土止血纱布</li>
    <li><strong>胸封贴</strong>：处理开放性气胸</li>
    <li><strong>鼻咽通气道</strong>：保持呼吸道通畅</li>
    <li><strong>弹性绷带</strong>：加压包扎</li>
  </ul>
  
  <h2>结语</h2>
  <p>正确的TCCC训练和优质的医疗装备配合，可以将战场伤亡率降低50%以上。涞腾医疗致力于为全球专业人员提供符合TCCC标准的高品质医疗装备。</p>
</article>
        `,
        category: 'technical',
        tags: ['TCCC', '战术医疗', '急救培训', '军事医学'],
        author: '涞腾医疗',
        isPublished: true,
        publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        seo: {
            metaTitle: 'TCCC战术战伤救护完整指南 | 涞腾医疗',
            metaDescription: '深入解析TCCC战术战伤救护核心原则，覆盖火线救护、战术区域救护、后送救护三阶段，掌握黄金时间内的关键救治措施。',
            keywords: ['TCCC', '战术战伤救护', '军事医学', '急救培训', '战场急救'],
        },
    },
    {
        _type: 'blogPost',
        title: '止血带使用完全指南：如何正确应用CAT止血带',
        slug: { _type: 'slug', current: 'tourniquet-application-complete-guide' },
        excerpt: '止血带是控制肢体大量出血最有效的工具。本文详细讲解CAT止血带的正确使用方法、常见错误和最佳实践。',
        content: `
<article>
  <h2>止血带的重要性</h2>
  <p>据统计，在战场和民用创伤中，可预防的死亡中有60%是由于失血过多造成的。正确使用止血带可以在几秒内控制危及生命的大量出血。</p>
  
  <h2>何时使用止血带？</h2>
  <p>以下情况应立即使用止血带：</p>
  <ul>
    <li>肢体大量出血，直接加压无法控制</li>
    <li>肢体不完全或完全离断</li>
    <li>多处伤者需要同时处理时</li>
    <li>威胁环境下需要快速止血</li>
  </ul>
  
  <h2>CAT止血带使用步骤</h2>
  
  <h3>步骤1：定位</h3>
  <p>将止血带放置在出血部位<strong>近心端</strong>，距离伤口至少5厘米（约2-3英寸）以上。优先选择暴露的皮肤区域。</p>
  
  <h3>步骤2：穿过扣环</h3>
  <p>将止血带末端穿过塑料扣环，拉紧使止血带紧贴皮肤。</p>
  
  <h3>步骤3：旋转风车棒</h3>
  <p>旋转风车棒（Windlass），直到出血完全停止。通常需要旋转3-4圈。</p>
  
  <h3>步骤4：固定</h3>
  <p>将风车棒卡入固定夹，用维可牢带缠绕固定。</p>
  
  <h3>步骤5：记录时间</h3>
  <p>在伤者额头或止血带上标记应用时间（使用"T"和时间格式）。</p>
  
  <h2>常见错误</h2>
  <ul>
    <li>❌ 止血带绑得太松</li>
    <li>❌ 位置太靠近伤口</li>
    <li>❌ 绑在关节上</li>
    <li>❌ 忘记记录时间</li>
    <li>❌ 过早松开止血带</li>
  </ul>
  
  <h2>止血带的安全时限</h2>
  <p>现代研究表明，止血带可以安全使用2小时以上。专业医疗团队会在适当时机评估是否需要转换为其他止血方式。</p>
  
  <blockquote>
    <p>"一个止血带比输血更便宜。" — TCCC培训格言</p>
  </blockquote>
</article>
        `,
        category: 'technical',
        tags: ['止血带', 'CAT', '急救技能', '出血控制'],
        author: '涞腾医疗',
        isPublished: true,
        publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        seo: {
            metaTitle: '止血带使用完全指南：CAT止血带正确应用方法',
            metaDescription: '详细讲解CAT止血带的正确使用步骤、常见错误和最佳实践。掌握这项技能可以在紧急情况下挽救生命。',
            keywords: ['止血带', 'CAT止血带', '急救培训', '出血控制', '战术医疗'],
        },
    },
    {
        _type: 'blogPost',
        title: '壳聚糖vs高岭土：两大止血材料深度对比',
        slug: { _type: 'slug', current: 'chitosan-vs-kaolin-hemostatic-comparison' },
        excerpt: '壳聚糖和高岭土是目前市场上最主流的两种止血敷料成分。本文从作用机制、临床效果和应用场景等角度进行全面对比。',
        content: `
<article>
  <h2>止血敷料的发展历程</h2>
  <p>从传统的纱布加压，到现代的生物活性止血材料，止血技术经历了革命性的进步。壳聚糖（Chitosan）和高岭土（Kaolin）是目前获得FDA批准的两大主流止血成分。</p>
  
  <h2>壳聚糖（Chitosan）</h2>
  
  <h3>来源与机制</h3>
  <p>壳聚糖提取自虾蟹等甲壳类动物的外壳，是一种天然多糖。其止血机制：</p>
  <ul>
    <li>正电荷特性吸附红细胞</li>
    <li>促进血小板聚集</li>
    <li>形成物理凝胶封堵伤口</li>
    <li>具有天然抗菌特性</li>
  </ul>
  
  <h3>代表产品</h3>
  <p>HemCon、Celox、ChitoGauze 等</p>
  
  <h3>优势</h3>
  <ul>
    <li>✓ 不依赖凝血级联反应，对抗凝患者有效</li>
    <li>✓ 不产生热能，减少组织损伤</li>
    <li>✓ 具有抗菌特性</li>
    <li>✓ 生物可降解，可被人体吸收</li>
  </ul>
  
  <h2>高岭土（Kaolin）</h2>
  
  <h3>来源与机制</h3>
  <p>高岭土是一种天然黏土矿物。其止血机制：</p>
  <ul>
    <li>激活凝血因子XII</li>
    <li>加速凝血级联反应</li>
    <li>吸收血液中的水分</li>
  </ul>
  
  <h3>代表产品</h3>
  <p>QuikClot Combat Gauze 等</p>
  
  <h3>优势</h3>
  <ul>
    <li>✓ 无过敏源风险</li>
    <li>✓ 稳定性高，保质期长</li>
    <li>✓ 成本相对较低</li>
  </ul>
  
  <h2>临床对比数据</h2>
  <table>
    <thead>
      <tr>
        <th>指标</th>
        <th>壳聚糖</th>
        <th>高岭土</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>平均止血时间</td>
        <td>45-60秒</td>
        <td>60-90秒</td>
      </tr>
      <tr>
        <td>抗凝患者有效性</td>
        <td>高</td>
        <td>中</td>
      </tr>
      <tr>
        <td>产热反应</td>
        <td>无</td>
        <td>轻微</td>
      </tr>
      <tr>
        <td>过敏风险</td>
        <td>甲壳类过敏者慎用</td>
        <td>极低</td>
      </tr>
    </tbody>
  </table>
  
  <h2>如何选择？</h2>
  <p>两种材料都是经过验证的有效止血方案。选择时应考虑：</p>
  <ul>
    <li>使用者是否有已知过敏史</li>
    <li>预期使用场景（战术 vs 医院）</li>
    <li>储存条件和保质期需求</li>
    <li>预算因素</li>
  </ul>
</article>
        `,
        category: 'industry',
        tags: ['壳聚糖', '高岭土', '止血材料', '产品对比', '医疗科技'],
        author: '涞腾医疗',
        isPublished: true,
        publishedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        seo: {
            metaTitle: '壳聚糖vs高岭土：止血材料深度对比分析',
            metaDescription: '全面对比壳聚糖和高岭土两大止血材料的作用机制、临床效果和应用场景，帮助您做出明智的产品选择。',
            keywords: ['壳聚糖', '高岭土', '止血敷料', 'Celox', 'QuikClot'],
        },
    },
    {
        _type: 'blogPost',
        title: '开放性气胸急救：胸封贴的正确使用方法',
        slug: { _type: 'slug', current: 'chest-seal-open-pneumothorax-guide' },
        excerpt: '开放性气胸是一种危及生命的创伤。了解如何识别开放性气胸并正确使用胸封贴进行紧急处理。',
        content: `
<article>
  <h2>什么是开放性气胸？</h2>
  <p>开放性气胸（俗称"吸吮性胸部创伤"）是指胸壁有贯穿伤，导致胸腔与外界相通。空气在呼吸时进出胸腔，导致肺脏无法正常扩张。</p>
  
  <h2>识别开放性气胸</h2>
  <p>常见体征：</p>
  <ul>
    <li>胸部贯穿伤（枪伤、刺伤、穿刺伤）</li>
    <li>呼吸时伤口发出"嘶嘶"或"吸吮"声</li>
    <li>呼吸困难、发绀</li>
    <li>伤口周围可能有气泡</li>
    <li>心率加快，血压下降</li>
  </ul>
  
  <h2>为什么需要胸封贴？</h2>
  <p>胸封贴（Chest Seal）用于封闭胸壁开放性伤口，防止空气进入胸腔，同时允许胸腔内积聚的空气和血液排出。</p>
  
  <h2>胸封贴类型</h2>
  
  <h3>非通气型胸封贴</h3>
  <ul>
    <li>完全密封伤口</li>
    <li>适用于医疗人员在场监护</li>
    <li>需要密切观察张力性气胸的发展</li>
  </ul>
  
  <h3>通气型胸封贴（推荐）</h3>
  <ul>
    <li>单向阀设计</li>
    <li>允许胸腔内气体排出</li>
    <li>减少张力性气胸风险</li>
    <li>适用于战术和急救场景</li>
  </ul>
  
  <h2>使用步骤</h2>
  <ol>
    <li><strong>暴露伤口</strong>：剪开或撕开衣物，完全暴露伤口</li>
    <li><strong>清洁表面</strong>：用纱布快速擦去血液和碎屑，使胸封贴能粘附</li>
    <li><strong>检查进出口</strong>：高速弹丸可能有进出两个伤口，都需要封闭</li>
    <li><strong>应用胸封贴</strong>：撕开包装，将胸封贴平整贴覆在伤口上，确保边缘密封</li>
    <li><strong>持续监测</strong>：观察伤者呼吸和生命体征</li>
  </ol>
  
  <h2>注意事项</h2>
  <ul>
    <li>⚠️ 如果使用非通气型胸封贴，出现呼吸恶化时需要"打嗝"释放压力</li>
    <li>⚠️ 胸封贴是临时处理措施，伤者需要尽快转运到医疗机构</li>
    <li>⚠️ 检查背部是否有出口伤</li>
    <li>⚠️ 多个胸部伤口都需要封闭</li>
  </ul>
  
  <h2>产品推荐</h2>
  <p>涞腾医疗提供符合TCCC标准的通气型和非通气型胸封贴产品，适用于军事、执法和急救场景。</p>
</article>
        `,
        category: 'technical',
        tags: ['胸封贴', '气胸', '急救技术', '胸部创伤', 'TCCC'],
        author: '涞腾医疗',
        isPublished: true,
        publishedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
        seo: {
            metaTitle: '开放性气胸急救：胸封贴使用完全指南',
            metaDescription: '了解如何识别开放性气胸并正确使用胸封贴进行紧急处理。包括通气型和非通气型胸封贴的使用区别和注意事项。',
            keywords: ['胸封贴', '开放性气胸', '急救', 'TCCC', '胸部创伤'],
        },
    },
    {
        _type: 'blogPost',
        title: '如何配置专业IFAK急救包：必备物品清单',
        slug: { _type: 'slug', current: 'ifak-first-aid-kit-essential-items' },
        excerpt: '个人急救包（IFAK）是每位战术人员和户外爱好者的必备装备。本文提供专业IFAK配置建议和物品清单。',
        content: `
<article>
  <h2>什么是IFAK？</h2>
  <p>IFAK（Individual First Aid Kit）是个人随身携带的急救包，设计用于处理常见的战术和创伤紧急情况。与传统急救包不同，IFAK专注于挽救生命的创伤处理。</p>
  
  <h2>IFAK设计原则</h2>
  <ul>
    <li><strong>便携性</strong>：小巧轻便，可固定在腰带或装备上</li>
    <li><strong>可及性</strong>：双手都能快速取用</li>
    <li><strong>针对性</strong>：针对最常见和最致命的创伤类型</li>
    <li><strong>标准化</strong>：物品布局一致，便于训练和使用</li>
  </ul>
  
  <h2>标准IFAK配置清单</h2>
  
  <h3>🔴 出血控制（最重要）</h3>
  <ul>
    <li>✓ 止血带 x1-2（CAT Gen 7或SOFT-T Wide）</li>
    <li>✓ 止血纱布 x1-2卷（壳聚糖或高岭土）</li>
    <li>✓ 加压绷带/以色列绷带 x1</li>
    <li>✓ 止血粉（可选）</li>
  </ul>
  
  <h3>🟡 气道管理</h3>
  <ul>
    <li>✓ 鼻咽通气道（NPA）x1，配润滑剂</li>
    <li>✓ 胸封贴 x2（通气型推荐）</li>
    <li>✓ 减压针（专业人员使用）</li>
  </ul>
  
  <h3>🟢 包扎与固定</h3>
  <ul>
    <li>✓ 弹性绷带 x1-2</li>
    <li>✓ 医用胶带 x1</li>
    <li>✓ 三角巾 x1</li>
  </ul>
  
  <h3>🔵 辅助物品</h3>
  <ul>
    <li>✓ 医用手套 x2副</li>
    <li>✓ 创伤剪刀/EMT剪刀 x1</li>
    <li>✓ 急救毯/太空毯 x1</li>
    <li>✓ 标记笔 x1</li>
    <li>✓ 伤者卡（记录信息）</li>
  </ul>
  
  <h2>IFAK布局建议</h2>
  <p>按照使用频率和紧急程度排列物品：</p>
  <ol>
    <li><strong>最外层</strong>：止血带（可能需要秒级取用）</li>
    <li><strong>中层</strong>：止血纱布、压力绷带</li>
    <li><strong>内层</strong>：胸封贴、NPA、其他物品</li>
  </ol>
  
  <h2>保养与检查</h2>
  <ul>
    <li>📅 每月检查一次物品完整性</li>
    <li>📅 检查并更换过期物品</li>
    <li>📅 确保包装完整无破损</li>
    <li>📅 练习取用和使用各项物品</li>
  </ul>
  
  <h2>专业建议</h2>
  <blockquote>
    <p>最好的IFAK是你实际会携带的那个。选择质量可靠、布局合理的产品，并进行充分的训练。</p>
  </blockquote>
  
  <p>涞腾医疗提供预配置的专业IFAK套装，以及各种单品供您自行配置。所有产品均符合TCCC标准。</p>
</article>
        `,
        category: 'product',
        tags: ['IFAK', '急救包', '装备配置', '战术医疗', '户外急救'],
        author: '涞腾医疗',
        isPublished: true,
        publishedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
        seo: {
            metaTitle: '专业IFAK急救包配置指南：必备物品完整清单',
            metaDescription: '详细的IFAK个人急救包配置建议，包括止血带、止血纱布、胸封贴等必备物品清单和布局建议。',
            keywords: ['IFAK', '急救包', '战术医疗', '急救装备', '创伤急救'],
        },
    },
];

async function seedBlogPosts() {
    console.log('🚀 开始创建博客文章...\n');

    for (const post of blogPosts) {
        try {
            // Check if post already exists
            const existing = await client.fetch(
                `*[_type == "blogPost" && slug.current == $slug][0]`,
                { slug: post.slug.current }
            );

            if (existing) {
                console.log(`⏭️  跳过 "${post.title}" (已存在)`);
                continue;
            }

            const result = await client.create(post);
            console.log(`✅ 创建成功: "${post.title}"`);
            console.log(`   Slug: ${post.slug.current}`);
            console.log(`   分类: ${post.category}\n`);
        } catch (error) {
            console.error(`❌ 创建失败: "${post.title}"`, error);
        }
    }

    console.log('\n🎉 博客文章创建完成！');
    console.log('   访问 /blog 查看文章列表');
}

seedBlogPosts().catch(console.error);
