import React from 'react';
import SpreadsheetTable from '@/components/spreadsheet/SpreadsheetTable';

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', width: '100%' }}>
      {/* Toolbar */}
      <header style={{ 
        height: 'var(--toolbar-height)', 
        borderBottom: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        backgroundColor: 'var(--bg-primary)'
      }}>
        <h1 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)' }}>
          All Leads
        </h1>
        
        {/* Placeholder for command bar / actions */}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '12px' }}>
          <button style={{ 
            padding: '6px 12px', 
            backgroundColor: 'var(--accent-purple)', 
            color: 'white', 
            borderRadius: 'var(--radius-md)',
            fontWeight: 500,
            fontSize: '13px'
          }}>
            Import Data
          </button>
        </div>
      </header>

      {/* Main Spreadsheet */}
      <SpreadsheetTable />
    </div>
  );
}
