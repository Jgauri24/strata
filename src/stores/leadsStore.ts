import { create } from 'zustand';
import { Lead, ColumnDefinition } from '../types';
import { sampleLeads } from '../lib/sample-data';

const defaultColumns: ColumnDefinition[] = [
  { id: 'firstName', header: 'First Name', type: 'text', width: 120, visible: true, pinned: 'left' },
  { id: 'lastName', header: 'Last Name', type: 'text', width: 120, visible: true },
  { id: 'company', header: 'Company', type: 'text', width: 150, visible: true },
  { id: 'jobTitle', header: 'Job Title', type: 'text', width: 180, visible: true },
  { id: 'email', header: 'Email', type: 'email', width: 200, visible: true },
  { id: 'aiOutreach', header: 'AI Message', type: 'ai', width: 300, visible: true },
  { id: 'leadScore', header: 'Score', type: 'number', width: 80, visible: true },
];

interface LeadsState {
  leads: Lead[];
  columns: ColumnDefinition[];
  selectedLeadIds: Set<string>;
  
  // Actions
  addLead: (lead: Lead) => void;
  updateLead: (id: string, updates: Partial<Lead>) => void;
  deleteLeads: (ids: string[]) => void;
  
  toggleSelection: (id: string) => void;
  selectAll: () => void;
  clearSelection: () => void;
  
  updateColumn: (id: string, updates: Partial<ColumnDefinition>) => void;
}

export const useLeadsStore = create<LeadsState>((set) => ({
  leads: sampleLeads,
  columns: defaultColumns,
  selectedLeadIds: new Set(),
  
  addLead: (lead) => set((state) => ({ leads: [lead, ...state.leads] })),
  
  updateLead: (id, updates) => set((state) => ({
    leads: state.leads.map(lead => lead.id === id ? { ...lead, ...updates, updatedAt: new Date().toISOString() } : lead)
  })),
  
  deleteLeads: (ids) => set((state) => ({
    leads: state.leads.filter(lead => !ids.includes(lead.id)),
    selectedLeadIds: new Set(Array.from(state.selectedLeadIds).filter(id => !ids.includes(id)))
  })),
  
  toggleSelection: (id) => set((state) => {
    const next = new Set(state.selectedLeadIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return { selectedLeadIds: next };
  }),
  
  selectAll: () => set((state) => ({ selectedLeadIds: new Set(state.leads.map(l => l.id)) })),
  clearSelection: () => set({ selectedLeadIds: new Set() }),
  
  updateColumn: (id, updates) => set((state) => ({
    columns: state.columns.map(col => col.id === id ? { ...col, ...updates } : col)
  }))
}));
