import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const CATEGORIES = {
    income: ['Paycheck', 'Bonus', 'Side Hustle', 'Interest', 'Dividends', 'Gift'],
    bill: ['Rent', 'Electricity', 'Water', 'Internet', 'Phone', 'Insurance', 'Subscription'],
    expense: ['Groceries', 'Dining Out', 'Transportation', 'Entertainment', 'Shopping', 'Health', 'Education'],
    savings: ['Emergency Fund', 'Retirement', 'Vacation', 'Investments', 'House Downpayment'],
    debt: ['Credit Card', 'Student Loan', 'Car Loan', 'Mortgage', 'Personal Loan']
};

const TransactionModal = ({ isOpen, onClose, onSave, transaction, type }) => {
    const [formData, setFormData] = useState({
        category: '',
        amount: '',
        budget: '',
        date: new Date().toISOString().split('T')[0],
    });

    const showBudget = !['income', 'savings', 'debt'].includes(type);
    const predefinedCategories = CATEGORIES[type] || [];

    useEffect(() => {
        if (transaction) {
            setFormData({
                category: transaction.category || '',
                amount: transaction.amount || '',
                budget: transaction.budget || '',
                date: transaction.date ? transaction.date.split('T')[0] : new Date().toISOString().split('T')[0],
            });
        } else {
            setFormData({
                category: '',
                amount: '',
                budget: '',
                date: new Date().toISOString().split('T')[0],
            });
        }
    }, [transaction, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({
            ...formData,
            amount: parseFloat(formData.amount.toString().replace(/,/g, '')) || 0,
            budget: showBudget ? (parseFloat(formData.budget.toString().replace(/,/g, '')) || 0) : 0,
            type: type
        });
        onClose();
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
        }}>
            <div className="card" style={{ width: '400px', position: 'relative' }}>
                <button
                    onClick={onClose}
                    style={{ position: 'absolute', right: '16px', top: '16px' }}
                >
                    <X size={20} />
                </button>

                <h3 style={{ marginBottom: 'var(--spacing-md)', textAlign: 'center' }}>
                    {transaction ? 'Edit' : 'Add'} {type.charAt(0).toUpperCase() + type.slice(1)}
                </h3>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem' }}>Category / Name</label>
                        <input
                            list="category-options"
                            type="text"
                            value={formData.category}
                            onChange={e => setFormData({ ...formData, category: e.target.value })}
                            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--color-border)' }}
                            required
                            placeholder="Select or type..."
                        />
                        <datalist id="category-options">
                            {predefinedCategories.map(cat => (
                                <option key={cat} value={cat} />
                            ))}
                        </datalist>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: showBudget ? '1fr 1fr' : '1fr', gap: 'var(--spacing-md)' }}>
                        {showBudget && (
                            <div>
                                <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem' }}>Budget</label>
                                <input
                                    type="text"
                                    value={formData.budget}
                                    onChange={e => {
                                        const val = e.target.value.replace(/,/g, '');
                                        if (!isNaN(val) || val === '') {
                                            setFormData({ ...formData, budget: val.replace(/\B(?=(\d{3})+(?!\d))/g, ",") });
                                        }
                                    }}
                                    style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--color-border)' }}
                                />
                            </div>
                        )}
                        <div>
                            <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem' }}>
                                {showBudget ? 'Actual Amount' : 'Amount'}
                            </label>
                            <input
                                type="text"
                                value={formData.amount}
                                onChange={e => {
                                    const val = e.target.value.replace(/,/g, '');
                                    if (!isNaN(val) || val === '') {
                                        setFormData({ ...formData, amount: val.replace(/\B(?=(\d{3})+(?!\d))/g, ",") });
                                    }
                                }}
                                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--color-border)' }}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem' }}>Date</label>
                        <input
                            type="date"
                            value={formData.date}
                            onChange={e => setFormData({ ...formData, date: e.target.value })}
                            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid var(--color-border)' }}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        style={{
                            backgroundColor: 'var(--color-text-primary)',
                            color: 'white',
                            padding: '10px',
                            borderRadius: '4px',
                            marginTop: 'var(--spacing-sm)'
                        }}
                    >
                        Save
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TransactionModal;
