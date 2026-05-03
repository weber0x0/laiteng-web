'use client';

import { useState, useEffect, useCallback } from 'react';
import {
    Table,
    Button,
    Space,
    Input,
    Tag,
    Popconfirm,
    Select,
    Typography,
    App,
} from 'antd';
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    EyeOutlined,
    SearchOutlined,
} from '@ant-design/icons';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getProducts, deleteProduct, getCategories } from '@/app/actions/product';
import type { ColumnsType } from 'antd/es/table';

const { Title } = Typography;
const { Search } = Input;

interface Product {
    _id: string;
    title: string;
    sku?: string;
    slug: { current: string };
    categories: string[];
    _createdAt: string;
}

export default function ProductsListPage() {
    const router = useRouter();
    const { message } = App.useApp();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchText, setSearchText] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [categories, setCategories] = useState<string[]>([]);

    const fetchProducts = useCallback(async () => {
        try {
            setLoading(true);
            const result = await getProducts();
            if (result.success && result.data) {
                setProducts(result.data);
            } else {
                message.error('获取产品列表失败');
            }
        } catch (err) {
            message.error('获取产品列表失败');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [message]);

    const fetchCategories = useCallback(async () => {
        try {
            const result = await getCategories();
            if (result.success && result.data) {
                setCategories(result.data.map((c: { title: string }) => c.title));
            }
        } catch (err) {
            console.error(err);
        }
    }, []);

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, [fetchProducts, fetchCategories]);

    async function handleDelete(id: string) {
        try {
            const result = await deleteProduct(id);
            if (result.success) {
                message.success('产品删除成功');
                fetchProducts();
            } else {
                message.error('删除失败');
            }
        } catch (error) {
            message.error('删除失败');
            console.error(error);
        }
    }

    const filteredProducts = products.filter(product => {
        const matchesSearch = (product.title?.toLowerCase() || '').includes(searchText.toLowerCase()) ||
            (product.sku?.toLowerCase() || '').includes(searchText.toLowerCase());

        const matchesCategory = selectedCategory === 'all' ||
            (product.categories || []).includes(selectedCategory);

        return matchesSearch && matchesCategory;
    });

    const columns: ColumnsType<Product> = [
        {
            title: '产品名称',
            dataIndex: 'title',
            key: 'title',
            width: '30%',
            render: (text, record) => (
                <Link href={`/admin/products/${record._id}/edit`} style={{ color: '#1890ff', fontWeight: 500 }}>
                    {text}
                </Link>
            ),
        },
        {
            title: 'SKU',
            dataIndex: 'sku',
            key: 'sku',
            width: '15%',
        },
        {
            title: '分类',
            dataIndex: 'categories',
            key: 'categories',
            width: '20%',
            render: (categories: string[]) => (
                <>
                    {categories?.map((cat, idx) => (
                        <Tag key={idx} color="blue">{cat}</Tag>
                    ))}
                </>
            ),
        },
        {
            title: '创建时间',
            dataIndex: '_createdAt',
            key: '_createdAt',
            width: '15%',
            render: (date: string) => new Date(date).toLocaleDateString('zh-CN'),
        },
        {
            title: '操作',
            key: 'action',
            width: '15%',
            render: (_, record) => (
                <Space size="small">
                    <Button
                        type="link"
                        icon={<EditOutlined />}
                        size="small"
                        onClick={() => router.push(`/admin/products/${record._id}/edit`)}
                    >
                        编辑
                    </Button>
                    <Button
                        type="link"
                        icon={<EyeOutlined />}
                        size="small"
                        onClick={() => {
                            const slug = record.slug?.current;
                            if (slug) {
                                window.open(`/products/${slug}`, '_blank');
                            }
                        }}
                        disabled={!record.slug?.current}
                    >
                        查看
                    </Button>
                    <Popconfirm
                        title="确定要删除这个产品吗？"
                        onConfirm={() => handleDelete(record._id)}
                        okText="确定"
                        cancelText="取消"
                    >
                        <Button type="link" danger icon={<DeleteOutlined />} size="small">
                            删除
                        </Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div>
            <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Title level={2} style={{ margin: 0 }}>产品管理</Title>
                <Link href="/admin/products/new">
                    <Button type="primary" icon={<PlusOutlined />} size="large">
                        添加新产品
                    </Button>
                </Link>
            </div>

            <div style={{ marginBottom: 16, display: 'flex', gap: 16 }}>
                <Search
                    placeholder="搜索产品名称、SKU 或 NSN"
                    allowClear
                    enterButton={<SearchOutlined />}
                    size="large"
                    onSearch={setSearchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    style={{ flex: 1 }}
                />
                <Select
                    size="large"
                    style={{ width: 200 }}
                    placeholder="选择分类"
                    value={selectedCategory}
                    onChange={setSelectedCategory}
                >
                    <Select.Option value="all">全部分类</Select.Option>
                    {categories.map(cat => (
                        <Select.Option key={cat} value={cat}>{cat}</Select.Option>
                    ))}
                </Select>
            </div>

            <Table
                columns={columns}
                dataSource={filteredProducts}
                rowKey="_id"
                loading={loading}
                pagination={{
                    total: filteredProducts.length,
                    pageSize: 10,
                    showSizeChanger: true,
                    showTotal: (total) => `共 ${total} 个产品`,
                }}
            />
        </div>
    );
}
