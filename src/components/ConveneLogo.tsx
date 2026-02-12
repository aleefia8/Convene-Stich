'use client';

import React from 'react';

interface ConveneLogoProps {
    className?: string;
    size?: number;
    showText?: boolean;
    textColor?: string;
}

export default function ConveneLogo({
    className,
    size = 40,
    showText = true,
    textColor = 'var(--color-text-primary)',
}: ConveneLogoProps) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className={className}>
            <svg
                width={size}
                height={size}
                viewBox="0 0 160 160"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ filter: 'drop-shadow(0 2px 8px rgba(245, 196, 81, 0.25))' }}
            >
                {/* Interlocking Unity Knot - Symbolizing "Gather, Build, Thrive" */}
                <g transform="translate(80, 85)">
                    {/* Figure 1 - Top */}
                    <g transform="rotate(0)">
                        <circle cx="0" cy="-45" r="14" fill="var(--color-primary)" />
                        <path
                            d="M-22 -15C-22 -15 -35 -15 -35 10C-35 35 0 35 0 35"
                            stroke="var(--color-primary)"
                            strokeWidth="10"
                            strokeLinecap="round"
                        />
                    </g>
                    {/* Figure 2 - Bottom Right */}
                    <g transform="rotate(120)">
                        <circle cx="0" cy="-45" r="14" fill="var(--color-primary)" />
                        <path
                            d="M-22 -15C-22 -15 -35 -15 -35 10C-35 35 0 35 0 35"
                            stroke="var(--color-primary)"
                            strokeWidth="10"
                            strokeLinecap="round"
                        />
                    </g>
                    {/* Figure 3 - Bottom Left */}
                    <g transform="rotate(240)">
                        <circle cx="0" cy="-45" r="14" fill="var(--color-primary)" />
                        <path
                            d="M-22 -15C-22 -15 -35 -15 -35 10C-35 35 0 35 0 35"
                            stroke="var(--color-primary)"
                            strokeWidth="10"
                            strokeLinecap="round"
                        />
                    </g>

                    {/* Center Core Connection */}
                    <circle cx="0" cy="-5" r="8" fill="var(--color-primary)" opacity="0.3" />
                </g>
            </svg>
            {showText && (
                <span
                    style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: size * 0.7,
                        fontWeight: 'var(--weight-bold)',
                        color: textColor,
                        letterSpacing: 'var(--tracking-tight)',
                        background: 'linear-gradient(135deg, var(--color-text-primary) 0%, var(--color-primary) 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                    }}
                >
                    Convene
                </span>
            )}
        </div>
    );
}
