'use client';

interface MapEmbedProps {
    address?: string;
    lat?: number;
    lng?: number;
}

export default function MapEmbed({
    address = "Laiteng Medical Headquarters",
    lat = 31.2304,
    lng = 121.4737
}: MapEmbedProps) {
    // Placeholder for map - users can add their own Google Maps or Amap integration
    return (
        <div style={{
            width: '100%',
            height: '100%',
            background: 'linear-gradient(135deg, #f0f4f8 0%, #e2e8f0 100%)',
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px',
            textAlign: 'center',
            border: '2px dashed #cbd5e0'
        }}>
            <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#64748b"
                strokeWidth="2"
                style={{ marginBottom: '16px' }}
            >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
            </svg>
            <h3 style={{
                fontSize: '18px',
                fontWeight: 600,
                color: '#475569',
                marginBottom: '8px'
            }}>
                Map Integration Placeholder
            </h3>
            <p style={{
                fontSize: '14px',
                color: '#64748b',
                maxWidth: '300px',
                lineHeight: '1.5'
            }}>
                {address}
            </p>
            <p style={{
                fontSize: '12px',
                color: '#94a3b8',
                marginTop: '16px',
                fontStyle: 'italic'
            }}>
                Add your Google Maps or Amap API key to enable interactive map
            </p>
        </div>
    );
}
