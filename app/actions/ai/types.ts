// AI 模型配置接口
export interface AIModelConfig {
    _key: string;
    name: string;
    apiEndpoint: string;
    apiKey: string;
    modelName: string;
    provider: 'openai' | 'anthropic' | 'google' | 'custom';
    enabled: boolean;
    isDefault: boolean;
}

// AI 生成的产品内容接口
export interface ProductSpecification {
    label: string;
    value: string;
}

export interface AIProductContent {
    name: string;
    shortDescription: string;
    description: string;
    features: string[];
    specifications: ProductSpecification[];
    certifications: string[];
}
