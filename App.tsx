import React, { useState, useMemo, useCallback } from 'react';
import { Transaction, TransactionType, ViewType, Account, Budget } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { CATEGORIES } from './constants';
import Header from './components/Header';
import Summary from './components/Summary';
import TransactionForm from './components/TransactionForm';
import FilterControls from './components/FilterControls';
import TransactionList from './components/TransactionList';
import ExpenseChart from './components/ExpenseChart';
import CategoryPieChart from './components/CategoryPieChart';
import AccountForm from './components/AccountForm';
import AccountList from './components/AccountList';
import BudgetForm from './components/BudgetForm';
import BudgetList from './components/BudgetList';
import { exportToExcel } from './utils/exportToExcel';

const App: React.FC = () => {
    const [transactions, setTransactions] = useLocalStorage<Transaction[]>('transactions', []);
    const [accounts, setAccounts] = useLocalStorage<Account[]>('accounts', [{id: 'acc-1', name: 'Tiền mặt'}]);
    const [budgets, setBudgets] = useLocalStorage<Budget[]>('budgets', []);

    const [view, setView] = useState<ViewType>('month');
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedAccountId, setSelectedAccountId] = useState('all'); // 'all' or an account id
    const [activeChart, setActiveChart] = useState<'trend' | 'category'>('trend');

    // CRUD Operations
    const addTransaction = (transaction: Omit<Transaction, 'id' | 'date'>) => {
        const newTransaction: Transaction = {
            ...transaction,
            id: crypto.randomUUID(),
            date: new Date().toISOString(),
        };
        setTransactions(prev => [newTransaction, ...prev]);
    };

    const deleteTransaction = useCallback((id: string) => {
        setTransactions(prev => prev.filter(t => t.id !== id));
    }, [setTransactions]);

    const addAccount = (name: string) => {
        const newAccount: Account = { id: crypto.randomUUID(), name };
        setAccounts(prev => [...prev, newAccount]);
    };
    
    const addBudget = (categoryId: string, amount: number) => {
        const period = currentDate.toISOString().slice(0, 7); // YYYY-MM
        const existingBudgetIndex = budgets.findIndex(b => b.categoryId === categoryId && b.period === period);
        
        if (existingBudgetIndex > -1) {
            const updatedBudgets = [...budgets];
            updatedBudgets[existingBudgetIndex].amount = amount;
            setBudgets(updatedBudgets);
        } else {
             const newBudget: Budget = { id: crypto.randomUUID(), categoryId, amount, period };
            setBudgets(prev => [...prev, newBudget]);
        }
    };

    // Memoized Calculations
    const filteredTransactions = useMemo(() => {
        return transactions.filter(t => {
            // Filter by account
            if (selectedAccountId !== 'all' && t.accountId !== selectedAccountId) {
                return false;
            }
            // Filter by date
            const transactionDate = new Date(t.date);
            if (view === 'day') {
                return transactionDate.toDateString() === currentDate.toDateString();
            }
            if (view === 'month') {
                return transactionDate.getFullYear() === currentDate.getFullYear() &&
                       transactionDate.getMonth() === currentDate.getMonth();
            }
            if (view === 'year') {
                return transactionDate.getFullYear() === currentDate.getFullYear();
            }
            return true;
        });
    }, [transactions, view, currentDate, selectedAccountId]);
    
    const { totalIncome, totalExpense, balance } = useMemo(() => {
        const totals = filteredTransactions.reduce((acc, t) => {
            if (t.type === TransactionType.INCOME) acc.totalIncome += t.amount;
            else acc.totalExpense += t.amount;
            return acc;
        }, { totalIncome: 0, totalExpense: 0 });
        return { ...totals, balance: totals.totalIncome - totals.totalExpense };
    }, [filteredTransactions]);

    const currentMonthBudgets = useMemo(() => {
        const period = currentDate.toISOString().slice(0, 7);
        return budgets.filter(b => b.period === period);
    }, [budgets, currentDate]);

    const currentMonthTransactions = useMemo(() => {
         const year = currentDate.getFullYear();
         const month = currentDate.getMonth();
         return transactions.filter(t => {
            const transactionDate = new Date(t.date);
            return transactionDate.getFullYear() === year && transactionDate.getMonth() === month;
        });
    }, [transactions, currentDate]);


    const handleExport = () => {
        const viewName = view === 'day' ? 'ngay' : view === 'month' ? 'thang' : 'nam';
        exportToExcel(filteredTransactions, `chi-tieu-${viewName}-${currentDate.toISOString().split('T')[0]}`);
    };

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800">
            <Header />
            <main className="container mx-auto p-4 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        <Summary totalIncome={totalIncome} totalExpense={totalExpense} balance={balance} />
                        
                        {/* Chart Section with Tabs */}
                        <div>
                            <div className="flex border-b border-gray-200 mb-4">
                                <button onClick={() => setActiveChart('trend')} className={`py-2 px-4 font-medium ${activeChart === 'trend' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}>Xu Hướng</button>
                                <button onClick={() => setActiveChart('category')} className={`py-2 px-4 font-medium ${activeChart === 'category' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}>Danh Mục</button>
                            </div>
                            {activeChart === 'trend' ? 
                                <ExpenseChart data={filteredTransactions} view={view} /> : 
                                <CategoryPieChart transactions={filteredTransactions} categories={CATEGORIES} />
                            }
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
                                <FilterControls
                                    view={view}
                                    setView={setView}
                                    currentDate={currentDate}
                                    setCurrentDate={setCurrentDate}
                                    accounts={accounts}
                                    selectedAccountId={selectedAccountId}
                                    setSelectedAccountId={setSelectedAccountId}
                                />
                                <button
                                    onClick={handleExport}
                                    className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition-colors duration-300 flex items-center gap-2"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                                    Xuất ra Excel
                                </button>
                            </div>
                           <TransactionList transactions={filteredTransactions} onDelete={deleteTransaction} accounts={accounts} categories={CATEGORIES} />
                        </div>
                    </div>
                    <div className="lg:col-span-1 space-y-8">
                        <TransactionForm onAddTransaction={addTransaction} accounts={accounts} categories={CATEGORIES} />
                        <div>
                            <BudgetList budgets={currentMonthBudgets} transactions={currentMonthTransactions} categories={CATEGORIES} />
                            <BudgetForm categories={CATEGORIES} onAddBudget={addBudget} />
                        </div>
                         <div>
                            <AccountList accounts={accounts} transactions={transactions} />
                            <AccountForm onAddAccount={addAccount} />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;