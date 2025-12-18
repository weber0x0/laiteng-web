'use client';

import { useState, useEffect, useCallback } from 'react';
import {
    Form,
    Input,
    Button,
    Select,
    Space,
    Card,
    Typography,
    Row,
    Col,
    Spin,
    App,
    Divider,
    InputNumber,
    Switch,
} from 'antd';
import {
    SaveOutlined,
    PlusOutlined,
    MinusCircleOutlined,
    TranslationOutlined,
} from '@ant-design/icons';
import { v4 as uuidv4 } from 'uuid';
import { useRouter, useParams } from 'next/navigation';
import RichTextEditor from '@/components/admin/RichTextEditor';
import ImageUpload from '@/components/admin/ImageUpload';
import MultiImageUpload from '@/components/admin/MultiImageUpload';
import { getProduct, updateProduct, getCategories } from '@/app/actions/product';
import { urlFor } from '@/sanity/lib/image';
import SEOSettings from '@/components/admin/SEOSettings';
import { generateSlug } from '@/lib/utils/slugify';

const { Title } = Typography;

interface ProductCategory {
    _ref: string;
}

interface ProductImage {
    asset?: { _ref?: string };
}

interface Specification {
    _key?: string;
    label: string;
    value: string;
}

interface ProductFormValues {
    title: string;
    slug?: string;
    sku?: string;
    categories?: string[];
    certifications?: string[];
    features?: string[];
    specifications?: Specification[];
    isFeatured?: boolean;
    sortOrder?: number;
    badges?: string[];
    seo?: Record<string, unknown>;
}

