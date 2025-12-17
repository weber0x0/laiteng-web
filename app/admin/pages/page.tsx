'use client';

import { useState, useEffect, useCallback } from 'react';
import {
    Card,
    Button,
    Table,
    Space,
    Tag,
    Popconfirm,
    Typography,
    App,
    Drawer,
    Form,
    Input,
    Select,
    Switch,
    Divider,
    Collapse,
} from 'antd';
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    EyeOutlined,
    EyeInvisibleOutlined,
    GlobalOutlined,
    FileTextOutlined,
} from '@ant-design/icons';
import { getPages, createPage, updatePage, deletePage, togglePagePublish } from '@/app/actions/pages';
import type { ColumnsType } from 'antd/es/table';
import { generateSlug } from '@/lib/utils/slugify';
import RichTextEditor from '@/components/admin/RichTextEditor';

const { Title, Text } = Typography;
const { TextArea } = Input;

interface Page {
    _id: string;
    title: string;
    slug: { current: string };
    pageType?: string;
    content?: string;
    isPublished?: boolean;
    publishedAt?: string;
    seo?: {
        metaTitle?: string;
        metaDescription?: string;
    };
    _updatedAt?: string;
}

interface PageFormValues {
    title: string;
    slug?: string;
    pageType?: 'about' | 'contact' | 'privacy' | 'terms' | 'custom';
    isPublished?: boolean;
    seoMetaTitle?: string;
    seoMetaDescription?: string;
    seoKeywords?: string;
    seoCanonicalUrl?: string;
    seoNoIndex?: boolean;
}

const pageTypeLabels: Record<string, string> = {
    about: '关于我们',
    contact: '联系我们',
    privacy: '隐私政策',
    terms: '服务条款',
    custom: '自定义页面',
};

const pageTypeColors: Record<string, string> = {
    about: 'blue',
    contact: 'green',
    privacy: 'purple',
    terms: 'orange',
    custom: 'default',
};

