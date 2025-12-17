'use client';

import { useState, useEffect, useCallback } from 'react';
import {
    Card,
    Button,
    Table,
    Space,
    Drawer,
    Form,
    Input,
    Popconfirm,
    Typography,
    App,
    Tag,
    Divider,
    Collapse,
} from 'antd';
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    GlobalOutlined,
    EyeOutlined,
} from '@ant-design/icons';
import { getCategories, createCategory, updateCategory, deleteCategory } from '@/app/actions/category';
import { generateSlug } from '@/lib/utils/slugify';
import type { ColumnsType } from 'antd/es/table';

const { Title, Text } = Typography;
const { TextArea } = Input;

interface Category {
    _id: string;
    title: string;
    slug: { current: string };
    description?: string;
    productCount?: number;
    seo?: {
        metaTitle?: string;
        metaDescription?: string;
        keywords?: string[];
    };
}

interface CategoryFormValues {
    title: string;
    slug?: string;
    description?: string;
    seoMetaTitle?: string;
    seoMetaDescription?: string;
    seoKeywords?: string;
    seoCanonicalUrl?: string;
}

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [form] = Form.useForm();
    const { message } = App.useApp();

    const fetchCategories = useCallback(async () => {
        try {
            setLoading(true);
            const result = await getCategories();
            if (result.success && result.data) {
                setCategories(result.data);
            } else {
                message.error('获取分类列表失败');
            }
        } catch {
            message.error('获取分类列表失败');
        } finally {
            setLoading(false);
        }
    }, [message]);

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    async function handleSave(values: CategoryFormValues) {
        try {
            setSubmitting(true);
            const slug = values.slug || generateSlug(values.title);

            const categoryData = {
                title: values.title,
                slug: { _type: 'slug' as const, current: slug },
                description: values.description,
                seo: {
                    metaTitle: values.seoMetaTitle || '',
                    metaDescription: values.seoMetaDescription || '',
                    keywords: values.seoKeywords ? values.seoKeywords.split(',').map((k: string) => k.trim()).filter(Boolean) : [],
                    canonicalUrl: values.seoCanonicalUrl || '',
                },
            };

            let result;
            if (editingCategory) {
                result = await updateCategory(editingCategory._id, categoryData);
            } else {
                result = await createCategory(categoryData);
            }

            if (result.success) {
                message.success(editingCategory ? '分类更新成功' : '分类创建成功');
                setDrawerVisible(false);
                setEditingCategory(null);
                form.resetFields();
                fetchCategories();
            } else {
                throw new Error(result.error);
            }
        } catch (error: unknown) {
            console.error('handleSave error:', error);
            const errorMessage = error instanceof Error ? error.message : '保存失败';
            message.error(errorMessage);
        } finally {
            setSubmitting(false);
        }
    }
    async function handleDelete(id: string) {
        try {
            const result = await deleteCategory(id);
            if (result.success) {
                message.success('分类删除成功');
                fetchCategories();
            } else {
                throw new Error(result.error);
            }
        } catch (error) {
            message.error('删除失败');
        }
    }

    useEffect(() => {
        if (drawerVisible) {
            if (editingCategory) {
                form.setFieldsValue({
                    title: editingCategory.title,
                    slug: editingCategory.slug?.current,
                    description: editingCategory.description,
                    seoMetaTitle: editingCategory.seo?.metaTitle || '',
                    seoMetaDescription: editingCategory.seo?.metaDescription || '',
                    seoKeywords: editingCategory.seo?.keywords?.join(', ') || '',
                });
            } else {
                form.resetFields();
            }
        }
    }, [drawerVisible, editingCategory, form]);

    function showEditDrawer(category?: Category) {
        if (category) {
            setEditingCategory(category);
        } else {
            setEditingCategory(null);
        }
        setDrawerVisible(true);
    }

    const columns: ColumnsType<Category> = [
        {
            title: '分类名称',
            dataIndex: 'title',
            key: 'title',
            width: '25%',
        },
        {
            title: 'Slug',
            dataIndex: ['slug', 'current'],
            key: 'slug',
            width: '20%',
            render: (slug) => <Text code>/{slug}</Text>,
        },
        {
            title: '产品数量',
            dataIndex: 'productCount',
            key: 'productCount',
            width: '15%',
        },
        {
            title: 'SEO 状态',
            key: 'seoStatus',
            width: '15%',
            render: (_, record) => {
                const hasSeo = record.seo?.metaTitle || record.seo?.metaDescription;
                return hasSeo ? (
                    <Tag color="green" icon={<GlobalOutlined />}>已配置</Tag>
                ) : (
                    <Tag color="warning">未配置</Tag>
                );
            },
        },
        {
            title: '操作',
            key: 'action',
            width: '25%',
            render: (_, record) => (
                <Space size="small">
                    <Button
                        type="link"
                        icon={<EditOutlined />}
                        onClick={() => showEditDrawer(record)}
                    >
                        编辑
                    </Button>
                    {record.slug?.current && (
                        <Button
                            type="link"
                            icon={<EyeOutlined />}
                            onClick={() => window.open(`/products?category=${record.slug.current}`, '_blank')}
                        >
                            查看
                        </Button>
                    )}
                    <Popconfirm
                        title="确定要删除这个分类吗？"
                        description="删除分类不会删除相关产品"
                        onConfirm={() => handleDelete(record._id)}
                        okText="确定"
                        cancelText="取消"
                    >
                        <Button type="link" danger icon={<DeleteOutlined />}>
                            删除
                        </Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div>
            <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
                <Title level={2} style={{ margin: 0 }}>分类管理</Title>
                <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    size="large"
                    onClick={() => showEditDrawer()}
                >
                    添加分类
                </Button>
            </div>

            <Card>
                <Table
                    columns={columns}
                    dataSource={categories}
                    rowKey="_id"
                    loading={loading}
                    pagination={false}
                />
            </Card>

            <Drawer
                title={editingCategory ? '编辑分类' : '添加分类'}
                size="large"
                open={drawerVisible}
                onClose={() => {
                    setDrawerVisible(false);
                    setEditingCategory(null);
                    form.resetFields();
                }}
                extra={
                    <Space>
                        <Button onClick={() => setDrawerVisible(false)}>取消</Button>
                        <Button type="primary" onClick={() => form.submit()} loading={submitting}>
                            保存
                        </Button>
                    </Space>
                }
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleSave}
                >
                    <Form.Item
                        label="分类名称"
                        name="title"
                        rules={[{ required: true, message: '请输入分类名称' }]}
                    >
                        <Input placeholder="例如：大出血控制" />
                    </Form.Item>

                    <Form.Item
                        label="Slug"
                        name="slug"
                        tooltip="留空将自动生成"
                    >
                        <Input placeholder="hemorrhage-control" prefix="/" />
                    </Form.Item>

                    <Form.Item
                        label="描述"
                        name="description"
                    >
                        <TextArea rows={3} placeholder="分类描述..." />
                    </Form.Item>

                    <Divider>SEO 设置</Divider>

                    <Collapse
                        defaultActiveKey={editingCategory?.seo?.metaTitle ? ['seo'] : []}
                        items={[
                            {
                                key: 'seo',
                                label: (
                                    <Space>
                                        <GlobalOutlined />
                                        <span>搜索引擎优化</span>
                                    </Space>
                                ),
                                children: (
                                    <>
                                        <Form.Item
                                            label="Meta 标题"
                                            name="seoMetaTitle"
                                            tooltip="推荐 50-60 字符"
                                            rules={[{ max: 60, message: '标题过长' }]}
                                        >
                                            <Input placeholder="留空则使用分类名称" showCount maxLength={60} />
                                        </Form.Item>

                                        <Form.Item
                                            label="Meta 描述"
                                            name="seoMetaDescription"
                                            tooltip="推荐 150-160 字符"
                                            rules={[{ max: 160, message: '描述过长' }]}
                                        >
                                            <TextArea rows={3} placeholder="分类页面描述，将显示在搜索结果中" showCount maxLength={160} />
                                        </Form.Item>

                                        <Form.Item
                                            label="关键词"
                                            name="seoKeywords"
                                            tooltip="多个关键词用逗号分隔"
                                        >
                                            <Input placeholder="止血, 战术医疗, TCCC" />
                                        </Form.Item>

                                        <Form.Item
                                            label="Canonical URL"
                                            name="seoCanonicalUrl"
                                        >
                                            <Input placeholder="留空则使用默认 URL" />
                                        </Form.Item>
                                    </>
                                ),
                            },
                        ]}
                    />
                </Form>
            </Drawer>
        </div>
    );
}
