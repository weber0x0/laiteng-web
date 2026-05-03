'use client';

import { useEffect, useState, useCallback } from 'react';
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
    Modal,
    Select,
    Spin,
    Divider,
} from 'antd';
import {
    SaveOutlined,
    RobotOutlined,
    PlusOutlined,
    CheckCircleOutlined,
    CloseCircleOutlined,
    GlobalOutlined,
} from '@ant-design/icons';
import { getSettings, updateSettings } from '@/app/actions/settings';
import { testAIConnection } from '@/app/actions/ai';
import { AIModelConfig, SettingsData } from '@/types/settings';

const { Title } = Typography;
const { TextArea } = Input;

interface FormValues {
    title?: string;
    siteUrl?: string;
    contactEmail?: string;
    contactPhone?: string;
    address?: string;
    defaultPrompt?: string;
    socialLinks?: SettingsData['socialLinks'];
}

// AI 模型预设模板
const MODEL_PRESETS = {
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

export default function SettingsPage() {
    const [form] = Form.useForm();
    const [modelForm] = Form.useForm();
    const { message } = App.useApp();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [aiModels, setAiModels] = useState<AIModelConfig[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingModel, setEditingModel] = useState<AIModelConfig | null>(null);
    const [testingModelKey, setTestingModelKey] = useState<string | null>(null);

    const loadSettings = useCallback(async () => {
        try {
            setLoading(true);
            const result = await getSettings();
            if (result.success && result.data) {
                // Delay setFieldsValue to ensure Form is mounted
                setTimeout(() => {
                    form.setFieldsValue({
                        title: result.data.title,
                        siteUrl: result.data.siteUrl,
                        defaultPrompt: result.data.defaultPrompt,
                        contactEmail: result.data.contactEmail,
                        contactPhone: result.data.contactPhone,
                        address: result.data.address,
                        socialLinks: result.data.socialLinks,
                    });
                }, 0);
                setAiModels(result.data.aiModels || []);
            }
        } catch {
            message.error('加载设置失败');
        } finally {
            setLoading(false);
        }
    }, [form, message]);

    useEffect(() => {
        loadSettings();
    }, [loadSettings]);

    async function handleSaveBasic(values: FormValues) {
        try {
            setSaving(true);
            const result = await updateSettings({
                title: values.title,
                siteUrl: values.siteUrl,
                defaultPrompt: values.defaultPrompt,
                contactEmail: values.contactEmail,
                contactPhone: values.contactPhone,
                address: values.address,
                socialLinks: values.socialLinks,
                aiModels: aiModels,
            });

            if (result.success) {
                message.success('设置已保存');
            } else {
                message.error('保存失败');
            }
        } catch (error) {
            message.error('保存失败');
        } finally {
            setSaving(false);
        }
    }

    function handleAddModel(preset?: string) {
        setEditingModel(null);
        modelForm.resetFields();

        if (preset && MODEL_PRESETS[preset as keyof typeof MODEL_PRESETS]) {
            const presetData = MODEL_PRESETS[preset as keyof typeof MODEL_PRESETS];
            modelForm.setFieldsValue(presetData);
        }

        setIsModalOpen(true);
    }

    function handleEditModel(model: AIModelConfig) {
        setEditingModel(model);
        modelForm.setFieldsValue({
            name: model.name,
            apiEndpoint: model.apiEndpoint,
            modelName: model.modelName,
            provider: model.provider,
        });
        setIsModalOpen(true);
    }

    async function handleDeleteModel(modelKey: string) {
        Modal.confirm({
            title: '确认删除',
            content: '确定要删除此模型吗？',
            okText: '删除',
            okType: 'danger',
            cancelText: '取消',
            onOk: async () => {
                const newModels = aiModels.filter(m => m._key !== modelKey);
                setAiModels(newModels);

                // 立即保存
                const result = await updateSettings({
                    ...form.getFieldsValue(),
                    aiModels: newModels,
                });

                if (result.success) {
                    message.success('模型已删除');
                } else {
                    message.error('删除失败');
                }
            },
        });
    }

    async function handleToggleDefault(modelKey: string) {
        const newModels = aiModels.map(m => ({
            ...m,
            isDefault: m._key === modelKey,
        }));
        setAiModels(newModels);

        // 立即保存
        const result = await updateSettings({
            ...form.getFieldsValue(),
            aiModels: newModels,
        });

        if (result.success) {
            message.success('默认模型已更新');
        }
    }

    async function handleToggleEnabled(modelKey: string) {
        const newModels = aiModels.map(m =>
            m._key === modelKey ? { ...m, enabled: !m.enabled } : m
        );
        setAiModels(newModels);

        // 立即保存
        const result = await updateSettings({
            ...form.getFieldsValue(),
            aiModels: newModels,
        });

        if (result.success) {
            message.success('状态已更新');
        }
    }

    async function handleSaveModel(values: Omit<AIModelConfig, '_key' | 'enabled' | 'isDefault'>) {
        try {
            let newModels;

            if (editingModel) {
                // 编辑现有模型
                newModels = aiModels.map(m =>
                    m._key === editingModel._key
                        ? { ...m, ...values }
                        : m
                );
            } else {
                // 添加新模型
                const newModel = {
                    _key: `model-${Date.now()}`,
                    ...values,
                    enabled: true,
                    isDefault: aiModels.length === 0, // 如果是第一个，设为默认
                };
                newModels = [...aiModels, newModel];
            }

            setAiModels(newModels);

            // 保存到设置
            const result = await updateSettings({
                ...form.getFieldsValue(),
                aiModels: newModels,
            });

            if (result.success) {
                message.success(editingModel ? '模型已更新' : '模型已添加');
                setIsModalOpen(false);
                modelForm.resetFields();
            } else {
                message.error('保存失败');
            }
        } catch (error) {
            message.error('保存失败');
        }
    }

    async function handleTestConnection(model: AIModelConfig) {
        setTestingModelKey(model._key);
        message.loading({ content: '正在测试连接...', key: 'test', duration: 0 });

        try {
            const testResult = await testAIConnection(model);

            if (testResult.success) {
                const latencyMsg = testResult.latency ? ` (${testResult.latency}ms)` : '';
                message.success({ content: `API 连接成功！${latencyMsg}`, key: 'test' });
            } else {
                message.error({ content: testResult.error || 'API 连接失败', key: 'test' });
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'API 连接失败';
            message.error({ content: errorMessage, key: 'test' });
        } finally {
            setTestingModelKey(null);
        }
    }

    const columns = [
        {
            title: '模型名称',
            dataIndex: 'name',
            key: 'name',
            render: (text: string, record: AIModelConfig) => (
                <Space>
                    <span style={{ fontWeight: 500 }}>{text}</span>
                    {record.isDefault && <Tag color="blue">默认</Tag>}
                </Space>
            ),
        },
        {
            title: 'Provider',
            dataIndex: 'provider',
            key: 'provider',
            render: (provider: string) => {
                const colors: Record<string, string> = {
                    openai: 'green',
                    anthropic: 'orange',
                    google: 'cyan',
                    custom: 'purple',
                };
                return <Tag color={colors[provider]}>{provider.toUpperCase()}</Tag>;
            },
        },
        {
            title: '模型',
            dataIndex: 'modelName',
            key: 'modelName',
            render: (text: string) => <code style={{ fontSize: '12px' }}>{text}</code>,
        },
        {
            title: '状态',
            dataIndex: 'enabled',
            key: 'enabled',
            render: (enabled: boolean) =>
                enabled ? (
                    <Tag icon={<CheckCircleOutlined />} color="success">启用</Tag>
                ) : (
                    <Tag icon={<CloseCircleOutlined />} color="default">禁用</Tag>
                ),
        },
        {
            title: '操作',
            key: 'actions',
            render: (_: unknown, record: AIModelConfig) => (
                <Space size="small">
                    <Button
                        size="small"
                        loading={testingModelKey === record._key}
                        onClick={() => handleTestConnection(record)}
                        icon={<GlobalOutlined />}
                    >
                        测试
                    </Button>
                    <Button size="small" onClick={() => handleEditModel(record)}>编辑</Button>
                    <Button
                        size="small"
                        onClick={() => handleToggleEnabled(record._key)}
                    >
                        {record.enabled ? '禁用' : '启用'}
                    </Button>
                    {!record.isDefault && (
                        <Button
                            size="small"
                            type="link"
                            onClick={() => handleToggleDefault(record._key)}
                        >
                            设为默认
                        </Button>
                    )}
                    <Button
                        size="small"
                        danger
                        onClick={() => handleDeleteModel(record._key)}
                    >
                        删除
                    </Button>
                </Space>
            ),
        },
    ];

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
                <Spin size="large" tip="加载设置...">
                    <div style={{ padding: 50 }} />
                </Spin>
            </div>
        );
    }

    return (
        <div>
            <Title level={2}>系统设置</Title>

            <Form form={form} layout="vertical" onFinish={handleSaveBasic}>
                <Card title="网站基本信息" style={{ marginBottom: 24 }}>
                    <Form.Item
                        label="网站名称"
                        name="title"
                        rules={[{ required: true, message: '请输入网站名称' }]}
                    >
                        <Input size="large" placeholder="涞腾医疗" />
                    </Form.Item>
                    <Form.Item
                        label="网站地址"
                        name="siteUrl"
                        rules={[{ required: true, message: '请输入网站地址', type: 'url' }]}
                    >
                        <Input size="large" placeholder="https://www.laiteng.com" />
                    </Form.Item>
                </Card>

                <Card title="联系方式" style={{ marginBottom: 24 }}>
                    <Form.Item label="联系邮箱" name="contactEmail">
                        <Input size="large" placeholder="contact@example.com" />
                    </Form.Item>
                    <Form.Item label="联系电话" name="contactPhone">
                        <Input size="large" placeholder="+86 123 4567 8900" />
                    </Form.Item>
                    <Form.Item label="办公地址" name="address">
                        <TextArea rows={3} placeholder="输入完整的办公地址..." />
                    </Form.Item>
                </Card>

                <Card title="社交媒体链接" style={{ marginBottom: 24 }}>
                    <Form.Item label="Twitter / X" name={['socialLinks', 'twitter']}>
                        <Input placeholder="https://twitter.com/..." />
                    </Form.Item>
                    <Form.Item label="Facebook" name={['socialLinks', 'facebook']}>
                        <Input placeholder="https://facebook.com/..." />
                    </Form.Item>
                    <Form.Item label="LinkedIn" name={['socialLinks', 'linkedin']}>
                        <Input placeholder="https://linkedin.com/in/..." />
                    </Form.Item>
                    <Form.Item label="Instagram" name={['socialLinks', 'instagram']}>
                        <Input placeholder="https://instagram.com/..." />
                    </Form.Item>
                    <Form.Item label="YouTube" name={['socialLinks', 'youtube']}>
                        <Input placeholder="https://youtube.com/..." />
                    </Form.Item>
                </Card>

                <Card
                    title={
                        <span>
                            <RobotOutlined style={{ marginRight: 8 }} />
                            AI 模型配置
                        </span>
                    }
                    extra={
                        <Button type="primary" icon={<PlusOutlined />} onClick={() => handleAddModel()}>
                            添加模型
                        </Button>
                    }
                    style={{ marginBottom: 24 }}
                >
                    {aiModels.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '40px 0' }}>
                            <p style={{ color: '#999', marginBottom: 24 }}>还没有配置任何 AI 模型</p>
                            <Space>
                                <Button onClick={() => handleAddModel('deepseek')}>+ DeepSeek</Button>
                                <Button onClick={() => handleAddModel('doubao')}>+ 豆包</Button>
                                <Button onClick={() => handleAddModel('claude')}>+ Claude</Button>
                                <Button onClick={() => handleAddModel('gemini')}>+ Gemini</Button>
                            </Space>
                        </div>
                    ) : (
                        <Table
                            dataSource={aiModels}
                            columns={columns}
                            rowKey="_key"
                            pagination={false}
                        />
                    )}

                    <Divider />

                    <div style={{ background: '#f0f2f5', padding: '12px', borderRadius: '4px' }}>
                        <p style={{ margin: 0, fontSize: '12px', color: '#666', fontWeight: 500 }}>
                            💡 快速添加常用模型：
                        </p>
                        <Space style={{ marginTop: 8 }} wrap>
                            <Button size="small" onClick={() => handleAddModel('deepseek')}>DeepSeek V3</Button>
                            <Button size="small" onClick={() => handleAddModel('doubao')}>豆包 Pro</Button>
                            <Button size="small" onClick={() => handleAddModel('claude')}>Claude 3.5</Button>
                            <Button size="small" onClick={() => handleAddModel('gemini')}>Gemini 1.5</Button>
                            <Button size="small" onClick={() => handleAddModel('groq')}>Groq Llama</Button>
                        </Space>
                    </div>
                </Card>

                <Card title="默认提示词模板" style={{ marginBottom: 24 }}>
                    <Form.Item
                        name="defaultPrompt"
                        tooltip="用 {productName} 作为产品名称的占位符"
                    >
                        <TextArea
                            rows={12}
                            placeholder="输入提示词模板..."
                            style={{ fontFamily: 'monospace', fontSize: '13px' }}
                        />
                    </Form.Item>
                </Card>

                <Form.Item>
                    <Button type="primary" htmlType="submit" icon={<SaveOutlined />} size="large" loading={saving}>
                        保存设置
                    </Button>
                </Form.Item>
            </Form>

            {/* 添加/编辑模型 Modal */}
            <Modal
                title={editingModel ? '编辑 AI 模型' : '添加 AI 模型'}
                open={isModalOpen}
                onOk={() => modelForm.submit()}
                onCancel={() => {
                    setIsModalOpen(false);
                    modelForm.resetFields();
                }}
                width={600}
                okText="保存"
                cancelText="取消"
            >
                <Form form={modelForm} layout="vertical" onFinish={handleSaveModel}>
                    <Form.Item
                        label="模型名称"
                        name="name"
                        rules={[{ required: true, message: '请输入模型名称' }]}
                    >
                        <Input placeholder="如：DeepSeek V3" />
                    </Form.Item>

                    <Form.Item
                        label="Provider 类型"
                        name="provider"
                        rules={[{ required: true, message: '请选择 Provider 类型' }]}
                    >
                        <Select>
                            <Select.Option value="openai">OpenAI 兼容（DeepSeek、豆包、Groq等）</Select.Option>
                            <Select.Option value="anthropic">Anthropic (Claude)</Select.Option>
                            <Select.Option value="google">Google (Gemini)</Select.Option>
                            <Select.Option value="custom">自定义</Select.Option>
                        </Select>
                    </Form.Item>

                    <Form.Item
                        label="API 端点"
                        name="apiEndpoint"
                        rules={[{ required: true, message: '请输入 API 端点', type: 'url' }]}
                    >
                        <Input placeholder="https://api.example.com/v1/chat/completions" />
                    </Form.Item>

                    <Form.Item
                        label="API Key"
                        name="apiKey"
                        rules={[{ required: !editingModel, message: '请输入 API Key' }]}
                    >
                        <Input.Password placeholder={editingModel ? '留空保持不变' : 'sk-...'} />
                    </Form.Item>

                    <Form.Item
                        label="模型名称"
                        name="modelName"
                        rules={[{ required: true, message: '请输入模型名称' }]}
                    >
                        <Input placeholder="如：deepseek-chat" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}
