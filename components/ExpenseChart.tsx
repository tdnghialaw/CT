import React, { useMemo } from 'react';
import { Transaction, TransactionType, ViewType } from '../types';

interface ExpenseChartProps {
    data: Transaction[];
    view: ViewType;
}

const ExpenseChart: React.FC<ExpenseChartProps> = ({ data, view }) => {
    const Recharts = (window as any).Recharts;

    if (!Recharts) {
        return (
            <div className="bg-white p-6 rounded-xl shadow-lg h-96 flex items-center justify-center">
                <p className="text-gray-500">Đang tải thư viện biểu đồ...</p>
            </div>
        );
    }

    const { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } = Recharts;

    const chartData = useMemo(() => {
        const groupedData: { [key: string]: { name: string; income: number; expense: number } } = {};

        data.forEach(t => {
            const date = new Date(t.date);
            let key = '';

            if (view === 'day' || view === 'month') {
                key = date.toLocaleDateString('en-CA'); // YYYY-MM-DD format
            } else if (view === 'year') {
                key = date.toLocaleString('default', { month: 'short' });
            }

            if (!groupedData[key]) {
                groupedData[key] = { name: key, income: 0, expense: 0 };
            }

            if (t.type === TransactionType.INCOME) {
                groupedData[key].income += t.amount;
            } else {
                groupedData[key].expense += t.amount;
            }
        });

        const sortedData = Object.values(groupedData).sort((a, b) => {
            if (view === 'year') {
                const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
                return months.indexOf(a.name) - months.indexOf(b.name);
            }
            return new Date(a.name).getTime() - new Date(b.name).getTime();
        });
        
        if (view === 'month') {
             return sortedData.map(d => ({...d, name: `Ngày ${new Date(d.name).getDate()}`}));
        }
        
        if (view === 'day') {
            return sortedData.map(d => ({...d, name: new Date(d.name).toLocaleDateString('vi-VN', {weekday: 'short'})}));
        }

        return sortedData;

    }, [data, view]);
    

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg h-96">
            <h2 className="text-2xl font-bold mb-4 text-gray-700">Xu Hướng Thu Chi</h2>
            {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" tick={{ fill: '#6B7280' }} />
                        <YAxis tick={{ fill: '#6B7280' }} tickFormatter={(value) => new Intl.NumberFormat('vi-VN', { notation: 'compact', compactDisplay: 'short' }).format(value)} />
                        <Tooltip
                            formatter={(value: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value)}
                            cursor={{ fill: 'rgba(239, 246, 255, 0.5)' }}
                        />
                        <Legend />
                        <Bar dataKey="income" fill="#22c55e" name="Thu Nhập" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="expense" fill="#ef4444" name="Chi Tiêu" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            ) : (
                 <div className="flex items-center justify-center h-full">
                    <p className="text-gray-500">Không đủ dữ liệu để hiển thị biểu đồ cho giai đoạn này.</p>
                </div>
            )}
        </div>
    );
};

export default ExpenseChart;