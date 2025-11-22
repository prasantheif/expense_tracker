import React from 'react';
import { Bar } from 'react-chartjs-2';
import { useData } from '../../../contexts/DataContext';
import { useView } from '../../../contexts/ViewContext';

const CashFlowChart = () => {
    const { getTransactionsByDateRange } = useData();
    const { getDateRange } = useView();
    const { start, end } = getDateRange();

    const transactions = getTransactionsByDateRange(start, end);

    const calculateTotal = (type, field) => {
        return transactions
            .filter(t => t.type === type)
            .reduce((sum, t) => sum + (t[field] || 0), 0);
    };

    const categories = ['bill', 'expense', 'savings', 'debt'];
    const labels = ['Bills', 'Expenses', 'Savings', 'Debt'];

    const budgetData = categories.map(cat => calculateTotal(cat, 'budget'));
    const actualData = categories.map(cat => calculateTotal(cat, 'amount'));

    const data = {
        labels: labels,
        datasets: [
            {
                label: 'Budget',
                data: budgetData,
                backgroundColor: '#E6E6FA', // Lavender
                barThickness: 10,
            },
            {
                label: 'Actual',
                data: actualData,
                backgroundColor: '#ADD8E6', // Light Blue
                barThickness: 10,
            },
        ],
    };

    const options = {
        indexAxis: 'y',
        plugins: {
            legend: { position: 'top', align: 'end', labels: { boxWidth: 10, usePointStyle: true } },
        },
        scales: {
            x: { grid: { display: false } },
            y: { grid: { display: false } },
        },
        maintainAspectRatio: false,
    };

    return (
        <div className="card">
            <h4 style={{ textAlign: 'center', marginBottom: 'var(--spacing-sm)', letterSpacing: '1px', fontSize: '0.8rem' }}>CASH FLOW SUMMARY</h4>
            <div style={{ height: '200px' }}>
                <Bar data={data} options={options} />
            </div>
        </div>
    );
};

export default CashFlowChart;
