'use client';

import { useState, useEffect, useCallback } from 'react';
import {
    Card,
    Row,
    Col,
    Table,
    Tag,
    Progress,
    Typography,
    Statistic,
    Space,
    Tooltip,
    App,
    Tabs,
    Badge,
    Button,
} from 'antd';
import {
    CheckCircleOutlined,
    WarningOutlined,
    CloseCircleOutlined,
    FileTextOutlined,
    ShoppingOutlined,
    ReadOutlined,
    AppstoreOutlined,
    GlobalOutlined,
    ReloadOutlined,
} from '@ant-design/icons';
import { getFullSeoAudit } from '@/app/actions/seoAudit';
import type { ColumnsType } from 'antd/es/table';
import Link from 'next/link';

const { Title, Text } = Typography;

interface SeoAuditItem {
    _id: string;
    title: string;
    slug: string;
    type: 'page' | 'product' | 'blog' | 'category';
    hasH1: boolean;
    hasMetaTitle: boolean;
    hasMetaDescription: boolean;
    hasKeywords: boolean;
    hasOgImage: boolean;
    isPublished: boolean;
    score: number;
    issues: string[];
}

interface SeoAuditSummary {
    totalItems: number;
    avgScore: number;
    publishedCount: number;
    issuesCount: number;
    byType: Record<string, { count: number; avgScore: number }>;
}

const typeLabels: Record<string, string> = {
    page: '页面',
    product: '产品',
    blog: '博客',
    category: '分类',
};

const typeIcons: Record<string, React.ReactNode> = {
    page: <FileTextOutlined />,
    product: <ShoppingOutlined />,
    blog: <ReadOutlined />,
    category: <AppstoreOutlined />,
};

const typeLinks: Record<string, string> = {
    page: '/admin/pages',
    product: '/admin/products',
    blog: '/admin/blog',
    category: '/admin/categories',
};

function getScoreColor(score: number): string {
    if (score >= 80) return '#52c41a';
    if (score >= 60) return '#faad14';
    if (score >= 40) return '#fa8c16';
    return '#f5222d';
}

function getScoreStatus(score: number): 'success' | 'normal' | 'active' | 'exception' {
    if (score >= 80) return 'success';
    if (score >= 60) return 'active';
    if (score >= 40) return 'normal';
    return 'exception';
}

function getScoreIcon(score: number) {
    if (score >= 80) return <CheckCircleOutlined style={{ color: '#52c41a' }} />;
    if (score >= 60) return <WarningOutlined style={{ color: '#faad14' }} />;
    return <CloseCircleOutlined style={{ color: '#f5222d' }} />;
}

