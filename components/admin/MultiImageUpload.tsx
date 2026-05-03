'use client';

import { useState, useEffect } from 'react';
import { Upload, Image, App } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { uploadImage } from '@/app/actions/product';
import type { UploadFile, UploadProps } from 'antd/es/upload/interface';

// Upload options 类型
type UploadOptions = Parameters<NonNullable<Parameters<typeof Upload>[0]['customRequest']>>[0];

interface MultiImageUploadProps {
    /** Array of image asset IDs (controlled) */
    value?: string[];
    /** Callback when images change */
    onChange?: (assetIds: string[]) => void;
    /** Initial images for preview (only used on mount/reset) */
    initialImages?: Array<{ id: string; url: string }>;
    /** Maximum number of images */
    maxCount?: number;
}

export default function MultiImageUpload({
    value,
    onChange,
    initialImages = [],
    maxCount = 5
}: MultiImageUploadProps) {
    const { message } = App.useApp();
    const [fileList, setFileList] = useState<UploadFile[]>([]);
    const [previewImage, setPreviewImage] = useState('');
    const [previewOpen, setPreviewOpen] = useState(false);

    // Initialize fileList from initialImages if provided and fileList is empty
    useEffect(() => {
        if (initialImages.length > 0 && fileList.length === 0) {
            setFileList(initialImages.map((img, index) => ({
                uid: img.id, // Use asset ID as uid for existing images
                name: `image-${index}`,
                status: 'done',
                url: img.url,
            })));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [initialImages]);

    const customRequest = async (options: UploadOptions) => {
        const { file, onSuccess, onError } = options;

        const formData = new FormData();
        formData.append('file', file as Blob);

        try {
            const result = await uploadImage(formData);
            if (result.success && result.data) {
                const asset = result.data;
                // Pass asset as response
                onSuccess?.(asset, file as File);
                message.success('上传成功');
            } else {
                throw new Error(result.error || 'Upload failed');
            }
        } catch (err) {
            console.error('Upload error:', err);
            onError?.(err as Error);
            message.error('上传失败');
        }
    };

    const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
        setFileList(newFileList);

        // Calculate current IDs
        if (onChange) {
            const ids = newFileList
                .filter(f => f.status === 'done')
                .map(f => {
                    // If it has response, it's a new upload
                    if (f.response) return f.response._id;
                    // If it's existing, uid is the ID
                    return f.uid;
                })
                .filter(Boolean); // Filter out any undefined

            onChange(ids);
        }
    };

    const handlePreview = async (file: UploadFile) => {
        setPreviewImage(file.url || (file.preview as string) || '');
        setPreviewOpen(true);
    };

    const uploadButton = (
        <div>
            <PlusOutlined />
            <div style={{ marginTop: 8 }}>上传</div>
        </div>
    );

    return (
        <>
            <Upload
                customRequest={customRequest}
                listType="picture-card"
                fileList={fileList}
                onPreview={handlePreview}
                onChange={handleChange}
                maxCount={maxCount}
                accept="image/*"
            >
                {fileList.length >= maxCount ? null : uploadButton}
            </Upload>
            {previewImage && (
                <Image
                    rootClassName="hidden-image-preview"
                    alt="Preview"
                    style={{ display: 'none' }}
                    preview={{
                        open: previewOpen,
                        onOpenChange: (open) => setPreviewOpen(open),
                        afterOpenChange: (open) => !open && setPreviewImage(''),
                    }}
                    src={previewImage}
                />
            )}
        </>
    );
}
