'use client';

import { useState, useEffect } from 'react';
import {
    Form,
    Input,
    Button,
    Select,
    Space,
    Divider,
    App,
    Typography,
    Card,
    Row,
    Col,
    Switch,
    InputNumber,
} from 'antd';
import {
    SaveOutlined,
    PlusOutlined,
    MinusCircleOutlined,
    RobotOutlined,
    TranslationOutlined,
} from '@ant-design/icons';
import { v4 as uuidv4 } from 'uuid';
import { useRouter } from 'next/navigation';
import RichTextEditor from '@/components/admin/RichTextEditor';
import ImageUpload from '@/components/admin/ImageUpload';
import MultiImageUpload from '@/components/admin/MultiImageUpload';
import { createProduct, getCategories } from '@/app/actions/product';
import { getAIModels } from '@/app/actions/ai';
import SEOSettings from '@/components/admin/SEOSettings';
import { useAIGenerator } from '@/hooks/useAIGenerator';
import { generateSlug } from '@/lib/utils/slugify';

// Type definitions
interface AIModel {
    _key: string;
    name: string;
    isDefault?: boolean;
}

interface Specification {
    label: string;
    value: string;
}

interface ProductFormValues {
    title: string;
    slug?: string;
    sku?: string;
    shortDescription?: string;
    categories?: string[];
    certifications?: string[];
    features?: string[];
    specifications?: Specification[];
    isFeatured?: boolean;
    sortOrder?: number;
    badges?: string[];
    seo?: Record<string, unknown>;
}

// 产品创建数据类型
interface ProductCreateData {
    _type: 'product';
    title: string;
    name: string;
    slug: { _type: 'slug'; current: string };
    sku?: string;
    description?: string;
    features: string[];
    specifications: Array<{ _key: string; label: string; value: string }>;
    certifications: string[];
    categories: Array<{ _type: 'reference'; _ref: string }>;
    isFeatured: boolean;
    sortOrder: number;
    badges: string[];
    mainImage?: { _type: 'image'; asset: { _type: 'reference'; _ref: string } };
    images: Array<{ _type: 'image'; _key: string; asset: { _type: 'reference'; _ref: string }; alt: string }>;
}

const { Title } = Typography;
const { TextArea } = Input;

