import React from 'react';
import Link from 'next/link';
import styles from './Button.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'outlineDark' | 'outlineLight' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    href?: string;
    target?: string;
    loading?: boolean;
}

export default function Button({
    variant = 'primary',
    size = 'md',
    href,
    target,
    className = '',
    children,
    loading = false,
    disabled,
    ...props
}: ButtonProps) {
    const classes = [
        styles.btn,
        styles[variant],
        styles[size],
        className
    ].filter(Boolean).join(' ');

    if (href) {
        return (
            <Link
                href={href}
                target={target}
                className={classes}
                style={{
                    ...(props.style || {}),
                    pointerEvents: disabled || loading ? 'none' : 'auto'
                }}
                {...(props as any)}
            >
                {loading ? 'Loading...' : children}
            </Link>
        );
    }

    return (
        <button
            className={classes}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? 'Loading...' : children}
        </button>
    );
}
