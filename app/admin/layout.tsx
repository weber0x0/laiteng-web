'use client';

import { useState } from 'react';
import { Layout, Menu, Avatar, Dropdown, Typography, Button } from 'antd';
import {
    DashboardOutlined,
    ShoppingOutlined,
    AppstoreOutlined,
    SettingOutlined,
    UserOutlined,
    LogoutOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    PlusOutlined,
    HomeOutlined,
    FileTextOutlined,
    ReadOutlined,
    GlobalOutlined,
} from '@ant-design/icons';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AntdProvider from '@/components/providers/AntdProvider';
import ErrorBoundary from '@/components/ErrorBoundary';
import { logout } from '@/app/actions/auth';
import './admin.css';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [collapsed, setCollapsed] = useState(false);
    const pathname = usePathname();

    const menuItems = [
        {
            key: '/admin',
            icon: <DashboardOutlined />,
            label: <Link href="/admin">仪表盘</Link>,
        },
        {
            key: 'products',
            icon: <ShoppingOutlined />,
            label: '产品管理',
            children: [
                {
                    key: '/admin/products',
                    label: <Link href="/admin/products">所有产品</Link>,
                },
                {
                    key: '/admin/products/new',
                    label: <Link href="/admin/products/new">添加产品</Link>,
                },
            ],
        },
        {
            key: '/admin/categories',
            icon: <AppstoreOutlined />,
            label: <Link href="/admin/categories">分类管理</Link>,
        },
        {
            key: '/admin/pages',
            icon: <FileTextOutlined />,
            label: <Link href="/admin/pages">页面管理</Link>,
        },
        {
            key: '/admin/blog',
            icon: <ReadOutlined />,
            label: <Link href="/admin/blog">博客管理</Link>,
        },
        {
            key: '/admin/seo-audit',
            icon: <GlobalOutlined />,
            label: <Link href="/admin/seo-audit">SEO 审计</Link>,
        },
        {
            key: '/admin/settings',
            icon: <SettingOutlined />,
            label: <Link href="/admin/settings">系统设置</Link>,
        },
        // Sanity Studio 已禁用 - 所有功能已集成到 Custom Admin
        // {
        //     key: '/studio',
        //     icon: <AppstoreOutlined />,
        //     label: <a href="/studio" target="_blank">内容管理 (CMS)</a>,
        // },
    ];

    const userMenuItems = [
        {
            key: 'logout',
            icon: <LogoutOutlined />,
            label: '退出登录',
            danger: true,
            onClick: async () => {
                await logout();
            },
        },
    ];

    // 获取当前选中的菜单项
    const getSelectedKeys = () => {
        if (pathname === '/admin') return ['/admin'];
        if (pathname.startsWith('/admin/products')) {
            if (pathname === '/admin/products/new') return ['/admin/products/new'];
            return ['/admin/products'];
        }
        if (pathname.startsWith('/admin/categories')) return ['/admin/categories'];
        if (pathname.startsWith('/admin/settings')) return ['/admin/settings'];
        return [];
    };

    // 获取展开的菜单项
    const getOpenKeys = () => {
        if (pathname.startsWith('/admin/products')) return ['products'];
        return [];
    };

    return (
        <AntdProvider>
            <ErrorBoundary>
                <Layout style={{ minHeight: '100vh' }}>
                    <Sider
                        trigger={null}
                        collapsible
                        collapsed={collapsed}
                        style={{
                            overflow: 'auto',
                            height: '100vh',
                            position: 'fixed',
                            left: 0,
                            top: 0,
                            bottom: 0,
                        }}
                    >
                        <div className="admin-logo">
                            <Link href="/admin">
                                {collapsed ? '涞腾' : '涞腾医疗后台'}
                            </Link>
                        </div>
                        <Menu
                            theme="dark"
                            mode="inline"
                            selectedKeys={getSelectedKeys()}
                            defaultOpenKeys={getOpenKeys()}
                            items={menuItems}
                        />
                        <div className="admin-sidebar-footer">
                            <Link href="/">
                                <Button
                                    type="link"
                                    icon={<HomeOutlined />}
                                    block
                                    style={{ color: 'rgba(255, 255, 255, 0.65)' }}
                                >
                                    {!collapsed && '返回前台'}
                                </Button>
                            </Link>
                        </div>
                    </Sider>

                    <Layout style={{ marginLeft: collapsed ? 80 : 200, transition: 'all 0.2s' }}>
                        <Header
                            style={{
                                padding: '0 24px',
                                background: '#fff',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                borderBottom: '1px solid #f0f0f0',
                            }}
                        >
                            <Button
                                type="text"
                                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                                onClick={() => setCollapsed(!collapsed)}
                                style={{
                                    fontSize: '16px',
                                    width: 64,
                                    height: 64,
                                }}
                            />

                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                <Link href="/admin/products/new">
                                    <Button type="primary" icon={<PlusOutlined />}>
                                        添加产品
                                    </Button>
                                </Link>

                                <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
                                    <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Avatar icon={<UserOutlined />} />
                                        <span>管理员</span>
                                    </div>
                                </Dropdown>
                            </div>
                        </Header>

                        <Content
                            style={{
                                margin: '24px 16px',
                                padding: 24,
                                minHeight: 280,
                                background: '#fff',
                                borderRadius: '8px',
                            }}
                        >
                            {children}
                        </Content>
                    </Layout>
                </Layout>
            </ErrorBoundary>
        </AntdProvider>
    );
}
