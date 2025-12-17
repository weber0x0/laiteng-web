'use client';

import { useEffect } from 'react';
import { Button } from 'antd';

export default function WebsiteError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // 记录错误到错误报告服务
        console.error('Website error:', error);
    }, [error]);

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '400px',
            padding: '20px',
            textAlign: 'center'
        }}>
            <h2 style={{ color: '#ff4d4f', marginBottom: '16px' }}>出错了</h2>
            <p style={{ marginBottom: '20px', color: '#666' }}>
                {error.message || '加载页面时发生错误'}
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
                <Button
                    type="primary"
                    onClick={() => reset()}
                >
                    重试
                </Button>
                <Button
                    onClick={() => window.location.href = '/'}
                >
                    返回首页
                </Button>
            </div>
        </div>
    );
}