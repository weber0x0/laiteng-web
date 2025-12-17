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
import { getBlogPosts, createBlogPost, updateBlogPost, deleteBlogPost, toggleBlogPostPublish } from '@/app/actions/blog';
import type { ColumnsType } from 'antd/es/table';
import { generateSlug } from '@/lib/utils/slugify';
import RichTextEditor from '@/components/admin/RichTextEditor';
import ImageUploader from '@/components/admin/ImageUploader';

const { Title } = Typography;
const { TextArea } = Input;

interface BlogPost {
    _id: string;
    title: string;
    slug: { current: string };
    excerpt?: string;
    content?: string;
    category?: string;
    author?: string;
    isPublished?: boolean;
    publishedAt?: string;
    seo?: {
        metaTitle?: string;
    };
    _updatedAt?: string;
}

interface BlogFormValues {
    title: string;
    slug?: string;
    excerpt?: string;
    category?: 'news' | 'industry' | 'technical' | 'product';
    author?: string;
    tags?: string;
    isPublished?: boolean;
    seoMetaTitle?: string;
    seoMetaDescription?: string;
    seoKeywords?: string;
    seoCanonicalUrl?: string;
    seoNoIndex?: boolean;
}

const categoryLabels: Record<string, string> = {
    news: '公司动态',
    industry: '行业资讯',
    technical: '技术文章',
    product: '产品更新',
};

const categoryColors: Record<string, string> = {
    news: 'blue',
    industry: 'green',
    technical: 'purple',
    product: 'orange',
};

