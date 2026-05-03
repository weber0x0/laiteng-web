'use client';

import { useState, useEffect, useCallback } from 'react';
import { Upload, Button, Image, App } from 'antd';
import { UploadOutlined, DeleteOutlined, LoadingOutlined } from '@ant-design/icons';
import { uploadImage } from '@/app/actions/product';

// Sanity image asset 类型
interface ImageAsset {
    _id: string;
    url: string;
}

// Upload options 类型
type UploadOptions = Parameters<NonNullable<Parameters<typeof Upload>[0]['customRequest']>>[0];

interface ImageUploadProps {
    /** 图片 URL（用于显示预览） */
    value?: string;
    /** 图片资产 ID（用于保存到 Sanity） */
    assetId?: string;
    /** 当图片变化时回调，返回 asset ID */
    onChange?: (assetId: string | null) => void;
    /** 当图片上传成功时回调，返回完整 asset 对象 */
    onImageUpload?: (imageAsset: ImageAsset) => void;
}

export default function ImageUpload({
    value,
    assetId: initialAssetId,
    onChange,
    onImageUpload
}: ImageUploadProps) {
    const [loading, setLoading] = useState(false);
    const { message } = App.useApp();

    // 内部状态
    const [imageUrl, setImageUrl] = useState<string | null>(value || null);
    const [currentAssetId, setCurrentAssetId] = useState<string | null>(initialAssetId || null);

    // 同步外部 value 到内部状态（处理异步加载的情况）
    useEffect(() => {
        if (value && value !== imageUrl) {
            setImageUrl(value);
        }
    }, [value, imageUrl]);

    // 同步外部 assetId 到内部状态
    useEffect(() => {
        if (initialAssetId && initialAssetId !== currentAssetId) {
            setCurrentAssetId(initialAssetId);
        }
    }, [initialAssetId, currentAssetId]);

    const customRequest = async (options: UploadOptions) => {
        const { file, onSuccess, onError } = options;

        try {
            setLoading(true);

            // Upload to Sanity via Server Action
            const formData = new FormData();
            formData.append('file', file as Blob);

            const result = await uploadImage(formData);

            if (result.success && result.data) {
                const asset = result.data;

                // 更新内部状态
                setImageUrl(asset.url);
                setCurrentAssetId(asset._id);

                // 通知父组件
                if (onChange) onChange(asset._id);
                if (onImageUpload) onImageUpload(asset);

                onSuccess?.(asset);
                message.success('图片上传成功');
            } else {
                throw new Error(result.error || 'Upload failed');
            }
        } catch (err) {
            console.error('Upload failed:', err);
            onError?.(err as Error);
            message.error('图片上传失败');
        } finally {
            setLoading(false);
        }
    };

    const handleRemove = useCallback(() => {
        setImageUrl(null);
        setCurrentAssetId(null);
        if (onChange) onChange(null);
    }, [onChange]);

    return (
        <div className="image-upload-container">
            {imageUrl ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ position: 'relative', display: 'inline-block', width: 'fit-content' }}>
                        <Image
                            src={imageUrl}
                            alt="Product Image"
                            width={200}
                            style={{ borderRadius: 8, border: '1px solid #d9d9d9' }}
                        />
                        <Button
                            type="primary"
                            danger
                            shape="circle"
                            icon={<DeleteOutlined />}
                            size="small"
                            style={{
                                position: 'absolute',
                                top: -10,
                                right: -10,
                                zIndex: 1,
                            }}
                            onClick={handleRemove}
                        />
                    </div>
                    <div style={{ fontSize: 12, color: '#52c41a' }}>
                        ✓ 图片已上传 {currentAssetId ? `(ID: ${currentAssetId.slice(-8)})` : ''}
                    </div>
                </div>
            ) : (
                <Upload
                    customRequest={customRequest}
                    showUploadList={false}
                    accept="image/*"
                >
                    <Button icon={loading ? <LoadingOutlined /> : <UploadOutlined />} loading={loading}>
                        {loading ? '上传中...' : '上传图片'}
                    </Button>
                </Upload>
            )}
        </div>
    );
}
