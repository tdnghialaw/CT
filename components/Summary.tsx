import React from 'react';

interface SummaryProps {
    totalIncome: number;
    totalExpense: number;
    balance: number;
}

const SummaryCard: React.FC<{ title: string; amount: number; color: string }> = ({ title, amount, color }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col justify-between">
        <h3 className="text-lg font-medium text-gray-500">{title}</h3>
        <p className={`text-3xl font-bold ${color}`}>
            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount)}
        </p>
    </div>
);

const Summary: React.FC<SummaryProps> = ({ totalIncome, totalExpense, balance }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SummaryCard title="Tổng Thu" amount={totalIncome} color="text-green-500" />
            <SummaryCard title="Tổng Chi" amount={totalExpense} color="text-red-500" />
            <SummaryCard title="Số Dư" amount={balance} color={balance >= 0 ? 'text-blue-500' : 'text-red-500'} />
        </div>
    );
};

export default Summary;