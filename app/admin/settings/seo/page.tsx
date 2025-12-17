'use client';

import { useState, useEffect } from 'react';
import { Card, Form, Input, Button, message, Upload, Select, Radio, Switch, Divider } from 'antd';
import { SaveOutlined, UploadOutlined, LoadingOutlined } from '@ant-design/icons';
import { getSiteSettings, updateSiteSettings } from '@/app/actions/siteSettings';
import { uploadImage } from '@/app/actions/product';
import Image from 'next/image';
import { urlFor } from '@/sanity/lib/image';

const { TextArea } = Input;

export default function GlobalSEOPage() {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [ogImage, setOgImage] = useState<any>(null);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        setLoading(true);
        const result = await getSiteSettings();
        if (result.success && result.data) {
            form.setFieldsValue(result.data);
            if (result.data.ogImage) {
                setOgImage(result.data.ogImage);
            }
        }
        setLoading(false);
    };

    const onFinish = async (values: any) => {
        setSaving(true);
        try {
            const updates = {
                ...values,
                ogImage: ogImage
            };

            const result = await updateSiteSettings(updates);
            if (result.success) {
                message.success('全局 SEO 设置已更新');
            } else {
                message.error('更新失败');
            }
        } catch (error) {
            console.error(error);
            message.error('更新失败');
        } finally {
            setSaving(false);
        }
    };

    const handleImageUpload = async (options: any) => {
        const { file, onSuccess, onError } = options;
        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('file', file);
            const result = await uploadImage(formData);

            if (result.success && result.data) {
                const asset = result.data;
                const newImage = {
                    _type: 'image',
                    asset: {
                        _type: 'reference',
                        _ref: asset._id
                    }
                };
                setOgImage(newImage);
                onSuccess(null);
                message.success('图片上传成功');
            } else {
                throw new Error('Upload failed');
            }
        } catch (error) {
            onError(error);
            message.error('图片上传失败');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div style={{ maxWidth: 800, margin: '0 auto', padding: 24 }}>
            <h1 style={{ marginBottom: 24 }}>全局 SEO 设置</h1>

            <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
            >
                <Card loading={loading}>
                    <Form.Item
                        label="网站标题 (Site Title)"
                        name="title"
                        extra="将作为首页标题及全站标题后缀"
                        rules={[{ required: true, message: '请输入网站标题' }]}
                    >
                        <Input placeholder="例如：涞腾医疗 Laiteng Medical - 战术医疗专家" />
                    </Form.Item>

                    <Form.Item
                        label="网站描述 (Site Description)"
                        name="description"
                        extra="首页 Meta Description"
                        rules={[{ required: true, message: '请输入网站描述' }]}
                    >
                        <TextArea rows={4} placeholder="简要介绍网站核心业务..." />
                    </Form.Item>

                    <Form.Item
                        label="全局关键词 (Global Keywords)"
                        name="keywords"
                        extra="全站通用的关键词，如品牌名、核心行业词"
                    >
                        <Select mode="tags" placeholder="输入关键词后按回车" />
                    </Form.Item>

                    <Form.Item label="默认社交分享图 (Default OG Image)">
                        <div style={{ marginBottom: 16 }}>
                            {ogImage && (
                                <Image
                                    src={urlFor(ogImage).width(400).url()}
                                    alt="OG Image"
                                    width={400}
                                    height={200}
                                    style={{ maxWidth: '100%', height: 'auto', objectFit: 'cover' }}
                                />
                            )}
                            <Upload
                                customRequest={handleImageUpload}
                                showUploadList={false}
                                accept="image/*"
                            >
                                <Button icon={uploading ? <LoadingOutlined /> : <UploadOutlined />} loading={uploading}>
                                    {ogImage ? '更换图片' : '上传图片'}
                                </Button>
                            </Upload>
                        </div>
                    </Form.Item>
                </Card>

                <Card title="脚本与验证 (Scripts & Verification)" style={{ marginBottom: 24 }}>
                    <Form.Item
                        label="Google Analytics ID"
                        name="googleAnalyticsId"
                        extra="格式如：G-XXXXXXXXXX"
                    >
                        <Input placeholder="G-..." />
                    </Form.Item>
                    <Form.Item
                        label="Google Tag Manager ID"
                        name="googleTagManagerId"
                        extra="格式如：GTM-XXXXXXX"
                    >
                        <Input placeholder="GTM-..." />
                    </Form.Item>
                    <Form.Item
                        label="Google Search Console 验证代码"
                        name="googleSiteVerification"
                        extra="HTML 标记中的 content 值"
                    >
                        <Input placeholder="verification_code..." />
                    </Form.Item>
                </Card>

                <Card title="爬虫与索引 (Crawling & Indexing)" style={{ marginBottom: 24 }}>
                    <Form.Item
                        label="Robots.txt 模式"
                        name="robotsTxtMode"
                    >
                        <Radio.Group>
                            <Radio value="default">默认 (允许所有)</Radio>
                            <Radio value="custom">自定义</Radio>
                        </Radio.Group>
                    </Form.Item>
                    <Form.Item
                        noStyle
                        shouldUpdate={(prevValues, currentValues) => prevValues.robotsTxtMode !== currentValues.robotsTxtMode}
                    >
                        {({ getFieldValue }) =>
                            getFieldValue('robotsTxtMode') === 'custom' ? (
                                <Form.Item
                                    label="自定义 Robots.txt 内容"
                                    name="customRobotsTxt"
                                    rules={[{ required: true, message: '请输入 robots.txt 内容' }]}
                                >
                                    <TextArea
                                        rows={8}
                                        style={{ fontFamily: 'monospace' }}
                                        placeholder="User-agent: *..."
                                    />
                                </Form.Item>
                            ) : null
                        }
                    </Form.Item>

                    <Divider />

                    <Form.Item
                        label="搜索引擎索引 (Indexing)"
                        name="enableNoIndex"
                        valuePropName="checked"
                        extra="开启后将在全站添加 <meta name='robots' content='noindex' />，建议仅在开发或测试环境开启"
                    >
                        <Switch checkedChildren="禁止索引 (NoIndex)" unCheckedChildren="允许索引" />
                    </Form.Item>
                </Card>

                <Card>
                    <Form.Item style={{ marginBottom: 0 }}>
                        <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={saving} size="large">
                            保存设置
                        </Button>
                    </Form.Item>
                </Card>
            </Form>
        </div >
    );
}