export default function BlogPage() {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [content, setContent] = useState('');
    const [form] = Form.useForm();
    const { message } = App.useApp();

    const fetchPosts = useCallback(async () => {
        try {
            setLoading(true);
            const result = await getBlogPosts();
            if (result.success && result.data) {
                setPosts(result.data);
            } else {
                message.error('获取文章列表失败');
            }
        } catch {
            message.error('获取文章列表失败');
        } finally {
            setLoading(false);
        }
    }, [message]);

    useEffect(() => {
        fetchPosts();
    }, [fetchPosts]);

    async function handleSave(values: BlogFormValues) {
        try {
            setSubmitting(true);


            // ... (inside component) ...

            const slug = values.slug || generateSlug(values.title);

            const postData = {
                title: values.title,
                slug: { _type: 'slug' as const, current: slug },
                excerpt: values.excerpt || '',
                content: content,
                category: values.category,
                author: values.author || '',
                tags: values.tags ? values.tags.split(',').map((t: string) => t.trim()).filter(Boolean) : [],
                seo: {
                    metaTitle: values.seoMetaTitle || '',
                    metaDescription: values.seoMetaDescription || '',
                    keywords: values.seoKeywords ? values.seoKeywords.split(',').map((k: string) => k.trim()).filter(Boolean) : [],
                    canonicalUrl: values.seoCanonicalUrl || '',
                    noIndex: values.seoNoIndex || false,
                },
                isPublished: values.isPublished ?? false,
            };

            let result;
            if (editingPost) {
                result = await updateBlogPost(editingPost._id, postData);
            } else {
                result = await createBlogPost(postData);
            }

            if (result.success) {
                message.success(editingPost ? '文章更新成功' : '文章创建成功');
                setDrawerVisible(false);
                setEditingPost(null);
                setContent('');
                form.resetFields();
                fetchPosts();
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
            const result = await deleteBlogPost(id);
            if (result.success) {
                message.success('文章删除成功');
                fetchPosts();
            } else {
                throw new Error(result.error);
            }
        } catch (error) {
            message.error('删除失败');
        }
    }

    async function handleTogglePublish(id: string, currentStatus: boolean) {
        try {
            const result = await toggleBlogPostPublish(id, !currentStatus);
            if (result.success) {
                message.success(currentStatus ? '文章已取消发布' : '文章已发布');
                fetchPosts();
            } else {
                throw new Error(result.error);
            }
        } catch (error) {
            message.error('操作失败');
        }
    }

    useEffect(() => {
        if (drawerVisible) {
            if (editingPost) {
                form.setFieldsValue({
                    title: editingPost.title,
                    slug: editingPost.slug?.current,
                    excerpt: editingPost.excerpt,
                    category: editingPost.category,
                    author: editingPost.author,
                    isPublished: editingPost.isPublished ?? false,
                    seoMetaTitle: editingPost.seo?.metaTitle || '',
                });
                setContent(editingPost.content || '');
            } else {
                form.resetFields();
                setContent('');
                form.setFieldsValue({
                    isPublished: false,
                });
            }
        }
    }, [drawerVisible, editingPost, form]);

    function showEditDrawer(post?: BlogPost) {
        if (post) {
            setEditingPost(post);
            setContent(post.content || '');
        } else {
            setEditingPost(null);
            setContent('');
        }
        setDrawerVisible(true);
    }

    const columns: ColumnsType<BlogPost> = [
        {
            title: '文章标题',
            dataIndex: 'title',
            key: 'title',
            width: '30%',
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
            title: '分类',
            dataIndex: 'category',
            key: 'category',
            width: '12%',
            render: (category) => category ? (
                <Tag color={categoryColors[category] || 'default'}>
                    {categoryLabels[category] || category}
                </Tag>
            ) : '-',
        },
        {
            title: '发布时间',
            dataIndex: 'publishedAt',
            key: 'publishedAt',
            width: '15%',
            render: (date) => date ? new Date(date).toLocaleDateString('zh-CN') : '-',
        },
        {
            title: 'SEO',
            key: 'seoStatus',
            width: '10%',
            render: (_, record) => {
                const hasSeo = record.seo?.metaTitle;
                return hasSeo ? (
                    <Tag color="green" icon={<GlobalOutlined />}>✓</Tag>
                ) : (
                    <Tag color="warning">-</Tag>
                );
            },
        },
        {
            title: '操作',
            key: 'action',
            width: '33%',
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
                    {record.slug?.current && record.isPublished && (
                        <Button
                            type="link"
                            icon={<GlobalOutlined />}
                            onClick={() => window.open(`/blog/${record.slug.current}`, '_blank')}
                        >
                            查看
                        </Button>
                    )}
                    <Popconfirm
                        title="确定要删除这篇文章吗？"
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
                <Title level={2} style={{ margin: 0 }}>博客管理</Title>
                <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    size="large"
                    onClick={() => showEditDrawer()}
                >
                    写文章
                </Button>
            </div>

            <Card>
                <Table
                    columns={columns}
                    dataSource={posts}
                    rowKey="_id"
                    loading={loading}
                    pagination={{ pageSize: 10 }}
                />
            </Card>

            <Drawer
                title={editingPost ? '编辑文章' : '写文章'}
                size="large"
                open={drawerVisible}
                onClose={() => {
                    setDrawerVisible(false);
                    setEditingPost(null);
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
                        label="文章标题"
                        name="title"
                        rules={[{ required: true, message: '请输入文章标题' }]}
                    >
                        <Input placeholder="输入文章标题" />
                    </Form.Item>

                    <Form.Item
                        label="URL 路径"
                        name="slug"
                        tooltip="留空将自动生成"
                    >
                        <Space.Compact style={{ width: '100%' }}>
                            <Input style={{ width: '80px' }} disabled value="/blog/" />
                            <Input placeholder="my-blog-post" style={{ flex: 1 }} />
                        </Space.Compact>
                    </Form.Item>

                    <Form.Item
                        label="摘要"
                        name="excerpt"
                        rules={[{ max: 200, message: '摘要不能超过200字' }]}
                    >
                        <TextArea rows={3} placeholder="文章摘要，显示在列表页..." showCount maxLength={200} />
                    </Form.Item>

                    <Form.Item
                        label="封面图片"
                        name="featuredImage"
                        tooltip="推荐尺寸 600x340，将显示在文章列表页"
                    >
                        <ImageUploader placeholder="上传封面图片 (推荐 600x340)" />
                    </Form.Item>

                    <Form.Item label="文章正文">
                        <RichTextEditor
                            content={content}
                            onChange={setContent}
                            placeholder="开始撰写文章内容..."
                        />
                    </Form.Item>

                    <Space style={{ width: '100%' }} size="large">
                        <Form.Item
                            label="分类"
                            name="category"
                            style={{ width: 200 }}
                        >
                            <Select
                                placeholder="选择分类"
                                allowClear
                                options={[
                                    { label: '公司动态', value: 'news' },
                                    { label: '行业资讯', value: 'industry' },
                                    { label: '技术文章', value: 'technical' },
                                    { label: '产品更新', value: 'product' },
                                ]}
                            />
                        </Form.Item>

                        <Form.Item
                            label="作者"
                            name="author"
                            style={{ width: 200 }}
                        >
                            <Input placeholder="作者姓名" />
                        </Form.Item>
                    </Space>

                    <Form.Item
                        label="标签"
                        name="tags"
                        tooltip="多个标签用逗号分隔"
                    >
                        <Input placeholder="TCCC, 止血纱布, 战术医疗" />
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
                        defaultActiveKey={[]}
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
                                            <Input placeholder="留空则使用文章标题" showCount maxLength={60} />
                                        </Form.Item>

                                        <Form.Item
                                            label="Meta 描述"
                                            name="seoMetaDescription"
                                            tooltip="推荐 150-160 字符"
                                            rules={[{ max: 160, message: '描述过长' }]}
                                        >
                                            <TextArea rows={3} placeholder="留空则使用摘要" showCount maxLength={160} />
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
                                            tooltip="启用后搜索引擎不会索引此文章"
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
