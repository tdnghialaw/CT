import React, { useState } from 'react';
import { Transaction, TransactionType, Account, Category } from '../types';

interface TransactionFormProps {
    onAddTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
    accounts: Account[];
    categories: Category[];
}

const TransactionForm: React.FC<TransactionFormProps> = ({ onAddTransaction, accounts, categories }) => {
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
    const [accountId, setAccountId] = useState<string>('');
    const [categoryId, setCategoryId] = useState<string>('');

    const resetForm = () => {
        setDescription('');
        setAmount('');
        setAccountId(accounts.length > 0 ? accounts[0].id : '');
        setCategoryId('');
        setType(TransactionType.EXPENSE);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!description || !amount || parseFloat(amount) <= 0 || !accountId || !categoryId) {
            alert('Vui lòng điền đầy đủ các trường với giá trị hợp lệ.');
            return;
        }
        if (accounts.length === 0) {
            alert('Vui lòng thêm một tài khoản trước.');
            return;
        }
        onAddTransaction({
            description,
            amount: parseFloat(amount),
            type,
            accountId,
            categoryId,
        });
        resetForm();
    };

    const relevantCategories = categories.filter(c => c.type === type);

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg sticky top-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-700">Thêm Giao Dịch Mới</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                 <div>
                    <div className="flex gap-4 justify-center mb-4">
                         <button type="button" onClick={() => {setType(TransactionType.INCOME); setCategoryId('')}} className={`flex-1 py-2 rounded-lg font-semibold transition-colors ${type === TransactionType.INCOME ? 'bg-green-600 text-white shadow' : 'bg-gray-200 text-gray-700'}`}>Thu Nhập</button>
                         <button type="button" onClick={() => {setType(TransactionType.EXPENSE); setCategoryId('')}} className={`flex-1 py-2 rounded-lg font-semibold transition-colors ${type === TransactionType.EXPENSE ? 'bg-red-600 text-white shadow' : 'bg-gray-200 text-gray-700'}`}>Chi Tiêu</button>
                    </div>
                </div>

                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-600 mb-1">Mô Tả</label>
                    <input
                        type="text"
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="ví dụ: Đi chợ"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="amount" className="block text-sm font-medium text-gray-600 mb-1">Số Tiền</label>
                    <input
                        type="number"
                        id="amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                        required
                        min="1"
                        step="1"
                    />
                </div>
                 <div>
                    <label htmlFor="account" className="block text-sm font-medium text-gray-600 mb-1">Tài Khoản</label>
                    <select
                        id="account"
                        value={accountId}
                        onChange={(e) => setAccountId(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition bg-white"
                        required
                    >
                        <option value="" disabled>Chọn một tài khoản</option>
                        {accounts.map(acc => <option key={acc.id} value={acc.id}>{acc.name}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="category" className="block text-sm font-medium text-gray-600 mb-1">Danh Mục</label>
                    <select
                        id="category"
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition bg-white"
                        required
                    >
                        <option value="" disabled>Chọn một danh mục</option>
                        {relevantCategories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                    </select>
                </div>
                
                <button
                    type="submit"
                    className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors duration-300 shadow"
                >
                    Thêm Giao Dịch
                </button>
            </form>
        </div>
    );
};

export default TransactionForm;