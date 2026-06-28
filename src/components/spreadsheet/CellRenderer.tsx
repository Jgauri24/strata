"use client";

import React from 'react';
import { ColumnDefinition, Lead } from '@/types';

interface Props {
  column: ColumnDefinition;
  lead: Lead;
}

// Status badge colors
const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  new:           { bg: 'var(--accent-blue-subtle)',   text: 'var(--accent-blue)' },
  contacted:     { bg: 'var(--accent-amber-subtle)',  text: 'var(--accent-amber)' },
  replied:       { bg: 'var(--accent-green-subtle)',  text: 'var(--accent-green)' },
  qualified:     { bg: 'var(--accent-purple-subtle)', text: 'var(--accent-purple-light)' },
  disqualified:  { bg: 'var(--accent-red-subtle)',    text: 'var(--accent-red)' },
};

export default function CellRenderer({ column, lead }: Props) {
  const raw = lead[column.id as keyof Lead];
  const value = raw as string | number | undefined;

  // --- Email ---
  if (column.type === 'email' && value) {
    return (
      <a href={`mailto:${value}`} style={{ color: 'var(--accent-blue)', textDecoration: 'none' }}
         onMouseOver={e => (e.currentTarget.style.textDecoration = 'underline')}
         onMouseOut={e => (e.currentTarget.style.textDecoration = 'none')}>
        {String(value)}
      </a>
    );
  }

  // --- Status Badge ---
  if (column.id === 'status' && value) {
    const colors = STATUS_COLORS[String(value)] ?? STATUS_COLORS.new;
    return (
      <span style={{
        padding: '2px 8px',
        borderRadius: 'var(--radius-full)',
        fontSize: '11px',
        fontWeight: 500,
        backgroundColor: colors.bg,
        color: colors.text,
        textTransform: 'capitalize',
      }}>
        {String(value)}
      </span>
    );
  }

  // --- Lead Score ---
  if (column.id === 'leadScore' && value != null) {
    const score = Number(value);
    const color = score >= 75 ? 'var(--accent-green)' : score >= 50 ? 'var(--accent-amber)' : 'var(--accent-red)';
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{
          width: '28px', height: '28px', borderRadius: '50%',
          backgroundColor: 'var(--bg-tertiary)',
          border: `2px solid ${color}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '10px', fontWeight: 700, color,
        }}>
          {score}
        </div>
      </div>
    );
  }

  // --- AI Outreach column ---
  if (column.type === 'ai') {
    if (!value) {
      return (
        <span style={{ color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '12px' }}>
          Not generated
        </span>
      );
    }
    return (
      <span style={{
        display: 'block', overflow: 'hidden', textOverflow: 'ellipsis',
        whiteSpace: 'nowrap', color: 'var(--accent-purple-light)', fontSize: '12px',
      }}>
        {String(value)}
      </span>
    );
  }

  // --- Default text ---
  return (
    <span style={{ color: value ? 'var(--text-primary)' : 'var(--text-muted)' }}>
      {value != null ? String(value) : '—'}
    </span>
  );
}
