'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ZoomIn } from 'lucide-react';
import SafeImage from '@/components/ui/SafeImage';
import ImageLightbox from '@/components/ui/ImageLightbox';
import { getImageUrl } from '@/lib/utils/imageHelper';
import styles from './ProductGallery.module.css';

interface ImageAsset {
    asset?: {
        _ref?: string;
        _type?: string;
        _id?: string;
        url?: string;
    };
    alt?: string;
    hotspot?: any;
    crop?: any;
}

interface ProductGalleryProps {
    mainImage?: ImageAsset;
    images?: ImageAsset[];
    title: string;
}

export default function ProductGallery({ mainImage, images = [], title }: ProductGalleryProps) {
    // Combine mainImage and additional images into one list
    const allImages = [mainImage, ...(images || [])].filter(Boolean) as ImageAsset[];

    const [selectedIndex, setSelectedIndex] = useState(0);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    // Generate image URLs for lightbox
    const imageUrls = allImages
        .map(img => getImageUrl(img, { width: 1200 }))
        .filter(Boolean) as string[];

    // If no images at all, show placeholder using SafeImage
    if (allImages.length === 0) {
        return (
            <div className={styles.mainImageWrapper}>
                <SafeImage
                    src={null}
                    alt={title}
                    fallbackText={title}
                    priority
                    style={{ objectFit: 'contain' }}
                />
            </div>
        );
    }

    const currentImage = allImages[selectedIndex];

    // Generate image URL using unified imageHelper
    const currentImageUrl = getImageUrl(currentImage, { width: 1200 });

    const handleImageClick = () => {
        if (imageUrls.length > 0) {
            setIsLightboxOpen(true);
        }
    };

    return (
        <>
            <div className={styles.container}>
                <div className={styles.mainImageWrapper} onClick={handleImageClick}>
                    <SafeImage
                        src={currentImageUrl}
                        alt={currentImage?.alt || title}
                        fallbackText={title}
                        priority
                        sizes="(max-width: 768px) 100vw, 50vw"
                        style={{ objectFit: 'contain', cursor: 'zoom-in' }}
                    />
                    {imageUrls.length > 0 && (
                        <div className={styles.zoomIndicator}>
                            <ZoomIn size={20} />
                            <span>Click to zoom</span>
                        </div>
                    )}
                </div>

                {allImages.length > 1 && (
                    <div className={styles.thumbnails}>
                        {allImages.map((img, idx) => {
                            const thumbUrl = getImageUrl(img, { width: 200, height: 200 });

                            return (
                                <div
                                    key={idx}
                                    className={`${styles.thumbnail} ${idx === selectedIndex ? styles.active : ''}`}
                                    onClick={() => setSelectedIndex(idx)}
                                >
                                    {thumbUrl ? (
                                        <Image
                                            src={thumbUrl}
                                            alt={img?.alt || `${title} - thumbnail ${idx + 1}`}
                                            width={80}
                                            height={80}
                                            style={{ objectFit: 'cover' }}
                                        />
                                    ) : (
                                        <div style={{
                                            width: 80,
                                            height: 80,
                                            background: '#eef2f6',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '10px',
                                            color: '#666'
                                        }}>
                                            {idx + 1}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Lightbox */}
            {imageUrls.length > 0 && (
                <ImageLightbox
                    images={imageUrls}
                    initialIndex={selectedIndex}
                    isOpen={isLightboxOpen}
                    onClose={() => setIsLightboxOpen(false)}
                    alt={title}
                />
            )}
        </>
    );
}

