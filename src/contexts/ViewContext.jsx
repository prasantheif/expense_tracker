import React, { createContext, useContext, useState } from 'react';
import { addMonths, subMonths, addYears, subYears, format, startOfMonth, endOfMonth, startOfYear, endOfYear } from 'date-fns';

const ViewContext = createContext();

export const useView = () => useContext(ViewContext);

export const ViewProvider = ({ children }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [viewMode, setViewMode] = useState('month'); // 'month', 'year'

    const next = () => {
        if (viewMode === 'month') {
            setCurrentDate(prev => addMonths(prev, 1));
        } else if (viewMode === 'quarter') {
            setCurrentDate(prev => addMonths(prev, 3));
        } else {
            setCurrentDate(prev => addYears(prev, 1));
        }
    };

    const prev = () => {
        if (viewMode === 'month') {
            setCurrentDate(prev => subMonths(prev, 1));
        } else if (viewMode === 'quarter') {
            setCurrentDate(prev => subMonths(prev, 3));
        } else {
            setCurrentDate(prev => subYears(prev, 1));
        }
    };

    const getDateRange = () => {
        if (viewMode === 'month') {
            return {
                start: startOfMonth(currentDate),
                end: endOfMonth(currentDate),
                label: format(currentDate, 'MMMM yyyy')
            };
        } else if (viewMode === 'quarter') {
            const start = startOfMonth(currentDate); // Simplified, should align to quarter start
            // Better quarter logic:
            const qStart = new Date(currentDate.getFullYear(), Math.floor(currentDate.getMonth() / 3) * 3, 1);
            const qEnd = new Date(qStart.getFullYear(), qStart.getMonth() + 3, 0);
            return {
                start: qStart,
                end: qEnd,
                label: `Q${Math.floor(qStart.getMonth() / 3) + 1} ${qStart.getFullYear()}`
            };
        } else {
            return {
                start: startOfYear(currentDate),
                end: endOfYear(currentDate),
                label: format(currentDate, 'yyyy')
            };
        }
    };

    return (
        <ViewContext.Provider value={{ currentDate, viewMode, setViewMode, next, prev, getDateRange }}>
            {children}
        </ViewContext.Provider>
    );
};
