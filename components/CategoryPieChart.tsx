import React, { useMemo } from 'react';
import { Transaction, Category, TransactionType } from '../types';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF', '#FF1943', '#19D1FF', '#FFB719'];

interface CategoryPieChartProps {
    transactions: Transaction[];
    categories: Category[];
}

const CategoryPieChart: React.FC<CategoryPieChartProps> = ({ transactions, categories }) => {
    const Recharts = (window as any).Recharts;

    if (!Recharts) {
        return (
            <div className="bg-white p-6 rounded-xl shadow-lg h-96 flex items-center justify-center">
                <p className="text-gray-500">Đang tải thư viện biểu đồ...</p>
            </div>
        );
    }
    
    const { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } = Recharts;

    const chartData = useMemo(() => {
        const expenseTransactions = transactions.filter(t => t.type === TransactionType.EXPENSE);
        const dataMap = new Map<string, { name: string, value: number }>();

        expenseTransactions.forEach(t => {
            const category = categories.find(c => c.id === t.categoryId);
            if (category) {
                const current = dataMap.get(category.name) || { name: category.name, value: 0 };
                current.value += t.amount;
                dataMap.set(category.name, current);
            }
        });

        return Array.from(dataMap.values());
    }, [transactions, categories]);

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg h-96">
            <h2 className="text-2xl font-bold mb-4 text-gray-700">Chi Tiêu Theo Danh Mục</h2>
            {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            nameKey="name"
                            label={({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
                                if (percent === 0) return null;
                                const radius = innerRadius + (outerRadius - innerRadius) * 1.2;
                                const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
                                const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));
                                return (
                                    <text x={x} y={y} fill="black" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
                                        {`${(percent * 100).toFixed(0)}%`}
                                    </text>
                                );
                            }}
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip formatter={(value: number) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value)} />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            ) : (
                <div className="flex items-center justify-center h-full">
                    <p className="text-gray-500">Không có dữ liệu chi tiêu trong giai đoạn này để hiển thị biểu đồ.</p>
                </div>
            )}
        </div>
    );
};

export default CategoryPieChart;