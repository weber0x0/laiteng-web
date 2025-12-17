import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'settings',
    title: 'Settings',
    type: 'document',
    fields: [
        defineField({
            name: 'siteName',
            title: 'Site Name',
            type: 'string',
        }),
        defineField({
            name: 'siteUrl',
            title: 'Site URL',
            type: 'url',
        }),
        // AI 模型配置（支持多个）
        defineField({
            name: 'aiModels',
            title: 'AI 模型列表',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        {
                            name: 'name',
                            title: '模型名称',
                            type: 'string',
                            description: '显示名称，如 "DeepSeek V3"',
                            validation: Rule => Rule.required(),
                        },
                        {
                            name: 'apiEndpoint',
                            title: 'API 端点',
                            type: 'url',
                            description: 'API 完整 URL',
                            validation: Rule => Rule.required(),
                        },
                        {
                            name: 'apiKey',
                            title: 'API Key',
                            type: 'string',
                            description: 'API 密钥',
                            validation: Rule => Rule.required(),
                        },
                        {
                            name: 'modelName',
                            title: '模型名称',
                            type: 'string',
                            description: '具体模型名，如 "deepseek-chat"',
                            validation: Rule => Rule.required(),
                        },
                        {
                            name: 'provider',
                            title: 'Provider 类型',
                            type: 'string',
                            options: {
                                list: [
                                    { title: 'OpenAI 兼容（DeepSeek、豆包、Groq等）', value: 'openai' },
                                    { title: 'Anthropic (Claude)', value: 'anthropic' },
                                    { title: 'Google (Gemini)', value: 'google' },
                                    { title: '自定义', value: 'custom' },
                                ],
                            },
                            initialValue: 'openai',
                            validation: Rule => Rule.required(),
                        },
                        {
                            name: 'enabled',
                            title: '启用',
                            type: 'boolean',
                            initialValue: true,
                        },
                        {
                            name: 'isDefault',
                            title: '默认模型',
                            type: 'boolean',
                            initialValue: false,
                        },
                    ],
                    preview: {
                        select: {
                            title: 'name',
                            subtitle: 'provider',
                        },
                    },
                },
            ],
        }),
        // 默认提示词模板
        defineField({
            name: 'defaultPrompt',
            title: '默认提示词模板',
            type: 'text',
            rows: 15,
            description: '用于生成产品内容的提示词，{productName} 会被替换为实际产品名称',
            initialValue: `你是一位专业的战术医疗产品内容生成专家。请根据产品名称生成完整的产品信息。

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

请生成该产品的真实、专业的内容。只返回JSON对象，不要任何其他文字。`,
        }),
    ],
})
