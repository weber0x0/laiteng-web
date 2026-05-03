'use client';

import { MapPin, ExternalLink, Navigation } from 'lucide-react';

interface MapEmbedProps {
    address?: string;
    lat?: number;
    lng?: number;
}

export default function MapEmbed({
    address = "Laiteng Medical Headquarters, Shanghai, China",
    lat = 31.2304,
    lng = 121.4737
}: MapEmbedProps) {
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    const amapUrl = `https://uri.amap.com/marker?position=${lng},${lat}&name=${encodeURIComponent(address)}`;

    return (
        <div style={{
            width: '100%',
            height: '100%',
            background: 'linear-gradient(135deg, #002D62 0%, #001a3d 100%)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '32px',
            padding: '24px 40px',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Pattern */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'radial-gradient(circle at 0% 50%, rgba(255,255,255,0.05) 0%, transparent 50%)',
                pointerEvents: 'none'
            }} />

            {/* Icon */}
            <div style={{
                width: '56px',
                height: '56px',
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                border: '2px solid rgba(255,255,255,0.15)'
            }}>
                <MapPin size={24} color="#DC2626" />
            </div>

            {/* Address */}
            <div style={{ flex: 1, minWidth: 0 }}>
                <h3 style={{
                    fontSize: '16px',
                    fontWeight: 700,
                    color: '#ffffff',
                    marginBottom: '4px'
                }}>
                    Laiteng Medical Headquarters
                </h3>
                <p style={{
                    fontSize: '13px',
                    color: 'rgba(255,255,255,0.7)',
                    lineHeight: '1.4',
                    margin: 0
                }}>
                    Shanghai, China
                </p>
            </div>

            {/* Action Buttons */}
            <div style={{
                display: 'flex',
                gap: '10px',
                flexShrink: 0
            }}>
                <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '10px 16px',
                        background: '#DC2626',
                        color: 'white',
                        borderRadius: '6px',
                        textDecoration: 'none',
                        fontSize: '13px',
                        fontWeight: 600,
                        transition: 'all 0.2s',
                        whiteSpace: 'nowrap'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#b91c1c'}
                    onMouseLeave={(e) => e.currentTarget.style.background = '#DC2626'}
                >
                    <Navigation size={14} />
                    Google Maps
                </a>
                <a
                    href={amapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '10px 16px',
                        background: 'rgba(255,255,255,0.1)',
                        color: 'white',
                        borderRadius: '6px',
                        textDecoration: 'none',
                        fontSize: '13px',
                        fontWeight: 600,
                        border: '1px solid rgba(255,255,255,0.2)',
                        transition: 'all 0.2s',
                        whiteSpace: 'nowrap'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                >
                    <ExternalLink size={14} />
                    高德地图
                </a>
            </div>
        </div>
    );
}


