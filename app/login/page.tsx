'use client';

import { useState } from 'react';
import { Form, Input, Button, Card, Typography, App, Space } from 'antd';
import { UserOutlined, LockOutlined, LoginOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { login } from '@/app/actions/auth';

const { Title, Text } = Typography;

export default function LoginPage() {
    const router = useRouter();
    const { message } = App.useApp();
    const [loading, setLoading] = useState(false);

    const handleLogin = async (values: { username: string; password: string }) => {
        setLoading(true);
        try {
            const result = await login(values.username, values.password);

            if (result.success) {
                message.success('登录成功！');
                router.push('/admin');
                router.refresh();
            } else {
                message.error(result.error || '登录失败');
            }
        } catch (error) {
            message.error('登录失败，请重试');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #1B365D 0%, #2C5282 50%, #1B365D 100%)',
            padding: '20px',
        }}>
            <Card
                style={{
                    width: '100%',
                    maxWidth: 420,
                    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                    borderRadius: '12px',
                }}
            >
                <Space orientation="vertical" size="large" style={{ width: '100%', textAlign: 'center' }}>
                    {/* Logo */}
                    <div>
                        <div style={{
                            width: 64,
                            height: 64,
                            margin: '0 auto 16px',
                            background: '#1B365D',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '32px',
                            color: 'white',
                        }}>
                            🏥
                        </div>
                        <Title level={3} style={{ margin: '0 0 8px 0' }}>
                            涞腾医疗后台管理
                        </Title>
                        <Text type="secondary">Laiteng Medical Admin</Text>
                    </div>

                    {/* Login Form */}
                    <Form
                        name="login"
                        onFinish={handleLogin}
                        autoComplete="off"
                        size="large"
                        style={{ marginTop: 24 }}
                    >
                        <Form.Item
                            name="username"
                            rules={[{ required: true, message: '请输入用户名' }]}
                        >
                            <Input
                                prefix={<UserOutlined />}
                                placeholder="用户名"
                            />
                        </Form.Item>

                        <Form.Item
                            name="password"
                            rules={[{ required: true, message: '请输入密码' }]}
                        >
                            <Input.Password
                                prefix={<LockOutlined />}
                                placeholder="密码"
                            />
                        </Form.Item>

                        <Form.Item>
                            <Button
                                type="primary"
                                htmlType="submit"
                                loading={loading}
                                block
                                icon={<LoginOutlined />}
                                style={{ height: 44 }}
                            >
                                登录
                            </Button>
                        </Form.Item>
                    </Form>

                    <Text type="secondary" style={{ fontSize: 12 }}>
                        © 2025 Laiteng Medical. All rights reserved.
                    </Text>
                </Space>
            </Card>
        </div>
    );
}
