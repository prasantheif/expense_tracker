import React from 'react';
import { useView } from '../../contexts/ViewContext';
import { useData } from '../../contexts/DataContext';
import { format } from 'date-fns';

const OverviewCard = () => {
    const { getDateRange } = useView();
    const { start, end } = getDateRange();
    const { getTransactionsByDateRange } = useData();

    const transactions = getTransactionsByDateRange(start, end);

    // Calculate totals
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

    const expenses = transactions
        .filter(t => ['bill', 'expense', 'debt', 'savings'].includes(t.type))
        .reduce((sum, t) => sum + t.amount, 0);

    const amountLeft = income - expenses;

    return (
        <div className="card" style={{ backgroundColor: 'var(--color-peach-light)', borderColor: 'var(--color-peach)' }}>
            <h3 style={{ textAlign: 'center', marginBottom: 'var(--spacing-md)', letterSpacing: '1px' }}>OVERVIEW</h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 'var(--spacing-sm)', fontSize: '0.9rem' }}>
                <div style={{ fontWeight: 600 }}>START DATE</div>
                <div style={{ textAlign: 'right' }}>{format(start, 'd MMM yyyy')}</div>

                <div style={{ fontWeight: 600 }}>END DATE</div>
                <div style={{ textAlign: 'right' }}>{format(end, 'd MMM yyyy')}</div>
            </div>

            <div style={{ marginTop: 'var(--spacing-md)', textAlign: 'center', fontSize: '1.2rem', fontWeight: 'bold' }}>
                $ {amountLeft.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
        </div>
    );
};

export default OverviewCard;
