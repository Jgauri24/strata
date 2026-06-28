"use client";

import React, { useState } from 'react';
import { useLeadsStore } from '@/stores/leadsStore';
import { Lead } from '@/types';
import ColumnHeader from './ColumnHeader';
import CellRenderer from './CellRenderer';

export default function SpreadsheetTable() {
  const { leads, columns, selectedLeadIds, toggleSelection, selectAll, clearSelection } = useLeadsStore();
  const [sortKey, setSortKey] = useState<string>('');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  const visibleColumns = columns.filter(c => c.visible);
  const allSelected = leads.length > 0 && selectedLeadIds.size === leads.length;

  function handleSort(key: string) {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  }

  const sortedLeads = [...leads].sort((a, b) => {
    if (!sortKey) return 0;
    const av = String(a[sortKey as keyof Lead] ?? '');
    const bv = String(b[sortKey as keyof Lead] ?? '');
    return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
  });

  return (
    <div style={{
      flex: 1,
      overflow: 'auto',
      backgroundColor: 'var(--bg-secondary)',
    }}>
      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        textAlign: 'left',
        fontSize: '13px',
        tableLayout: 'fixed',
      }}>
        <thead>
          <tr>
            {/* Checkbox column */}
            <th style={{
              width: '44px',
              minWidth: '44px',
              padding: '0 12px',
              height: 'var(--header-height)',
              backgroundColor: 'var(--bg-elevated)',
              borderBottom: '1px solid var(--border-subtle)',
              borderRight: '1px solid var(--border-subtle)',
              position: 'sticky',
              top: 0,
              zIndex: 11,
            }}>
              <input
                type="checkbox"
                checked={allSelected}
                onChange={() => allSelected ? clearSelection() : selectAll()}
                style={{ cursor: 'pointer', accentColor: 'var(--accent-purple)' }}
              />
            </th>

            {/* Row number column */}
            <th style={{
              width: '48px',
              minWidth: '48px',
              padding: '0 8px',
              height: 'var(--header-height)',
              backgroundColor: 'var(--bg-elevated)',
              borderBottom: '1px solid var(--border-subtle)',
              borderRight: '1px solid var(--border-subtle)',
              position: 'sticky',
              top: 0,
              zIndex: 11,
            }} />

            {visibleColumns.map(col => (
              <ColumnHeader
                key={col.id as string}
                column={col}
                onSort={handleSort}
                sortKey={sortKey}
                sortDir={sortDir}
              />
            ))}
          </tr>
        </thead>

        <tbody>
          {sortedLeads.map((lead, rowIndex) => {
            const isSelected = selectedLeadIds.has(lead.id);
            const isHovered = hoveredRow === lead.id;

            return (
              <tr
                key={lead.id}
                onMouseEnter={() => setHoveredRow(lead.id)}
                onMouseLeave={() => setHoveredRow(null)}
                style={{
                  backgroundColor: isSelected
                    ? 'rgba(124, 58, 237, 0.08)'
                    : isHovered
                    ? 'var(--bg-tertiary)'
                    : 'transparent',
                  borderBottom: '1px solid var(--border-muted)',
                  transition: 'background-color 0.1s ease',
                }}
              >
                {/* Checkbox */}
                <td style={{
                  padding: '0 12px',
                  width: '44px',
                  borderRight: '1px solid var(--border-muted)',
                  height: 'var(--cell-height)',
                }}>
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleSelection(lead.id)}
                    style={{ cursor: 'pointer', accentColor: 'var(--accent-purple)' }}
                  />
                </td>

                {/* Row number */}
                <td style={{
                  padding: '0 8px',
                  width: '48px',
                  borderRight: '1px solid var(--border-muted)',
                  height: 'var(--cell-height)',
                  textAlign: 'right',
                  color: 'var(--text-muted)',
                  fontSize: '11px',
                }}>
                  {rowIndex + 1}
                </td>

                {/* Data cells */}
                {visibleColumns.map(col => (
                  <td
                    key={`${lead.id}-${col.id as string}`}
                    style={{
                      padding: '0 12px',
                      borderRight: '1px solid var(--border-muted)',
                      height: 'var(--cell-height)',
                      width: col.width,
                      overflow: 'hidden',
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      height: '100%',
                      overflow: 'hidden',
                    }}>
                      <CellRenderer column={col} lead={lead} />
                    </div>
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>

      {leads.length === 0 && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '200px',
          color: 'var(--text-muted)',
          gap: '8px',
        }}>
          <p style={{ fontSize: '14px' }}>No leads yet</p>
          <p style={{ fontSize: '12px' }}>Import a CSV or add leads manually</p>
        </div>
      )}
    </div>
  );
}
