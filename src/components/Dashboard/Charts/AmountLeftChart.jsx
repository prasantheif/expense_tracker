import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { useData } from '../../../contexts/DataContext';
import { useView } from '../../../contexts/ViewContext';

const AmountLeftChart = () => {
    const { getTransactionsByDateRange } = useData();
    const { getDateRange } = useView();
    const { start, end } = getDateRange();

    const transactions = getTransactionsByDateRange(start, end);

    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

    const spent = transactions
        .filter(t => ['bill', 'expense', 'debt', 'savings'].includes(t.type))
        .reduce((sum, t) => sum + t.amount, 0);

    const left = Math.max(0, income - spent);

    // If no data, show empty state or just 0
    const chartData = (income === 0 && spent === 0) ? [0, 1] : [spent, left];

    const data = {
        labels: ['Spent', 'Left'],
        datasets: [
            {
                data: chartData,
                backgroundColor: ['#E6E6FA', '#FFFFFF'], // Lavender and White
                borderColor: ['#E6E6FA', '#E6E6FA'],
                borderWidth: 1,
                cutout: '70%',
            },
        ],
    };

    const options = {
        plugins: {
            legend: { display: false },
            tooltip: { enabled: false },
        },
        maintainAspectRatio: false,
    };

    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <h4 style={{ marginBottom: 'var(--spacing-md)', letterSpacing: '1px', fontSize: '0.8rem' }}>AMOUNT LEFT TO SPEND</h4>
            <div style={{ position: 'relative', width: '150px', height: '150px' }}>
                <Doughnut data={data} options={options} />
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    color: 'var(--color-text-primary)',
                    fontWeight: 'bold',
                    fontSize: '1.2rem'
                }}>
                    $ {left.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
            </div>
        </div>
    );
};

export default AmountLeftChart;
