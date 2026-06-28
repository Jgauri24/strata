"use client";

import React from 'react';
import { ColumnDefinition } from '@/types';

interface Props {
  column: ColumnDefinition;
  onSort?: (id: string) => void;
  sortKey?: string;
  sortDir?: 'asc' | 'desc';
}

export default function ColumnHeader({ column, onSort, sortKey, sortDir }: Props) {
  const isActive = sortKey === column.id;

  return (
    <th
      onClick={() => onSort?.(column.id as string)}
      style={{
        padding: '0 12px',
        height: 'var(--header-height)',
        borderBottom: '1px solid var(--border-subtle)',
        borderRight: '1px solid var(--border-subtle)',
        width: column.width,
        minWidth: column.width,
        backgroundColor: 'var(--bg-elevated)',
        cursor: 'pointer',
        userSelect: 'none',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <span style={{
          fontSize: '11px',
          fontWeight: 600,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          color: isActive ? 'var(--accent-purple-light)' : 'var(--text-muted)',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}>
          {column.header}
        </span>
        {isActive && (
          <span style={{ color: 'var(--accent-purple-light)', fontSize: '10px' }}>
            {sortDir === 'asc' ? '↑' : '↓'}
          </span>
        )}
      </div>
    </th>
  );
}