export default function PagesPage() {
    const [pages, setPages] = useState<Page[]>([]);
    const [loading, setLoading] = useState(true);
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [editingPage, setEditingPage] = useState<Page | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [content, setContent] = useState('');
    const [form] = Form.useForm();
    const { message } = App.useApp();

    const fetchPages = useCallback(async () => {
        try {
            setLoading(true);
            const result = await getPages();
            if (result.success && result.data) {
                setPages(result.data);
            } else {
                message.error('获取页面列表失败');
            }
        } catch {
            message.error('获取页面列表失败');
        } finally {
            setLoading(false);
        }
    }, [message]);

    useEffect(() => {
        fetchPages();
    }, [fetchPages]);

    async function handleSave(values: PageFormValues) {
        try {
            setSubmitting(true);
            const slug = values.slug || generateSlug(values.title);

            const pageData = {
                title: values.title,
                slug: { _type: 'slug' as const, current: slug },
                content: content,
                pageType: values.pageType || 'custom',
                seo: {
                    metaTitle: values.seoMetaTitle || '',
                    metaDescription: values.seoMetaDescription || '',
                    keywords: values.seoKeywords ? values.seoKeywords.split(',').map((k: string) => k.trim()) : [],
                    canonicalUrl: values.seoCanonicalUrl || '',
                    noIndex: values.seoNoIndex || false,
                },
                isPublished: values.isPublished ?? true,
            };

            let result;
            if (editingPage) {
                result = await updatePage(editingPage._id, pageData);
            } else {
                result = await createPage(pageData);
            }

            if (result.success) {
                message.success(editingPage ? '页面更新成功' : '页面创建成功');
                setDrawerVisible(false);
                setEditingPage(null);
                setContent('');
                form.resetFields();
                fetchPages();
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
            const result = await deletePage(id);
            if (result.success) {
                message.success('页面删除成功');
                fetchPages();
            } else {
                throw new Error(result.error);
            }
        } catch (error) {
            message.error('删除失败');
        }
    }

    async function handleTogglePublish(id: string, currentStatus: boolean) {
        try {
            const result = await togglePagePublish(id, !currentStatus);
            if (result.success) {
                message.success(currentStatus ? '页面已取消发布' : '页面已发布');
                fetchPages();
            } else {
                throw new Error(result.error);
            }
        } catch (error) {
            message.error('操作失败');
        }
    }

    useEffect(() => {
        if (drawerVisible) {
            if (editingPage) {
                form.setFieldsValue({
                    title: editingPage.title,
                    slug: editingPage.slug?.current,
                    pageType: editingPage.pageType || 'custom',
                    isPublished: editingPage.isPublished ?? true,
                    seoMetaTitle: editingPage.seo?.metaTitle || '',
                    seoMetaDescription: editingPage.seo?.metaDescription || '',
                });
                setContent(editingPage.content || '');
            } else {
                form.resetFields();
                setContent('');
                form.setFieldsValue({
                    isPublished: true,
                    pageType: 'custom',
                });
            }
        }
    }, [drawerVisible, editingPage, form]);

    function showEditDrawer(page?: Page) {
        if (page) {
            setEditingPage(page);
            setContent(page.content || '');
        } else {
            setEditingPage(null);
            setContent('');
        }
        setDrawerVisible(true);
    }

    const columns: ColumnsType<Page> = [
        {
            title: '页面标题',
            dataIndex: 'title',
            key: 'title',
            width: '25%',
            render: (title, record) => (
                <Space>
                    <FileTextOutlined />
                    <span>{title}</span>
                    {record.isPublished ? (
                        <Tag color="success" icon={<EyeOutlined />}>已发布</Tag>
                    ) : (
                        <Tag icon={<EyeInvisibleOutlined />}>草稿</Tag>
                    )}
                </Space>
            ),
        },
        {
            title: 'URL 路径',
            dataIndex: ['slug', 'current'],
            key: 'slug',
            width: '20%',
            render: (slug) => (
                <Text code>/{slug}</Text>
            ),
        },
        {
            title: '页面类型',
            dataIndex: 'pageType',
            key: 'pageType',
            width: '15%',
            render: (type) => (
                <Tag color={pageTypeColors[type] || 'default'}>
                    {pageTypeLabels[type] || type}
                </Tag>
            ),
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
                    <Button
                        type="link"
                        icon={record.isPublished ? <EyeInvisibleOutlined /> : <EyeOutlined />}
                        onClick={() => handleTogglePublish(record._id, record.isPublished || false)}
                    >
                        {record.isPublished ? '取消发布' : '发布'}
                    </Button>
                    {record.slug?.current && (
                        <Button
                            type="link"
                            icon={<GlobalOutlined />}
                            onClick={() => window.open(`/${record.slug.current}`, '_blank')}
                        >
                            查看
                        </Button>
                    )}
                    <Popconfirm
                        title="确定要删除这个页面吗？"
                        description="此操作不可恢复"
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
                <Title level={2} style={{ margin: 0 }}>页面管理</Title>
                <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    size="large"
                    onClick={() => showEditDrawer()}
                >
                    添加页面
                </Button>
            </div>

            <Card>
                <Table
                    columns={columns}
                    dataSource={pages}
                    rowKey="_id"
                    loading={loading}
                    pagination={false}
                />
            </Card>

            <Drawer
                title={editingPage ? '编辑页面' : '添加页面'}
                size="large"
                open={drawerVisible}
                onClose={() => {
                    setDrawerVisible(false);
                    setEditingPage(null);
                    setContent('');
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
                        label="页面标题"
                        name="title"
                        rules={[{ required: true, message: '请输入页面标题' }]}
                    >
                        <Input placeholder="例如：关于我们" />
                    </Form.Item>

                    <Form.Item
                        label="URL 路径"
                        name="slug"
                        tooltip="留空将自动生成，如 /about"
                    >
                        <Space.Compact style={{ width: '100%' }}>
                            <Input style={{ width: '40px' }} disabled value="/" />
                            <Input placeholder="about" style={{ flex: 1 }} />
                        </Space.Compact>
                    </Form.Item>

                    <Form.Item
                        label="页面类型"
                        name="pageType"
                    >
                        <Select
                            options={[
                                { label: '关于我们', value: 'about' },
                                { label: '联系我们', value: 'contact' },
                                { label: '隐私政策', value: 'privacy' },
                                { label: '服务条款', value: 'terms' },
                                { label: '自定义页面', value: 'custom' },
                            ]}
                        />
                    </Form.Item>

                    <Form.Item label="页面内容">
                        <RichTextEditor
                            content={content}
                            onChange={setContent}
                            placeholder="输入页面内容..."
                        />
                    </Form.Item>

                    <Form.Item
                        label="发布状态"
                        name="isPublished"
                        valuePropName="checked"
                    >
                        <Switch checkedChildren="已发布" unCheckedChildren="草稿" />
                    </Form.Item>

                    <Divider>SEO 设置</Divider>

                    <Collapse
                        defaultActiveKey={['seo']}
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
                                            <Input placeholder="留空则使用页面标题" showCount maxLength={60} />
                                        </Form.Item>

                                        <Form.Item
                                            label="Meta 描述"
                                            name="seoMetaDescription"
                                            tooltip="推荐 150-160 字符"
                                            rules={[{ max: 160, message: '描述过长' }]}
                                        >
                                            <TextArea rows={3} placeholder="页面描述，将显示在搜索结果中" showCount maxLength={160} />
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

                                        <Form.Item
                                            label="禁止索引"
                                            name="seoNoIndex"
                                            valuePropName="checked"
                                            tooltip="启用后搜索引擎不会索引此页面"
                                        >
                                            <Switch />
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
