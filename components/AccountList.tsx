import React from 'react';
import { Account, Transaction } from '../types';

interface AccountListProps {
    accounts: Account[];
    transactions: Transaction[];
}

const AccountList: React.FC<AccountListProps> = ({ accounts, transactions }) => {
    const getAccountBalance = (accountId: string) => {
        return transactions
            .filter(t => t.accountId === accountId)
            .reduce((acc, t) => {
                return t.type === 'income' ? acc + t.amount : acc - t.amount;
            }, 0);
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg mt-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-700">Tài Khoản</h2>
            {accounts.length > 0 ? (
                <ul className="space-y-3">
                    {accounts.map(account => (
                        <li key={account.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                            <span className="font-medium text-gray-800">{account.name}</span>
                            <span className={`font-bold ${getAccountBalance(account.id) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(getAccountBalance(account.id))}
                            </span>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-gray-500 text-center">Chưa có tài khoản nào được thêm.</p>
            )}
        </div>
    );
};

export default AccountList;