export default function EditProductPage() {
    const router = useRouter();
    const params = useParams();
    const id = params.id as string;
    const [form] = Form.useForm();
    const { message } = App.useApp();

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [description, setDescription] = useState('');
    const [mainImageId, setMainImageId] = useState<string | null>(null);
    const [mainImageUrl, setMainImageUrl] = useState<string | null>(null);
    const [galleryImageIds, setGalleryImageIds] = useState<string[]>([]);
    const [categories, setCategories] = useState<Array<{ _id: string; title: string }>>([]);
    const [generatingSlug, setGeneratingSlug] = useState(false);

    // Watch fields for reactive SEO preview
    const titleValue = Form.useWatch('title', form);
    const categoryIds = Form.useWatch('categories', form);
    const featuresValue = Form.useWatch('features', form);
    const certificationsValue = Form.useWatch('certifications', form);
    const seoValue = Form.useWatch('seo', form) || {};

    const loadCategories = useCallback(async () => {
        const result = await getCategories();
        if (result.success && result.data) {
            setCategories(result.data);
        }
    }, []);

    const loadProduct = useCallback(async () => {
        try {
            setLoading(true);
            const result = await getProduct(id);
            if (result.success && result.data) {
                const product = result.data;

                // Set form values
                form.setFieldsValue({
                    title: product.title,
                    slug: product.slug?.current,
                    sku: product.sku,
                    features: product.features || [],
                    specifications: product.specifications || [],
                    certifications: product.certifications || [],
                    categories: product.categories?.map((cat: ProductCategory) => cat._ref) || [],
                    isFeatured: product.isFeatured || false,
                    sortOrder: product.sortOrder || 0,
                    badges: product.badges || [],
                    seo: product.seo || {},
                });

                // Set rich text description
                setDescription(product.description || '');

                // Set main image if exists
                if (product.mainImage?.asset?._ref) {
                    setMainImageId(product.mainImage.asset._ref);
                    // Generate image URL for preview
                    const imageUrl = urlFor(product.mainImage).url();
                    setMainImageUrl(imageUrl);
                }

                // Set gallery images if exists
                if (product.images && Array.isArray(product.images)) {
                    const ids = product.images.map((img: ProductImage) => img.asset?._ref).filter(Boolean) as string[];
                    setGalleryImageIds(ids);
                }
            } else {
                message.error(result.error || 'Failed to load product');
                router.push('/admin/products');
            }
        } catch {
            message.error('Failed to load product');
            router.push('/admin/products');
        } finally {
            setLoading(false);
        }
    }, [id, form, message, router]);

    useEffect(() => {
        loadProduct();
        loadCategories();
    }, [loadProduct, loadCategories]);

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

    async function onFinish(values: ProductFormValues) {
        try {
            setSubmitting(true);

            // 确保 slug 有效 - 始终使用 generateSlug 确保格式正确（小写、无空格等）
            const slug = generateSlug(values.slug || values.title);

            // 构建更新对象
            const updates: Record<string, unknown> = {
                title: values.title,
                slug: {
                    _type: 'slug',
                    current: slug,
                },
                sku: values.sku,
                description: description, // 使用富文本内容
                features: values.features || [],
                specifications: values.specifications
                    ?.filter((spec: Specification) => spec && spec.label && spec.value)
                    .map((spec: Specification) => ({
                        _key: spec._key || uuidv4(), // Use existing _key or generate new
                        label: spec.label,
                        value: spec.value,
                    })) || [],
                certifications: values.certifications || [],
                categories: values.categories?.map((catId: string) => ({
                    _type: 'reference',
                    _ref: catId,
                })) || [],
                isFeatured: values.isFeatured,
                sortOrder: values.sortOrder,
                badges: values.badges,
                seo: values.seo,
                images: galleryImageIds.map(id => ({
                    _type: 'image',
                    _key: uuidv4(), // Generate new key on update roughly safe as we replace array
                    asset: {
                        _type: 'reference',
                        _ref: id,
                    },
                    alt: values.title
                })),
            };

            // 处理图片更新
            const unsetFields: string[] = [];

            // Debug: Log mainImageId before processing


            if (mainImageId) {
                updates.mainImage = {
                    _type: 'image',
                    asset: {
                        _type: 'reference',
                        _ref: mainImageId,
                    },
                };
            } else if (mainImageId === null) {
                // 如果显式删除了图片（null），则标记为 unset
                unsetFields.push('mainImage');
            }

            // 执行 Patch 更新
            const result = await updateProduct(id, updates, unsetFields);

            if (result.success) {
                message.success('产品更新成功！');
                router.push('/admin/products');
            } else {
                throw new Error(result.error);
            }
        } catch (error) {
            console.error('Failed to update product:', error);
            message.error('更新失败，请重试');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
                <Spin size="large" fullscreen />
            </div>
        );
    }

    return (
        <div>
            <Title level={2}>编辑产品</Title>

            <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
            >
                <Card title="基本信息" style={{ marginBottom: 24 }}>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="产品名称"
                                name="title"
                                rules={[{ required: true, message: '请输入产品名称' }]}
                            >
                                <Input size="large" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Slug（URL 标识）"
                                name="slug"
                                rules={[{ required: true, message: '请输入 Slug' }]}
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

                    <Form.Item label="产品主图">
                        <ImageUpload
                            value={mainImageUrl || undefined}
                            assetId={mainImageId || undefined}
                            onChange={(assetId) => {
                                setMainImageId(assetId);
                            }}
                            onImageUpload={(asset) => {
                                setMainImageUrl(asset.url);
                            }}
                        />
                    </Form.Item>

                    <Form.Item label="产品图库 (最多5张)">
                        <MultiImageUpload
                            value={galleryImageIds}
                            onChange={setGalleryImageIds}
                            maxCount={5}
                        />
                    </Form.Item>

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
                            placeholder="输入或选择认证"
                            options={[
                                { label: 'CE', value: 'CE' },
                                { label: 'FDA', value: 'FDA' },
                                { label: 'TCCC', value: 'TCCC' },
                            ]}
                        />
                    </Form.Item>
                </Card>

                <Card title="产品描述" style={{ marginBottom: 24 }}>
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
                                            <Input placeholder={`特点 ${index + 1}`} size="large" />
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
                                            <Input placeholder="参数名" />
                                        </Form.Item>
                                        <Form.Item
                                            name={[field.name, 'value']}
                                            rules={[{ required: true, message: '请输入参数值' }]}
                                            style={{ flex: 1, marginBottom: 0 }}
                                        >
                                            <Input placeholder="参数值" />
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

                {/* SEO 优化设置 */}
                <Divider>SEO 优化</Divider>
                <Card>
                    <SEOSettings
                        value={seoValue}
                        onChange={(seo) => form.setFieldsValue({ seo })}
                        productData={{
                            name: titleValue,
                            category: categories.find(c => c._id === categoryIds?.[0])?.title,
                            description: description,
                            features: featuresValue,
                            certifications: certificationsValue,
                        }}
                    />
                </Card>

                <Form.Item>
                    <Space>
                        <Button type="primary" htmlType="submit" size="large" loading={submitting} icon={<SaveOutlined />}>
                            保存更新
                        </Button>
                        <Button size="large" onClick={() => router.back()}>
                            取消
                        </Button>
                    </Space>
                </Form.Item>
            </Form>
        </div>
    );
}
