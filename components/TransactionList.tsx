import React from 'react';
import { Transaction, TransactionType, Account, Category } from '../types';

interface TransactionListProps {
    transactions: Transaction[];
    onDelete: (id: string) => void;
    accounts: Account[];
    categories: Category[];
}

const TransactionItem: React.FC<{ transaction: Transaction; onDelete: (id: string) => void; accountName: string; categoryName: string }> = ({ transaction, onDelete, accountName, categoryName }) => {
    const isIncome = transaction.type === TransactionType.INCOME;
    const amountColor = isIncome ? 'text-green-600' : 'text-red-600';
    const borderColor = isIncome ? 'border-green-400' : 'border-red-400';
    const sign = isIncome ? '+' : '-';
    
    return (
        <li className={`bg-white p-4 rounded-lg shadow-sm flex items-center justify-between border-l-4 ${borderColor} transition-transform transform hover:scale-105 duration-300`}>
            <div className="flex items-center gap-4">
                 <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center ${isIncome ? 'bg-green-100' : 'bg-red-100'}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                </div>
                <div>
                    <p className="font-semibold text-gray-800">{transaction.description}</p>
                    <p className="text-sm text-gray-500">{categoryName} · {accountName}</p>
                </div>
            </div>
            <div className="flex items-center gap-4 text-right">
                <div>
                    <span className={`font-bold text-lg ${amountColor}`}>
                        {sign}{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(transaction.amount)}
                    </span>
                     <p className="text-xs text-gray-400">{new Date(transaction.date).toLocaleDateString('vi-VN')}</p>
                </div>
                <button onClick={() => onDelete(transaction.id)} className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-gray-100">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
            </div>
        </li>
    );
};


const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDelete, accounts, categories }) => {
    const getAccountName = (id: string) => accounts.find(a => a.id === id)?.name || 'Không xác định';
    const getCategoryName = (id: string) => categories.find(c => c.id === id)?.name || 'Không xác định';

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold mb-4 text-gray-700">Lịch Sử Giao Dịch</h2>
            {transactions.length > 0 ? (
                <ul className="space-y-4">
                    {transactions.map(t => (
                        <TransactionItem 
                            key={t.id} 
                            transaction={t} 
                            onDelete={onDelete}
                            accountName={getAccountName(t.accountId)}
                            categoryName={getCategoryName(t.categoryId)}
                        />
                    ))}
                </ul>
            ) : (
                <div className="text-center py-10">
                    <p className="text-gray-500">Không có giao dịch nào trong khoảng thời gian này.</p>
                </div>
            )}
        </div>
    );
};

export default TransactionList;