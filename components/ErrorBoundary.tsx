'use client';

import React, { Component, ReactNode } from 'react';
import { Result, Button } from 'antd';
import { FrownOutlined, ReloadOutlined, HomeOutlined } from '@ant-design/icons';

interface Props {
    children: ReactNode;
    fallback?: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

/**
 * 错误边界组件
 * 捕获子组件树中的 JavaScript 错误，记录错误，并展示降级 UI
 */
export default class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
        };
    }

    static getDerivedStateFromError(error: Error): State {
        // 更新 state，下次渲染将显示降级 UI
        return {
            hasError: true,
            error,
        };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        // 可以将错误日志上报给服务器
        console.error('ErrorBoundary caught an error:', error, errorInfo);

        // TODO: 可以在这里添加错误上报逻辑
        // 例如：sendErrorToServer(error, errorInfo);
    }

    handleReset = () => {
        this.setState({
            hasError: false,
            error: null,
        });
    };

    render() {
        if (this.state.hasError) {
            // 如果提供了自定义 fallback，使用它
            if (this.props.fallback) {
                return this.props.fallback;
            }

            // 默认错误 UI
            return (
                <div style={{
                    minHeight: '100vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '20px',
                }}>
                    <Result
                        status="error"
                        icon={<FrownOutlined />}
                        title="抱歉，页面出现了错误"
                        subTitle={
                            process.env.NODE_ENV === 'development' && this.state.error
                                ? this.state.error.message
                                : '请稍后重试或联系技术支持'
                        }
                        extra={[
                            <Button
                                key="reload"
                                type="primary"
                                icon={<ReloadOutlined />}
                                onClick={() => window.location.reload()}
                            >
                                刷新页面
                            </Button>,
                            <Button
                                key="home"
                                icon={<HomeOutlined />}
                                onClick={() => window.location.href = '/admin'}
                            >
                                返回首页
                            </Button>,
                        ]}
                    />
                </div>
            );
        }

        return this.props.children;
    }
}
