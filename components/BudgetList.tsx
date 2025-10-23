import React from 'react';
import { Budget, Category, Transaction } from '../types';

interface BudgetListProps {
    budgets: Budget[];
    transactions: Transaction[];
    categories: Category[];
}

const BudgetList: React.FC<BudgetListProps> = ({ budgets, transactions, categories }) => {
    const getCategoryName = (id: string) => categories.find(c => c.id === id)?.name || 'Không xác định';

    const getSpentAmount = (categoryId: string, period: string) => {
        return transactions
            .filter(t => t.categoryId === categoryId && new Date(t.date).toISOString().startsWith(period))
            .reduce((sum, t) => sum + t.amount, 0);
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg mt-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-700">Ngân Sách Tháng Này</h2>
            {budgets.length > 0 ? (
                <ul className="space-y-4">
                    {budgets.map(budget => {
                        const spent = getSpentAmount(budget.categoryId, budget.period);
                        const remaining = budget.amount - spent;
                        const percentage = (spent / budget.amount) * 100;
                        
                        let progressBarColor = 'bg-green-500';
                        if (percentage > 75) progressBarColor = 'bg-yellow-500';
                        if (percentage >= 100) progressBarColor = 'bg-red-500';

                        return (
                            <li key={budget.id}>
                                <div className="flex justify-between items-center mb-1">
                                    <span className="font-medium text-gray-800">{getCategoryName(budget.categoryId)}</span>
                                    <span className="text-sm text-gray-500">
                                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(spent)} / {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(budget.amount)}
                                    </span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2.5">
                                    <div className={`${progressBarColor} h-2.5 rounded-full`} style={{ width: `${Math.min(percentage, 100)}%` }}></div>
                                </div>
                                <p className={`text-xs mt-1 text-right ${remaining < 0 ? 'text-red-600 font-bold' : 'text-gray-500'}`}>
                                    {remaining >= 0 
                                        ? `${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(remaining)} còn lại`
                                        : `${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(Math.abs(remaining))} vượt ngân sách`
                                    }
                                </p>
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <p className="text-gray-500 text-center py-4">Không có ngân sách nào được đặt cho tháng này.</p>
            )}
        </div>
    );
};

export default BudgetList;