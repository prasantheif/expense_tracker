import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

const INITIAL_DATA = {
    transactions: [], // { id, type (income/expense), category, amount, date, status (paid/pending), name }
    budgets: {}, // { category: amount }
};

export const DataProvider = ({ children }) => {
    const [data, setData] = useState(() => {
        const saved = localStorage.getItem('budget_app_data');
        return saved ? JSON.parse(saved) : INITIAL_DATA;
    });

    useEffect(() => {
        localStorage.setItem('budget_app_data', JSON.stringify(data));
    }, [data]);

    const addTransaction = (transaction) => {
        setData(prev => ({
            ...prev,
            transactions: [...prev.transactions, { ...transaction, id: uuidv4(), date: transaction.date || new Date().toISOString() }]
        }));
    };

    const updateTransaction = (id, updates) => {
        setData(prev => ({
            ...prev,
            transactions: prev.transactions.map(t => t.id === id ? { ...t, ...updates } : t)
        }));
    };

    const deleteTransaction = (id) => {
        setData(prev => ({
            ...prev,
            transactions: prev.transactions.filter(t => t.id !== id)
        }));
    };

    const setBudget = (category, amount) => {
        setData(prev => ({
            ...prev,
            budgets: { ...prev.budgets, [category]: parseFloat(amount) }
        }));
    };

    const getTransactionsByDateRange = (start, end) => {
        return data.transactions.filter(t => {
            const d = new Date(t.date);
            return d >= start && d <= end;
        });
    };

    return (
        <DataContext.Provider value={{
            data,
            addTransaction,
            updateTransaction,
            deleteTransaction,
            setBudget,
            getTransactionsByDateRange
        }}>
            {children}
        </DataContext.Provider>
    );
};
