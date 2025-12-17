'use client';

import { useState } from 'react';
import { Upload, Button, message, Image, Space } from 'antd';
import { UploadOutlined, DeleteOutlined, LoadingOutlined, PictureOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';

interface ImageUploaderProps {
    value?: string;
    onChange?: (url: string | undefined) => void;
    placeholder?: string;
}

export default function ImageUploader({ value, onChange, placeholder = '上传封面图片' }: ImageUploaderProps) {
    const [uploading, setUploading] = useState(false);

    const handleUpload: UploadProps['customRequest'] = async (options) => {
        const { file, onSuccess, onError } = options;

        try {
            setUploading(true);

            const formData = new FormData();
            formData.append('file', file as File);

            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error('上传失败');
            }

            const data = await response.json();

            if (data.url) {
                onChange?.(data.url);
                message.success('图片上传成功');
                onSuccess?.(data);
            } else {
                throw new Error('未获取到图片地址');
            }
        } catch (error: any) {
            console.error('Upload error:', error);
            message.error('图片上传失败');
            onError?.(error);
        } finally {
            setUploading(false);
        }
    };

    const handleRemove = () => {
        onChange?.(undefined);
    };

    return (
        <div className="image-uploader">
            {value ? (
                <div style={{ position: 'relative' }}>
                    <Image
                        src={value}
                        alt="封面图片"
                        style={{
                            width: '100%',
                            maxWidth: 400,
                            borderRadius: 8,
                            objectFit: 'cover'
                        }}
                        preview={true}
                    />
                    <Space style={{ marginTop: 8 }}>
                        <Upload
                            accept="image/*"
                            showUploadList={false}
                            customRequest={handleUpload}
                        >
                            <Button
                                size="small"
                                icon={uploading ? <LoadingOutlined /> : <UploadOutlined />}
                                disabled={uploading}
                            >
                                更换图片
                            </Button>
                        </Upload>
                        <Button
                            size="small"
                            danger
                            icon={<DeleteOutlined />}
                            onClick={handleRemove}
                        >
                            删除
                        </Button>
                    </Space>
                </div>
            ) : (
                <Upload
                    accept="image/*"
                    showUploadList={false}
                    customRequest={handleUpload}
                >
                    <div
                        style={{
                            width: '100%',
                            maxWidth: 400,
                            height: 200,
                            border: '2px dashed #d9d9d9',
                            borderRadius: 8,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            background: '#fafafa',
                            transition: 'border-color 0.3s',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.borderColor = '#1890ff'}
                        onMouseLeave={(e) => e.currentTarget.style.borderColor = '#d9d9d9'}
                    >
                        {uploading ? (
                            <LoadingOutlined style={{ fontSize: 32, color: '#1890ff' }} />
                        ) : (
                            <>
                                <PictureOutlined style={{ fontSize: 48, color: '#bfbfbf', marginBottom: 12 }} />
                                <p style={{ color: '#666', margin: 0 }}>{placeholder}</p>
                                <p style={{ color: '#999', fontSize: 12, margin: '4px 0 0' }}>
                                    支持 JPG, PNG, GIF (最大 5MB)
                                </p>
                            </>
                        )}
                    </div>
                </Upload>
            )}
        </div>
    );
}
