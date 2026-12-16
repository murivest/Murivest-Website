'use client';

import React from 'react';

interface AgentAvatarProps {
  name: string;
  size?: number;
  className?: string;
}

function initials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

export default function AgentAvatar({
  name,
  size = 36,
  className = '',
}: AgentAvatarProps) {
  return (
    <div
      className={`flex-shrink-0 rounded-full border flex items-center justify-center overflow-hidden font-serif font-medium text-[#2C2C2C] ${className}`}
      style={{
        width: size,
        height: size,
        background: '#F5F4F0',
        border: '1px solid #E8E6E1',
        fontSize: Math.round(size * 0.35),
        lineHeight: '1',
      }}
      aria-label={name}
    >
      <span>{initials(name)}</span>
    </div>
  );
}
