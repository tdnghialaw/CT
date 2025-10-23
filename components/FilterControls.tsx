import React from 'react';
import { ViewType, Account } from '../types';

interface FilterControlsProps {
    view: ViewType;
    setView: (view: ViewType) => void;
    currentDate: Date;
    setCurrentDate: (date: Date) => void;
    accounts: Account[];
    selectedAccountId: string;
    setSelectedAccountId: (id: string) => void;
}

const FilterControls: React.FC<FilterControlsProps> = ({ view, setView, currentDate, setCurrentDate, accounts, selectedAccountId, setSelectedAccountId }) => {
    const handlePrev = () => {
        const newDate = new Date(currentDate);
        if (view === 'day') newDate.setDate(newDate.getDate() - 1);
        if (view === 'month') newDate.setMonth(newDate.getMonth() - 1);
        if (view === 'year') newDate.setFullYear(newDate.getFullYear() - 1);
        setCurrentDate(newDate);
    };

    const handleNext = () => {
        const newDate = new Date(currentDate);
        if (view === 'day') newDate.setDate(newDate.getDate() + 1);
        if (view === 'month') newDate.setMonth(newDate.getMonth() + 1);
        if (view === 'year') newDate.setFullYear(newDate.getFullYear() + 1);
        setCurrentDate(newDate);
    };

    const formatDate = () => {
        if (view === 'day') return currentDate.toLocaleDateString('vi-VN', { year: 'numeric', month: 'long', day: 'numeric' });
        if (view === 'month') return `Tháng ${currentDate.getMonth() + 1}, ${currentDate.getFullYear()}`;
        if (view === 'year') return `Năm ${currentDate.getFullYear()}`;
        return '';
    };

    return (
        <div className="bg-white p-4 rounded-xl shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
                <button
                    onClick={() => setView('day')}
                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                        view === 'day' ? 'bg-indigo-600 text-white shadow' : 'text-gray-600 hover:bg-gray-200'
                    }`}
                >
                    Ngày
                </button>
                <button
                    onClick={() => setView('month')}
                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                        view === 'month' ? 'bg-indigo-600 text-white shadow' : 'text-gray-600 hover:bg-gray-200'
                    }`}
                >
                    Tháng
                </button>
                <button
                    onClick={() => setView('year')}
                    className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                        view === 'year' ? 'bg-indigo-600 text-white shadow' : 'text-gray-600 hover:bg-gray-200'
                    }`}
                >
                    Năm
                </button>
            </div>
            <div className="flex items-center gap-2">
                <button onClick={handlePrev} className="p-2 rounded-full hover:bg-gray-200 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                </button>
                <span className="font-semibold text-gray-700 w-48 text-center">{formatDate()}</span>
                <button onClick={handleNext} className="p-2 rounded-full hover:bg-gray-200 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                </button>
            </div>
             <div>
                <select 
                    value={selectedAccountId} 
                    onChange={e => setSelectedAccountId(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition bg-white"
                >
                    <option value="all">Tất Cả Tài Khoản</option>
                    {accounts.map(acc => <option key={acc.id} value={acc.id}>{acc.name}</option>)}
                </select>
            </div>
        </div>
    );
};

export default FilterControls;