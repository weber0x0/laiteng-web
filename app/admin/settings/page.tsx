'use client';

import { useState, useEffect, useCallback } from 'react';
import {
    Form,
    Input,
    Button,
    Card,
    Typography,
    App,
    Table,
    Space,
    Tag,
    Switch,
    Modal,
    Select,
    Spin,
    Divider,
    Tabs,
    Upload,
} from 'antd';
import {
    SaveOutlined,
    RobotOutlined,
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    GlobalOutlined,
    SettingOutlined,
    UploadOutlined,
    LoadingOutlined,
} from '@ant-design/icons';
import { getSettings, updateSettings } from '@/app/actions/settings';
import { getSiteSettings, updateSiteSettings } from '@/app/actions/siteSettings';
import { testAIConnection } from '@/app/actions/ai';
import { uploadImage } from '@/app/actions/product';
import { AIModelConfig, SettingsData } from '@/types/settings';
import { urlFor } from '@/sanity/lib/image';
import Image from 'next/image';

const { Title, Text } = Typography;
const { TextArea } = Input;

// 定义表单值的类型
interface BasicFormValues {
    siteName?: string;
    siteUrl?: string;
    contactEmail?: string;
    contactPhone?: string;
    address?: string;
    defaultPrompt?: string;
    socialLinks?: SettingsData['socialLinks'];
}

interface SeoFormValues {
    title?: string;
    description?: string;
    keywords?: string[];
    googleAnalyticsId?: string;
    googleSiteVerification?: string;
    enableNoIndex?: boolean;
}

// 定义 Sanity 图片引用类型
interface SanityImageReference {
    _type: 'image';
    asset: { _type: 'reference'; _ref: string };
}

// Upload options 类型 - 使用 rc-upload 类型
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type UploadOptions = Parameters<NonNullable<Parameters<typeof Upload>[0]['customRequest']>>[0];

// AI 模型预设模板
const MODEL_PRESETS: Record<string, { name: string; apiEndpoint: string; modelName: string; provider: string }> = {
    deepseek: {
        name: 'DeepSeek V3',
        apiEndpoint: 'https://api.deepseek.com/v1/chat/completions',
        modelName: 'deepseek-chat',
        provider: 'openai',
    },
    doubao: {
        name: '豆包 Pro',
        apiEndpoint: 'https://ark.cn-beijing.volces.com/api/v3/chat/completions',
        modelName: 'doubao-pro-32k',
        provider: 'openai',
    },
    claude: {
        name: 'Claude 3.5 Sonnet',
        apiEndpoint: 'https://api.anthropic.com/v1/messages',
        modelName: 'claude-3-5-sonnet-20241022',
        provider: 'anthropic',
    },
    gemini: {
        name: 'Gemini 1.5 Flash',
        apiEndpoint: 'https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent',
        modelName: 'gemini-1.5-flash',
        provider: 'google',
    },
    groq: {
        name: 'Groq Llama 3.3 70B',
        apiEndpoint: 'https://api.groq.com/openai/v1/chat/completions',
        modelName: 'llama-3.3-70b-versatile',
        provider: 'openai',
    },
};

