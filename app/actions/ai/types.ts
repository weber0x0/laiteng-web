// AI 模型配置接口 - 从统一类型文件导入
export type { AIModelConfig } from '@/types/settings';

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