export default function SeoAuditPage() {
    const [loading, setLoading] = useState(true);
    const [summary, setSummary] = useState<SeoAuditSummary | null>(null);
    const [items, setItems] = useState<SeoAuditItem[]>([]);
    const [activeTab, setActiveTab] = useState('all');
    const { message } = App.useApp();

    const fetchAudit = useCallback(async () => {
        try {
            setLoading(true);
            const result = await getFullSeoAudit();
            if (result.success && result.data) {
                setSummary(result.data.summary);
                setItems(result.data.items);
            } else {
                message.error('获取 SEO 审计数据失败');
            }
        } catch {
            message.error('获取 SEO 审计数据失败');
        } finally {
            setLoading(false);
        }
    }, [message]);

    useEffect(() => {
        fetchAudit();
    }, [fetchAudit]);

    const filteredItems = activeTab === 'all'
        ? items
        : items.filter(item => item.type === activeTab);

    const columns: ColumnsType<SeoAuditItem> = [
        {
            title: '内容',
            key: 'content',
            width: '30%',
            render: (_, record) => {
                // Generate edit link based on type
                const editLink = record.type === 'product'
                    ? `/admin/products/${record._id}/edit`
                    : record.type === 'blog'
                        ? `/admin/blog` // Blog editing is on the list page
                        : record.type === 'category'
                            ? `/admin/categories` // Category editing is on the list page
                            : `/admin/pages`; // Page editing is on the list page

                // Generate frontend preview link
                const previewLink = record.type === 'product'
                    ? `/products/${record.slug}`
                    : record.type === 'blog'
                        ? `/blog/${record.slug}`
                        : record.type === 'category'
                            ? `/products/category/${record.slug}`
                            : `/${record.slug}`;

                return (
                    <Space>
                        {typeIcons[record.type]}
                        <div>
                            <div>
                                <Link
                                    href={editLink}
                                    style={{ color: '#1677ff', fontWeight: 500 }}
                                >
                                    {record.title || '(无标题)'}
                                </Link>
                            </div>
                            <Link
                                href={previewLink}
                                target="_blank"
                                style={{ fontSize: 12, color: '#999' }}
                            >
                                /{record.slug || '...'}
                            </Link>
                        </div>
                    </Space>
                );
            },
        },
        {
            title: '类型',
            dataIndex: 'type',
            key: 'type',
            width: '10%',
            render: (type) => (
                <Tag>{typeLabels[type]}</Tag>
            ),
        },
        {
            title: 'SEO 评分',
            dataIndex: 'score',
            key: 'score',
            width: '15%',
            sorter: (a, b) => a.score - b.score,
            render: (score) => (
                <Space>
                    {getScoreIcon(score)}
                    <Progress
                        percent={score}
                        size="small"
                        status={getScoreStatus(score)}
                        style={{ width: 80 }}
                        showInfo={false}
                    />
                    <span style={{ color: getScoreColor(score), fontWeight: 600 }}>
                        {score}
                    </span>
                </Space>
            ),
        },
        {
            title: 'SEO 元素',
            key: 'elements',
            width: '25%',
            render: (_, record) => (
                <Space wrap>
                    <Tooltip title="H1 标题">
                        <Tag color={record.hasH1 ? 'green' : 'red'}>H1</Tag>
                    </Tooltip>
                    <Tooltip title="Meta 标题">
                        <Tag color={record.hasMetaTitle ? 'green' : 'red'}>Title</Tag>
                    </Tooltip>
                    <Tooltip title="Meta 描述">
                        <Tag color={record.hasMetaDescription ? 'green' : 'red'}>Desc</Tag>
                    </Tooltip>
                    <Tooltip title="关键词">
                        <Tag color={record.hasKeywords ? 'green' : 'orange'}>Kw</Tag>
                    </Tooltip>
                    <Tooltip title="OG 图片">
                        <Tag color={record.hasOgImage ? 'green' : 'orange'}>Img</Tag>
                    </Tooltip>
                </Space>
            ),
        },
        {
            title: '问题',
            dataIndex: 'issues',
            key: 'issues',
            width: '20%',
            render: (issues: string[]) => (
                issues.length > 0 ? (
                    <Tooltip title={issues.join('、')}>
                        <Badge count={issues.length} style={{ backgroundColor: issues.length > 2 ? '#f5222d' : '#faad14' }} />
                    </Tooltip>
                ) : (
                    <CheckCircleOutlined style={{ color: '#52c41a' }} />
                )
            ),
        },
    ];

    return (
        <div>
            <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <Title level={2} style={{ margin: 0 }}>
                        <GlobalOutlined style={{ marginRight: 12 }} />
                        SEO 审计
                    </Title>
                    <Text type="secondary">检查所有内容的搜索引擎优化状态</Text>
                </div>
                <Button
                    type="primary"
                    icon={<ReloadOutlined />}
                    onClick={fetchAudit}
                    loading={loading}
                >
                    重新扫描
                </Button>
            </div>

            {/* Summary Cards */}
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="总体评分"
                            value={summary?.avgScore || 0}
                            suffix="/ 100"
                            styles={{ content: { color: getScoreColor(summary?.avgScore || 0) } }}
                            prefix={getScoreIcon(summary?.avgScore || 0)}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="内容总数"
                            value={summary?.totalItems || 0}
                            suffix="项"
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="已发布"
                            value={summary?.publishedCount || 0}
                            suffix="项"
                            styles={{ content: { color: '#52c41a' } }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card>
                        <Statistic
                            title="SEO 问题"
                            value={summary?.issuesCount || 0}
                            suffix="个"
                            styles={{ content: { color: (summary?.issuesCount || 0) > 0 ? '#f5222d' : '#52c41a' } }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Type Breakdown */}
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                {summary?.byType && Object.entries(summary.byType).map(([type, data]) => (
                    <Col xs={12} sm={6} key={type}>
                        <Card size="small">
                            <Link href={typeLinks[type]} style={{ color: 'inherit', textDecoration: 'none' }}>
                                <Space>
                                    {typeIcons[type]}
                                    <span>{typeLabels[type]}</span>
                                </Space>
                                <div style={{ marginTop: 8 }}>
                                    <Progress
                                        percent={data.avgScore}
                                        size="small"
                                        status={getScoreStatus(data.avgScore)}
                                    />
                                    <Text type="secondary" style={{ fontSize: 12 }}>
                                        {data.count} 项
                                    </Text>
                                </div>
                            </Link>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Items Table */}
            <Card>
                <Tabs
                    activeKey={activeTab}
                    onChange={setActiveTab}
                    items={[
                        { key: 'all', label: `全部 (${items.length})` },
                        { key: 'page', label: `页面 (${items.filter(i => i.type === 'page').length})` },
                        { key: 'product', label: `产品 (${items.filter(i => i.type === 'product').length})` },
                        { key: 'blog', label: `博客 (${items.filter(i => i.type === 'blog').length})` },
                        { key: 'category', label: `分类 (${items.filter(i => i.type === 'category').length})` },
                    ]}
                />
                <Table
                    columns={columns}
                    dataSource={filteredItems}
                    rowKey="_id"
                    loading={loading}
                    pagination={{ pageSize: 20 }}
                    size="middle"
                />
            </Card>
        </div>
    );
}