export default function UnifiedSettingsPage() {
    const [form] = Form.useForm();
    const [seoForm] = Form.useForm();
    const [modelForm] = Form.useForm();
    const { message } = App.useApp();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [aiModels, setAiModels] = useState<AIModelConfig[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingModel, setEditingModel] = useState<AIModelConfig | null>(null);
    const [ogImage, setOgImage] = useState<SanityImageReference | null>(null);
    const [uploading, setUploading] = useState(false);
    const [activeTab, setActiveTab] = useState('basic');
    const [testingModelKey, setTestingModelKey] = useState<string | null>(null);

    const loadAllSettings = useCallback(async () => {
        try {
            setLoading(true);
            // Load both settings in parallel
            const [generalResult, seoResult] = await Promise.all([
                getSettings(),
                getSiteSettings()
            ]);

            if (generalResult.success && generalResult.data) {
                setTimeout(() => {
                    form.setFieldsValue({
                        siteName: generalResult.data.siteName,
                        siteUrl: generalResult.data.siteUrl,
                        defaultPrompt: generalResult.data.defaultPrompt,
                        contactEmail: generalResult.data.contactEmail,
                        contactPhone: generalResult.data.contactPhone,
                        address: generalResult.data.address,
                        socialLinks: generalResult.data.socialLinks,
                    });
                }, 0);
                setAiModels(generalResult.data.aiModels || []);
            }

            if (seoResult.success && seoResult.data) {
                setTimeout(() => {
                    seoForm.setFieldsValue(seoResult.data);
                }, 0);
                if (seoResult.data.ogImage) {
                    setOgImage(seoResult.data.ogImage as SanityImageReference);
                }
            }
        } catch {
            message.error('加载设置失败');
        } finally {
            setLoading(false);
        }
    }, [form, seoForm, message]);

    useEffect(() => {
        loadAllSettings();
    }, [loadAllSettings]);

    // === 基本设置保存 ===
    async function handleSaveBasic(values: BasicFormValues) {
        try {
            setSaving(true);
            const updateData = {
                ...values,
                aiModels: aiModels,
            };
            const result = await updateSettings(updateData);
            if (result.success) {
                message.success('基本设置已保存');
            } else {
                message.error(result.error || '保存失败');
            }
        } catch {
            message.error('保存失败');
        } finally {
            setSaving(false);
        }
    }

    // === SEO 设置保存 ===
    async function handleSaveSEO(values: SeoFormValues) {
        try {
            setSaving(true);
            const updates = { ...values, ogImage };
            const result = await updateSiteSettings(updates);
            if (result.success) {
                message.success('SEO 设置已保存');
            } else {
                message.error('保存失败');
            }
        } catch {
            message.error('保存失败');
        } finally {
            setSaving(false);
        }
    }

    // === AI 模型管理 ===
    function generateKey() {
        return `model_${Date.now()}`;
    }

    function handleAddModel(preset?: string) {
        if (preset && MODEL_PRESETS[preset]) {
            const presetData = MODEL_PRESETS[preset];
            modelForm.setFieldsValue({
                name: presetData.name,
                modelName: presetData.modelName,
                apiEndpoint: presetData.apiEndpoint,
                provider: presetData.provider,
                apiKey: '',
                isDefault: aiModels.length === 0,
            });
        } else {
            modelForm.resetFields();
            modelForm.setFieldsValue({ isDefault: aiModels.length === 0 });
        }
        setEditingModel(null);
        setIsModalOpen(true);
    }

    function handleEditModel(model: AIModelConfig) {
        setEditingModel(model);
        modelForm.setFieldsValue(model);
        setIsModalOpen(true);
    }

    async function handleSaveModel(values: Omit<AIModelConfig, '_key'>) {
        const newModel = {
            ...values,
            _key: editingModel?._key || generateKey(),
        };

        let newModels;
        if (editingModel) {
            newModels = aiModels.map(m => m._key === editingModel._key ? newModel : m);
        } else {
            newModels = [...aiModels, newModel];
        }

        if (values.isDefault) {
            newModels = newModels.map(m => ({
                ...m,
                isDefault: m._key === newModel._key
            }));
        }

        setAiModels(newModels);
        setIsModalOpen(false);
        message.success('模型已保存，请点击"保存设置"以生效');
    }

    function handleDeleteModel(key: string) {
        Modal.confirm({
            title: '确认删除',
            content: '确定要删除这个 AI 模型吗？',
            onOk: () => {
                setAiModels(aiModels.filter(m => m._key !== key));
                message.success('模型已删除，请点击"保存设置"以生效');
            },
        });
    }

    async function handleTestModel(model: AIModelConfig) {
        setTestingModelKey(model._key);
        try {
            const result = await testAIConnection(model);
            if (result.success) {
                message.success('连接测试成功！');
            } else {
                message.error(result.error || '连接测试失败');
            }
        } catch {
            message.error('连接测试失败');
        } finally {
            setTestingModelKey(null);
        }
    }

    // === OG Image Upload ===
    const handleImageUpload = async (options: UploadOptions) => {
        const { file, onSuccess, onError } = options;
        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('file', file as Blob);
            const result = await uploadImage(formData);
            if (result.success && result.data) {
                const asset = result.data;
                setOgImage({
                    _type: 'image',
                    asset: { _type: 'reference', _ref: asset._id }
                });
                onSuccess?.(null);
                message.success('图片上传成功');
            } else {
                throw new Error('Upload failed');
            }
        } catch (err) {
            onError?.(err as Error);
            message.error('图片上传失败');
        } finally {
            setUploading(false);
        }
    };

    // AI 模型表格列
    const modelColumns = [
        { title: '模型名称', dataIndex: 'name', key: 'name' },
        { title: '模型 ID', dataIndex: 'modelName', key: 'modelName', render: (t: string) => <Tag>{t}</Tag> },
        {
            title: '状态', key: 'status',
            render: (_: unknown, record: AIModelConfig) => record.isDefault ? <Tag color="green">默认</Tag> : null
        },
        {
            title: '操作', key: 'actions',
            render: (_: unknown, record: AIModelConfig) => (
                <Space>
                    <Button size="small" icon={<EditOutlined />} onClick={() => handleEditModel(record)}>编辑</Button>
                    <Button
                        size="small"
                        loading={testingModelKey === record._key}
                        onClick={() => handleTestModel(record)}
                    >
                        测试
                    </Button>
                    <Button size="small" danger icon={<DeleteOutlined />} onClick={() => handleDeleteModel(record._key)} />
                </Space>
            ),
        },
    ];

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
                <Spin size="large" tip="加载设置..."><div style={{ padding: 50 }} /></Spin>
            </div>
        );
    }

    const tabItems = [
        {
            key: 'basic',
            label: <span><SettingOutlined /> 基本信息</span>,
            forceRender: true,
            children: (
                <Form form={form} layout="vertical" onFinish={handleSaveBasic}>
                    <Card title="网站基本信息" style={{ marginBottom: 24 }}>
                        <Form.Item label="网站名称" name="siteName" rules={[{ required: true }]}>
                            <Input placeholder="涞腾医疗" />
                        </Form.Item>
                        <Form.Item label="网站地址" name="siteUrl">
                            <Input placeholder="https://www.laiteng.com" />
                        </Form.Item>
                    </Card>

                    <Card title="联系方式" style={{ marginBottom: 24 }}>
                        <Form.Item label="联系邮箱" name="contactEmail">
                            <Input placeholder="contact@example.com" />
                        </Form.Item>
                        <Form.Item label="联系电话" name="contactPhone">
                            <Input placeholder="+86 123 4567 8900" />
                        </Form.Item>
                        <Form.Item label="办公地址" name="address">
                            <TextArea rows={2} placeholder="输入完整的办公地址..." />
                        </Form.Item>
                    </Card>

                    <Card title="社交媒体链接" style={{ marginBottom: 24 }}>
                        <Form.Item label="Twitter / X" name={['socialLinks', 'twitter']}>
                            <Input placeholder="https://twitter.com/..." />
                        </Form.Item>
                        <Form.Item label="LinkedIn" name={['socialLinks', 'linkedin']}>
                            <Input placeholder="https://linkedin.com/company/..." />
                        </Form.Item>
                        <Form.Item label="微信公众号 ID" name={['socialLinks', 'wechat']}>
                            <Input placeholder="公众号 ID" />
                        </Form.Item>
                    </Card>

                    <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={saving} size="large">
                        保存基本设置
                    </Button>
                </Form>
            ),
        },
        {
            key: 'seo',
            label: <span><GlobalOutlined /> SEO 设置</span>,
            forceRender: true,
            children: (
                <Form form={seoForm} layout="vertical" onFinish={handleSaveSEO}>
                    <Card title="Meta 标签" style={{ marginBottom: 24 }}>
                        <Form.Item label="网站标题 (用于首页)" name="title" extra="将作为首页标题及全站标题后缀">
                            <Input placeholder="涞腾医疗 Laiteng Medical - 战术医疗专家" />
                        </Form.Item>
                        <Form.Item label="网站描述" name="description" extra="首页 Meta Description">
                            <TextArea rows={3} placeholder="简要介绍网站核心业务..." />
                        </Form.Item>
                        <Form.Item label="全局关键词" name="keywords" extra="全站通用的关键词">
                            <Select mode="tags" placeholder="输入关键词后按回车" />
                        </Form.Item>
                    </Card>

                    <Card title="社交分享图 (OG Image)" style={{ marginBottom: 24 }}>
                        {ogImage && (
                            <div style={{ marginBottom: 16 }}>
                                <Image src={urlFor(ogImage).width(400).url()} alt="OG Image" width={400} height={200} style={{ objectFit: 'cover', borderRadius: 8 }} />
                            </div>
                        )}
                        <Upload customRequest={handleImageUpload} showUploadList={false} accept="image/*">
                            <Button icon={uploading ? <LoadingOutlined /> : <UploadOutlined />} loading={uploading}>
                                {ogImage ? '更换图片' : '上传图片'}
                            </Button>
                        </Upload>
                    </Card>

                    <Card title="分析与验证" style={{ marginBottom: 24 }}>
                        <Form.Item label="Google Analytics ID" name="googleAnalyticsId" extra="格式如：G-XXXXXXXXXX">
                            <Input placeholder="G-..." />
                        </Form.Item>
                        <Form.Item label="Google Search Console 验证" name="googleSiteVerification">
                            <Input placeholder="verification_code..." />
                        </Form.Item>
                    </Card>

                    <Card title="爬虫与索引" style={{ marginBottom: 24 }}>
                        <Form.Item label="搜索引擎索引" name="enableNoIndex" valuePropName="checked"
                            extra="开启后将在全站添加 noindex，仅限开发/测试环境">
                            <Switch checkedChildren="禁止索引" unCheckedChildren="允许索引" />
                        </Form.Item>
                    </Card>

                    <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={saving} size="large">
                        保存 SEO 设置
                    </Button>
                </Form>
            ),
        },
        {
            key: 'ai',
            label: <span><RobotOutlined /> AI 模型</span>,
            forceRender: true,
            children: (
                <Form form={form} layout="vertical" onFinish={handleSaveBasic}>
                    <Card
                        title={<span><RobotOutlined style={{ marginRight: 8 }} />AI 模型配置</span>}
                        extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => handleAddModel()}>添加模型</Button>}
                        style={{ marginBottom: 24 }}
                    >
                        {aiModels.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '40px 0' }}>
                                <p style={{ color: '#999', marginBottom: 24 }}>还没有配置任何 AI 模型</p>
                                <Space>
                                    <Button onClick={() => handleAddModel('deepseek')}>+ DeepSeek</Button>
                                    <Button onClick={() => handleAddModel('doubao')}>+ 豆包</Button>
                                    <Button onClick={() => handleAddModel('claude')}>+ Claude</Button>
                                </Space>
                            </div>
                        ) : (
                            <Table dataSource={aiModels} columns={modelColumns} rowKey="_key" pagination={false} />
                        )}

                        <Divider />
                        <Text type="secondary">💡 快速添加：</Text>
                        <Space style={{ marginTop: 8 }} wrap>
                            <Button size="small" onClick={() => handleAddModel('deepseek')}>DeepSeek</Button>
                            <Button size="small" onClick={() => handleAddModel('doubao')}>豆包</Button>
                            <Button size="small" onClick={() => handleAddModel('claude')}>Claude</Button>
                            <Button size="small" onClick={() => handleAddModel('gemini')}>Gemini</Button>
                        </Space>
                    </Card>

                    <Card title="默认提示词" style={{ marginBottom: 24 }}>
                        <Form.Item name="defaultPrompt">
                            <TextArea rows={6} placeholder="设置 AI 对话的默认提示词..." />
                        </Form.Item>
                    </Card>

                    <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={saving} size="large">
                        保存 AI 设置
                    </Button>
                </Form>
            ),
        },
    ];

    return (
        <div>
            <Title level={2}>系统设置</Title>
            <Text type="secondary" style={{ display: 'block', marginBottom: 24 }}>
                在此管理网站基本信息、SEO 配置和 AI 模型
            </Text>

            <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} size="large" />

            {/* AI 模型编辑弹窗 */}
            <Modal
                title={editingModel ? '编辑模型' : '添加 AI 模型'}
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                footer={null}
                width={600}
            >
                <Form form={modelForm} layout="vertical" onFinish={handleSaveModel}>
                    <Form.Item label="模型名称" name="name" rules={[{ required: true }]}>
                        <Input placeholder="例如：DeepSeek Chat" />
                    </Form.Item>
                    <Form.Item label="模型 ID" name="modelName" rules={[{ required: true }]}>
                        <Input placeholder="例如：deepseek-chat" />
                    </Form.Item>
                    <Form.Item label="API Endpoint" name="apiEndpoint" rules={[{ required: true }]}>
                        <Input placeholder="https://api.example.com/v1/chat/completions" />
                    </Form.Item>
                    <Form.Item label="API Key" name="apiKey" rules={[{ required: true }]}>
                        <Input.Password placeholder="sk-..." />
                    </Form.Item>
                    <Form.Item label="Provider" name="provider">
                        <Select placeholder="选择 API 格式">
                            <Select.Option value="openai">OpenAI 格式</Select.Option>
                            <Select.Option value="anthropic">Anthropic 格式</Select.Option>
                            <Select.Option value="google">Google 格式</Select.Option>
                        </Select>
                    </Form.Item>
                    <Form.Item name="isDefault" valuePropName="checked">
                        <Switch checkedChildren="默认模型" unCheckedChildren="非默认" />
                    </Form.Item>
                    <Form.Item>
                        <Space>
                            <Button type="primary" htmlType="submit">保存</Button>
                            <Button onClick={() => setIsModalOpen(false)}>取消</Button>
                        </Space>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}
