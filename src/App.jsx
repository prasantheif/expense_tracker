import React from 'react';
import { useView } from './contexts/ViewContext';
import { format } from 'date-fns';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

// Placeholder components - will be implemented next
import OverviewCard from './components/Dashboard/OverviewCard';
import AmountLeftChart from './components/Dashboard/Charts/AmountLeftChart';
import CashFlowChart from './components/Dashboard/Charts/CashFlowChart';
import AllocationChart from './components/Dashboard/Charts/AllocationChart';
import TrackerTable from './components/Dashboard/Trackers/TrackerTable';

function App() {
  const { next, prev, getDateRange, viewMode, setViewMode } = useView();
  const { label } = getDateRange();

  return (
    <div className="container">
      {/* Header / Navigation */}
      <header className="flex-between" style={{ marginBottom: 'var(--spacing-lg)' }}>
        <div className="flex-center" style={{ gap: 'var(--spacing-md)' }}>
          <button onClick={prev}><ChevronLeft size={32} /></button>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 300, minWidth: '300px', textAlign: 'center' }}>{label}</h1>
          <button onClick={next}><ChevronRight size={32} /></button>

          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value)}
            style={{
              marginLeft: 'var(--spacing-md)',
              padding: '8px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border)',
              fontSize: '1rem'
            }}
          >
            <option value="month">Monthly</option>
            <option value="quarter">Quarterly</option>
            <option value="year">Yearly</option>
          </select>
        </div>
        <div style={{ fontStyle: 'italic', color: 'var(--color-text-secondary)' }}>
          <Star size={16} fill="currentColor" style={{ display: 'inline', marginRight: 4 }} />
          BUDGET DASHBOARD
          <Star size={16} fill="currentColor" style={{ display: 'inline', marginLeft: 4 }} />
        </div>
      </header>

      {/* Top Row: Overview & Charts */}
      <div className="grid-dashboard">
        <OverviewCard />
        <AmountLeftChart />
        <CashFlowChart />
        <AllocationChart />
      </div>

      {/* Bottom Row: Trackers */}
      <div className="grid-trackers">
        {/* Column 1: Cash Flow Summary & Income Summary */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
          <TrackerTable title="CASH FLOW SUMMARY" type="summary" color="var(--color-blue)" />
          <TrackerTable title="INCOME SUMMARY" type="income" color="var(--color-lavender)" />
        </div>

        {/* Column 2: Bill Tracker */}
        <div>
          <TrackerTable title="BILL TRACKER" type="bill" color="var(--color-rose)" />
        </div>

        {/* Column 3: Expense Tracker */}
        <div>
          <TrackerTable title="EXPENSE TRACKER" type="expense" color="var(--color-peach)" />
        </div>

        {/* Column 4: Savings & Debt */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
          <TrackerTable title="SAVINGS TRACKER" type="savings" color="var(--color-lavender)" />
          <TrackerTable title="DEBT TRACKER" type="debt" color="var(--color-blue)" />
        </div>
      </div>
    </div>
  );
}

export default App;
