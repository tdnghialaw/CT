import React, { useState } from 'react';
import { Category, TransactionType } from '../types';

interface BudgetFormProps {
    categories: Category[];
    onAddBudget: (categoryId: string, amount: number) => void;
}

const BudgetForm: React.FC<BudgetFormProps> = ({ categories, onAddBudget }) => {
    const [categoryId, setCategoryId] = useState('');
    const [amount, setAmount] = useState('');
    
    const expenseCategories = categories.filter(c => c.type === TransactionType.EXPENSE);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!categoryId || !amount || parseFloat(amount) <= 0) {
            alert('Vui lòng chọn một danh mục và nhập số tiền hợp lệ.');
            return;
        }
        onAddBudget(categoryId, parseFloat(amount));
        setCategoryId('');
        setAmount('');
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 mt-4">
            <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="flex-grow px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition bg-white"
                required
            >
                <option value="" disabled>Chọn Danh Mục</option>
                {expenseCategories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Số Tiền Ngân Sách"
                className="sm:w-40 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                required
                min="1"
                step="1"
            />
            <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors duration-300 shadow"
            >
                Đặt Ngân Sách
            </button>
        </form>
    );
};

export default BudgetForm;