const NewProductPage = () => {
    const router = useRouter();
    const [form] = Form.useForm();
    const { message } = App.useApp();

    const [submitting, setSubmitting] = useState(false);
    const { loading: aiLoading, generateContent } = useAIGenerator({
        onSuccess: ({ formData, description: newDescription }) => {
            // Clear lists first to ensure re-render
            form.setFieldsValue({
                features: [],
                specifications: [],
                certifications: [],
            });

            // Set description
            setDescription(newDescription || '');

            // Set form fields with a slight delay to ensure UI updates smoothly
            setTimeout(() => {
                form.setFieldsValue(formData);
            }, 50);
        }
    });

    const [availableModels, setAvailableModels] = useState<AIModel[]>([]);
    const [selectedModel, setSelectedModel] = useState<string | undefined>(undefined);
    const [description, setDescription] = useState('');
    const [mainImageId, setMainImageId] = useState<string | null>(null);
    const [galleryImageIds, setGalleryImageIds] = useState<string[]>([]);
    const [categories, setCategories] = useState<Array<{ _id: string; title: string }>>([]);
    const [generatingSlug, setGeneratingSlug] = useState(false);

    // Use Form.useWatch for reactive updates
    const titleValue = Form.useWatch('title', form);
    const categoryValue = Form.useWatch('categories', form);
    const featuresValue = Form.useWatch('features', form);
    const certificationsValue = Form.useWatch('certifications', form);
    const seoValue = Form.useWatch('seo', form) || {};

    const loadCategories = async () => {
        const result = await getCategories();
        if (result.success && result.data) {
            setCategories(result.data);
        }
    };

    const loadAIModels = async () => {
        const result = await getAIModels();
        if (result.success && result.models) {
            setAvailableModels(result.models);
            const defaultModel = result.models.find((m: AIModel) => m.isDefault);
            if (defaultModel) {
                setSelectedModel(defaultModel._key);
            } else if (result.models.length > 0) {
                setSelectedModel(result.models[0]._key);
            }
        }
    };

    useEffect(() => {
        loadCategories();
        loadAIModels();
    }, []);

    async function handleAIGenerate() {
        const productName = form.getFieldValue('title');
        await generateContent(productName, selectedModel);
    }

    const handleGenerateSlug = async () => {
        const title = form.getFieldValue('title');
        if (!title) {
            message.warning('请先输入产品名称');
            return;
        }

        try {
            setGeneratingSlug(true);
            const response = await fetch('/api/generate-slug', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title }),
            });

            const data = await response.json();

            if (data.error) {
                throw new Error(data.error);
            }

            form.setFieldsValue({ slug: data.slug });

            if (data.fallback) {
                message.info('使用本地生成（AI 未配置）');
            } else {
                message.success('Slug 生成成功!');
            }
        } catch (error) {
            console.error('Failed to generate slug:', error);
            message.error('生成失败，请手动输入');
        } finally {
            setGeneratingSlug(false);
        }
    };

    const onFinish = async (values: ProductFormValues) => {
        try {
            setSubmitting(true);

            // 生成并净化 slug
            const slug = generateSlug(values.slug || values.title);

            // 转换规格为数组格式
            const specifications = values.specifications
                ?.filter((spec: Specification) => spec && spec.label && spec.value)
                .map((spec: Specification) => ({
                    _key: uuidv4(),
                    label: spec.label,
                    value: spec.value,
                })) || [];

            // 创建产品文档
            const product: ProductCreateData = {
                _type: 'product',
                title: values.title,
                name: values.title,
                slug: {
                    _type: 'slug' as const,
                    current: slug,
                },
                sku: values.sku,
                description: description || values.shortDescription,
                features: values.features || [],
                specifications,
                certifications: values.certifications || [],
                categories: values.categories?.map((catId: string) => ({
                    _type: 'reference' as const,
                    _ref: catId,
                })) || [],
                isFeatured: values.isFeatured || false,
                sortOrder: values.sortOrder || 0,
                badges: values.badges || [],
                mainImage: mainImageId ? {
                    _type: 'image' as const,
                    asset: {
                        _type: 'reference' as const,
                        _ref: mainImageId,
                    },
                } : undefined,
                images: galleryImageIds.map(id => ({
                    _type: 'image' as const,
                    _key: uuidv4(),
                    asset: {
                        _type: 'reference' as const,
                        _ref: id,
                    },
                    alt: values.title // 默认使用标题作为 alt
                })),
            };

            const result = await createProduct(product);
            if (result.success) {
                message.success('产品创建成功！');
                router.push('/admin/products');
            } else {
                throw new Error(result.error);
            }
        } catch (error) {
            console.error('Failed to create product:', error);
            message.error(error instanceof Error ? error.message : '创建失败，请重试');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div>
            <Title level={2}>新建产品</Title>

            <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                initialValues={{
                    features: [''],
                    specifications: [{ label: '', value: '' }],
                    certifications: [],
                }}
            >
                <Card
                    title="基本信息"
                    extra={
                        <Space>
                            {availableModels.length > 0 && (
                                <Select
                                    value={selectedModel}
                                    onChange={setSelectedModel}
                                    style={{ width: 180 }}
                                    size="middle"
                                >
                                    {availableModels.map((m: AIModel) => (
                                        <Select.Option key={m._key} value={m._key}>
                                            {m.name}
                                        </Select.Option>
                                    ))}
                                </Select>
                            )}
                            <Button
                                type="primary"
                                ghost
                                icon={<RobotOutlined />}
                                onClick={handleAIGenerate}
                                loading={aiLoading}
                                disabled={availableModels.length === 0}
                            >
                                AI 生成
                            </Button>
                        </Space>
                    }
                    style={{ marginBottom: 24 }}
                >
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="产品名称"
                                name="title"
                                rules={[{ required: true, message: '请输入产品名称' }]}
                            >
                                <Input size="large" placeholder="例如：旋压式止血带" />
                            </Form.Item>


                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Slug（URL 标识）"
                                name="slug"
                                tooltip="留空将自动生成"
                                help="点击翻译按钮可自动将产品名翻译为英文 Slug"
                            >
                                <Space.Compact style={{ width: '100%' }}>
                                    <Input
                                        size="large"
                                        placeholder="例如: tourniquet-combat"
                                    />
                                    <Button
                                        size="large"
                                        icon={<TranslationOutlined />}
                                        loading={generatingSlug}
                                        onClick={handleGenerateSlug}
                                    >
                                        {generatingSlug ? '翻译中...' : '自动翻译'}
                                    </Button>
                                </Space.Compact>
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item label="产品主图">
                        <ImageUpload
                            onChange={(assetId) => setMainImageId(assetId)}
                        />
                    </Form.Item>

                    <Form.Item label="产品图库 (最多5张)">
                        <MultiImageUpload
                            value={galleryImageIds}
                            onChange={setGalleryImageIds}
                            maxCount={5}
                        />
                    </Form.Item>

                    <Row gutter={16}>
                        <Col span={24}>
                            <Form.Item
                                label="SKU (厂商料号)"
                                name="sku"
                            >
                                <Input size="large" placeholder="LT-HG-001" />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item
                        label="产品分类"
                        name="categories"
                        rules={[{ required: true, message: '请选择至少一个分类' }]}
                    >
                        <Select
                            mode="multiple"
                            size="large"
                            placeholder="选择产品分类"
                            options={categories.map(cat => ({
                                label: cat.title,
                                value: cat._id,
                            }))}
                        />
                    </Form.Item>

                    <Form.Item
                        label="认证资质"
                        name="certifications"
                    >
                        <Select
                            mode="tags"
                            size="large"
                            placeholder="输入或选择认证（如：CE, FDA, TCCC）"
                            options={[
                                { label: 'CE', value: 'CE' },
                                { label: 'FDA', value: 'FDA' },
                                { label: 'TCCC', value: 'TCCC' },
                            ]}
                        />
                    </Form.Item>
                </Card>

                <Card title="产品描述" style={{ marginBottom: 24 }}>
                    <Form.Item
                        label="简短描述"
                        name="shortDescription"
                        tooltip="将显示在产品列表页"
                    >
                        <TextArea rows={3} placeholder="简短介绍产品..." />
                    </Form.Item>

                    <Form.Item label="详细描述（富文本）">
                        <RichTextEditor
                            content={description}
                            onChange={setDescription}
                            placeholder="详细介绍产品功能、用途等..."
                        />
                    </Form.Item>
                </Card>

                <Card title="产品特点" style={{ marginBottom: 24 }}>
                    <Form.List name="features">
                        {(fields, { add, remove }) => (
                            <>
                                {fields.map((field, index) => (
                                    <Space key={field.key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                                        <Form.Item
                                            name={field.name}
                                            rules={[{ required: true, message: '请输入特点' }]}
                                            style={{ flex: 1, marginBottom: 0 }}
                                        >
                                            <Input
                                                placeholder={`特点 ${index + 1}`}
                                                size="large"
                                            />
                                        </Form.Item>
                                        {fields.length > 1 && (
                                            <MinusCircleOutlined onClick={() => remove(field.name)} />
                                        )}
                                    </Space>
                                ))}
                                <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                    添加特点
                                </Button>
                            </>
                        )}
                    </Form.List>
                </Card>

                <Card title="规格参数" style={{ marginBottom: 24 }}>
                    <Form.List name="specifications">
                        {(fields, { add, remove }) => (
                            <>
                                {fields.map((field, index) => (
                                    <Space key={field.key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                                        <Form.Item
                                            name={[field.name, 'label']}
                                            rules={[{ required: true, message: '请输入参数名' }]}
                                            style={{ flex: 1, marginBottom: 0 }}
                                        >
                                            <Input placeholder="参数名（如：尺寸）" />
                                        </Form.Item>
                                        <Form.Item
                                            name={[field.name, 'value']}
                                            rules={[{ required: true, message: '请输入参数值' }]}
                                            style={{ flex: 1, marginBottom: 0 }}
                                        >
                                            <Input placeholder="参数值（如：25cm x 3.8cm）" />
                                        </Form.Item>
                                        {fields.length > 1 && (
                                            <MinusCircleOutlined onClick={() => remove(field.name)} />
                                        )}
                                    </Space>
                                ))}
                                <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                    添加规格
                                </Button>
                            </>
                        )}
                    </Form.List>
                </Card>

                <Card title="显示设置" style={{ marginBottom: 24 }}>
                    <Row gutter={16}>
                        <Col span={8}>
                            <Form.Item
                                label="首页推荐"
                                name="isFeatured"
                                valuePropName="checked"
                                tooltip="开启后将在首页'精选产品'区域显示"
                            >
                                <Switch checkedChildren="开启" unCheckedChildren="关闭" />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item
                                label="排序权重"
                                name="sortOrder"
                                tooltip="数值越大越靠前显示"
                            >
                                <InputNumber style={{ width: '100%' }} min={0} step={1} placeholder="0" />
                            </Form.Item>
                        </Col>
                        <Col span={8}>
                            <Form.Item
                                label="产品徽章"
                                name="badges"
                                tooltip="首页展示的营销标签"
                            >
                                <Select
                                    mode="multiple"
                                    placeholder="选择徽章"
                                    options={[
                                        { label: '新品 NEW', value: 'new' },
                                        { label: '热销 BESTSELLER', value: 'bestseller' },
                                        { label: '推荐 RECOMMENDED', value: 'recommended' },
                                    ]}
                                />
                            </Form.Item>
                        </Col>
                    </Row>
                </Card>

                {/* SEO 优化设置 */}
                <Divider>SEO 优化</Divider>
                <Card>
                    <SEOSettings
                        value={seoValue}
                        onChange={(seo) => form.setFieldsValue({ seo })}
                        productData={{
                            name: titleValue,
                            category: categories.find(c => categoryValue?.includes(c._id))?.title,
                            description: description,
                            features: featuresValue,
                            certifications: certificationsValue,
                        }}
                    />
                </Card>

                <Form.Item>
                    <Space>
                        <Button type="primary" htmlType="submit" icon={<SaveOutlined />} size="large" loading={submitting}>
                            创建产品
                        </Button>
                        <Button onClick={() => router.push('/admin/products')} size="large">
                            取消
                        </Button>
                    </Space>
                </Form.Item>
            </Form>
        </div>
    );
};

export default NewProductPage;
