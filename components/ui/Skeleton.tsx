import { CSSProperties } from 'react';

export default function Skeleton({
    className = "",
    width = "100%",
    height = "24px",
    radius = "var(--md-sys-shape-corner-sm)",
    style = {}
}: {
    className?: string,
    width?: string,
    height?: string,
    radius?: string,
    style?: CSSProperties
}) {
    return (
        <div
            className={`animate-shimmer ${className}`}
            style={{ width, height, borderRadius: radius, ...style }}
        />
    );
}

