'use client';

import { Card, Row, Col, Statistic, Button, Table, Typography, Space, Alert } from 'antd';
import {
    ShoppingOutlined,
    AppstoreOutlined,
    EyeOutlined,
    PlusOutlined,
    EditOutlined,
    MailOutlined,
} from '@ant-design/icons';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getDashboardStats } from '@/app/actions/dashboard';

const { Title, Text } = Typography;

interface RecentProduct {
    _id: string;
    title: string;
    slug?: { current: string };
    _createdAt: string;
}

interface RecentInquiry {
    _id: string;
    name: string;
    subject: string;
    status: string;
    _createdAt: string;
}

interface DashboardStats {
    totalProducts: number;
    totalCategories: number;
    totalInquiries: number;
    recentProducts: RecentProduct[];
    recentInquiries: RecentInquiry[];
}

export default function AdminDashboard() {
    const router = useRouter();
    const [stats, setStats] = useState<DashboardStats>({
        totalProducts: 0,
        totalCategories: 0,
        totalInquiries: 0,
        recentProducts: [],
        recentInquiries: [],
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchStats() {
            try {
                const result = await getDashboardStats();
                if (result.success && result.data) {
                    setStats(result.data);
                }
            } catch (err) {
                console.error('Dashboard stats failed:', err);
                setError('加载统计数据失败，请刷新重试');
            } finally {
                setLoading(false);
            }
        }

        fetchStats();
    }, []);

    return (
        <div>
            <div style={{ marginBottom: 24 }}>
                <Title level={2}>仪表盘</Title>
                <Text type="secondary">欢迎回来！这是您的网站管理概览。</Text>
            </div>

            {error && (
                <Alert
                    message={error}
                    type="error"
                    showIcon
                    closable
                    style={{ marginBottom: 24 }}
                    onClose={() => setError(null)}
                />
            )}

            {/* 统计卡片 */}
            <Row gutter={16} style={{ marginBottom: 24 }}>
                <Col xs={24} sm={8}>
                    <Card>
                        <Statistic
                            title="总产品数"
                            value={stats.totalProducts}
                            prefix={<ShoppingOutlined />}
                            loading={loading}
                            styles={{ content: { color: '#3f8600' } }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card>
                        <Statistic
                            title="产品分类"
                            value={stats.totalCategories}
                            prefix={<AppstoreOutlined />}
                            loading={loading}
                            styles={{ content: { color: '#1890ff' } }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={8}>
                    <Card>
                        <Statistic
                            title="Total Inquiries"
                            value={stats.totalInquiries}
                            prefix={<MailOutlined />}
                            loading={loading}
                            styles={{ content: { color: '#cf1322' } }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* 快捷操作 */}
            <Card
                title="快捷操作"
                style={{ marginBottom: 24 }}
            >
                <Space size="middle">
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        size="large"
                        onClick={() => router.push('/admin/products/new')}
                    >
                        添加新产品
                    </Button>
                    <Button
                        icon={<ShoppingOutlined />}
                        size="large"
                        onClick={() => router.push('/admin/products')}
                    >
                        管理产品
                    </Button>
                    <Button
                        icon={<AppstoreOutlined />}
                        size="large"
                        onClick={() => router.push('/admin/categories')}
                    >
                        管理分类
                    </Button>
                    <Button
                        icon={<EyeOutlined />}
                        size="large"
                        onClick={() => window.open('/', '_blank')}
                    >
                        查看网站
                    </Button>
                </Space>
            </Card>

            {/* 最近产品 */}
            <Card
                title="最近添加的产品"
                extra={<Link href="/admin/products">查看全部</Link>}
            >
                <Table
                    loading={loading}
                    dataSource={stats.recentProducts}
                    rowKey="_id"
                    pagination={false}
                    columns={[
                        {
                            title: '产品名称',
                            dataIndex: 'title',
                            key: 'title',
                            render: (text) => <Text strong>{text}</Text>,
                        },
                        {
                            title: '创建时间',
                            dataIndex: '_createdAt',
                            key: '_createdAt',
                            render: (date) => new Date(date).toLocaleDateString('zh-CN'),
                        },
                        {
                            title: '操作',
                            key: 'action',
                            render: (_, record) => (
                                <Space size="middle">
                                    <Button
                                        type="link"
                                        icon={<EditOutlined />}
                                        onClick={() => router.push(`/admin/products/${record._id}/edit`)}
                                    >
                                        编辑
                                    </Button>
                                    <Button
                                        type="link"
                                        icon={<EyeOutlined />}
                                        onClick={() => window.open(`/products/${record.slug?.current}`, '_blank')}
                                    >
                                        查看
                                    </Button>
                                </Space>
                            ),
                        },
                    ]}
                />
            </Card>

            {/* Recent Inquiries */}
            <Card
                title="Recent Inquiries"
                style={{ marginTop: 24 }}
            >
                <Table
                    loading={loading}
                    dataSource={stats.recentInquiries}
                    rowKey="_id"
                    pagination={false}
                    columns={[
                        {
                            title: 'Name',
                            dataIndex: 'name',
                            key: 'name',
                            render: (text) => <Text strong>{text}</Text>,
                        },
                        {
                            title: 'Subject',
                            dataIndex: 'subject',
                            key: 'subject',
                        },
                        {
                            title: 'Status',
                            dataIndex: 'status',
                            key: 'status',
                            render: (status) => (
                                <span style={{
                                    padding: '4px 8px',
                                    borderRadius: '4px',
                                    background: status === 'new' ? '#e6f7ff' : '#f5f5f5',
                                    color: status === 'new' ? '#1890ff' : '#666',
                                    textTransform: 'capitalize'
                                }}>
                                    {status}
                                </span>
                            )
                        },
                        {
                            title: 'Date',
                            dataIndex: '_createdAt',
                            key: '_createdAt',
                            render: (date) => new Date(date).toLocaleDateString('zh-CN'),
                        },
                    ]}
                />
            </Card>
        </div >
    );
}
