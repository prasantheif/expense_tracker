import React from 'react';
import { Pie } from 'react-chartjs-2';
import { useData } from '../../../contexts/DataContext';
import { useView } from '../../../contexts/ViewContext';

const AllocationChart = () => {
    const { getTransactionsByDateRange } = useData();
    const { getDateRange } = useView();
    const { start, end } = getDateRange();

    const transactions = getTransactionsByDateRange(start, end);

    const calculateTotal = (type) => {
        return transactions
            .filter(t => t.type === type)
            .reduce((sum, t) => sum + t.amount, 0);
    };

    const categories = ['bill', 'expense', 'savings', 'debt'];
    const dataValues = categories.map(cat => calculateTotal(cat));

    // Check if all values are 0 to show empty state or not
    const total = dataValues.reduce((a, b) => a + b, 0);
    const displayData = total === 0 ? [1, 0, 0, 0] : dataValues; // Hack to show something if empty, or just handle empty gracefully
    const displayColors = total === 0 ? ['#F0F0F0'] : [
        '#FFDAB9', // Peach (Bills) - mapped to order
        '#E6E6FA', // Lavender (Expenses)
        '#ADD8E6', // Blue (Savings)
        '#FFB6C1', // Rose (Debt)
    ];

    const data = {
        labels: ['Bills', 'Expenses', 'Savings', 'Debt'],
        datasets: [
            {
                data: displayData,
                backgroundColor: displayColors,
                borderWidth: 0,
            },
        ],
    };

    const options = {
        plugins: {
            legend: { position: 'left', labels: { boxWidth: 10, usePointStyle: true } },
        },
        maintainAspectRatio: false,
    };

    return (
        <div className="card">
            <h4 style={{ textAlign: 'center', marginBottom: 'var(--spacing-sm)', letterSpacing: '1px', fontSize: '0.8rem' }}>ALLOCATION SUMMARY</h4>
            <div style={{ height: '200px' }}>
                <Pie data={data} options={options} />
            </div>
        </div>
    );
};

export default AllocationChart;
