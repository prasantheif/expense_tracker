import React, { useState } from 'react';
import { useData } from '../../../contexts/DataContext';
import { useView } from '../../../contexts/ViewContext';
import TransactionModal from '../../TransactionModal';

const TrackerTable = ({ title, type, color }) => {
    const { data, addTransaction, updateTransaction, deleteTransaction, getTransactionsByDateRange } = useData();
    const { getDateRange } = useView();
    const { start, end } = getDateRange();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState(null);

    const isSummary = type === 'summary';
    const showBudget = !['income', 'savings', 'debt', 'summary'].includes(type);

    // Logic for Summary Table vs Regular Tracker
    let transactions = [];
    let summaryRows = [];

    if (isSummary) {
        // Calculate aggregates for Cash Flow Summary
        const currentTransactions = getTransactionsByDateRange(start, end);
        const calculateTotal = (tType, field) => currentTransactions
            .filter(t => t.type === tType)
            .reduce((sum, t) => sum + (t[field] || 0), 0);

        // Order: Income, Bills, Expenses, Savings, Debt
        // Note: Income usually doesn't have a 'budget' in this app context based on user request, but we can show 0 or hide it.
        // The reference image shows "Rollover, Income, Bills, Expenses, Savings, Debt"
        // We'll implement: Income, Bills, Expenses, Savings, Debt

        summaryRows = [
            { category: 'Income', budget: 0, actual: calculateTotal('income', 'amount'), type: 'income' }, // Budget 0 for income
            { category: 'Bills', budget: calculateTotal('bill', 'budget'), actual: calculateTotal('bill', 'amount'), type: 'bill' },
            { category: 'Expenses', budget: calculateTotal('expense', 'budget'), actual: calculateTotal('expense', 'amount'), type: 'expense' },
            { category: 'Savings', budget: 0, actual: calculateTotal('savings', 'amount'), type: 'savings' }, // Budget 0 for savings
            { category: 'Debt', budget: 0, actual: calculateTotal('debt', 'amount'), type: 'debt' },
        ];

        // Calculate Left
        const totalBudget = summaryRows.reduce((sum, r) => sum + (r.type === 'income' ? 0 : r.budget), 0); // Income doesn't count towards budget spending limit usually? Or maybe it does?
        // Actually, "Left" usually means Income - (Bills + Expenses + Savings + Debt)
        // The reference image has a "LEFT" row.
        const totalIncome = calculateTotal('income', 'amount');
        const totalSpent = calculateTotal('bill', 'amount') + calculateTotal('expense', 'amount') + calculateTotal('savings', 'amount') + calculateTotal('debt', 'amount');
        const leftAmount = totalIncome - totalSpent;

        summaryRows.push({ category: 'LEFT', budget: 0, actual: leftAmount, isTotal: true });

    } else {
        transactions = getTransactionsByDateRange(start, end).filter(t => t.type === type);
    }

    const handleSave = (transactionData) => {
        if (editingTransaction) {
            updateTransaction(editingTransaction.id, transactionData);
        } else {
            addTransaction(transactionData);
        }
        setEditingTransaction(null);
    };

    const handleEdit = (transaction) => {
        setEditingTransaction(transaction);
        setIsModalOpen(true);
    };

    const handleAddNew = () => {
        setEditingTransaction(null);
        setIsModalOpen(true);
    };

    return (
        <>
            <div className="card" style={{
                borderColor: color,
                padding: 0,
                overflow: 'hidden',
                height: '100%',
                display: 'flex',
                flexDirection: 'column'
            }}>
                <div style={{
                    backgroundColor: color,
                    padding: 'var(--spacing-sm)',
                    textAlign: 'center',
                    fontWeight: 'bold',
                    letterSpacing: '1px',
                    fontSize: '0.9rem'
                }}>
                    {title}
                </div>

                <div style={{ padding: 'var(--spacing-sm)', flex: 1 }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                        <thead>
                            <tr style={{ borderBottom: `1px solid ${color}` }}>
                                <th style={{ textAlign: 'left', padding: '4px' }}>CATEGORY</th>
                                {(showBudget || isSummary) && <th style={{ textAlign: 'right', padding: '4px' }}>BUDGET</th>}
                                <th style={{ textAlign: 'right', padding: '4px' }}>{(showBudget || isSummary) ? 'ACTUAL' : 'AMOUNT'}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isSummary ? (
                                summaryRows.map((row, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid var(--color-border)', fontWeight: row.isTotal ? 'bold' : 'normal' }}>
                                        <td style={{ padding: '8px 4px' }}>{row.category}</td>
                                        <td style={{ textAlign: 'right', padding: '8px 4px' }}>$ {row.budget.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                        <td style={{ textAlign: 'right', padding: '8px 4px' }}>$ {row.actual.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                    </tr>
                                ))
                            ) : (
                                transactions.map((t) => (
                                    <tr
                                        key={t.id}
                                        style={{ borderBottom: '1px solid var(--color-border)', cursor: 'pointer' }}
                                        onClick={() => handleEdit(t)}
                                    >
                                        <td style={{ padding: '8px 4px' }}>
                                            <input type="checkbox" style={{ marginRight: 8 }} onClick={(e) => e.stopPropagation()} />
                                            {t.category}
                                        </td>
                                        {showBudget && <td style={{ textAlign: 'right', padding: '8px 4px' }}>$ {t.budget ? t.budget.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'}</td>}
                                        <td style={{ textAlign: 'right', padding: '8px 4px' }}>$ {t.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                                    </tr>
                                ))
                            )}

                            {/* Empty rows to fill space if needed */}
                            {!isSummary && [...Array(Math.max(0, 5 - transactions.length))].map((_, i) => (
                                <tr key={`empty-${i}`} style={{ borderBottom: '1px solid var(--color-border)' }}>
                                    <td style={{ padding: '8px 4px' }}>&nbsp;</td>
                                    {showBudget && <td style={{ padding: '8px 4px' }}></td>}
                                    <td style={{ padding: '8px 4px' }}></td>
                                </tr>
                            ))}
                        </tbody>
                        {!isSummary && (
                            <tfoot>
                                <tr>
                                    <td colSpan={showBudget ? "3" : "2"}
                                        onClick={handleAddNew}
                                        style={{ textAlign: 'center', padding: '8px', color: 'var(--color-text-secondary)', cursor: 'pointer' }}
                                    >
                                        + Add New
                                    </td>
                                </tr>
                            </tfoot>
                        )}
                    </table>
                </div>
            </div>

            <TransactionModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                transaction={editingTransaction}
                type={type}
            />
        </>
    );
};

export default TrackerTable;
