import { Category, TransactionType } from './types';

export const CATEGORIES: Category[] = [
    // Expenses
    { id: 'cat-1', name: 'Ăn Uống', type: TransactionType.EXPENSE },
    { id: 'cat-2', name: 'Mua Sắm', type: TransactionType.EXPENSE },
    { id: 'cat-3', name: 'Nhà Cửa', type: TransactionType.EXPENSE },
    { id: 'cat-4', name: 'Di Chuyển', type: TransactionType.EXPENSE },
    { id: 'cat-5', name: 'Tiện Ích', type: TransactionType.EXPENSE },
    { id: 'cat-6', name: 'Sức Khỏe', type: TransactionType.EXPENSE },
    { id: 'cat-7', name: 'Giải Trí', type: TransactionType.EXPENSE },
    { id: 'cat-8', name: 'Chi Phí Khác', type: TransactionType.EXPENSE },
    // Incomes
    { id: 'cat-9', name: 'Lương', type: TransactionType.INCOME },
    { id: 'cat-10', name: 'Thưởng', type: TransactionType.INCOME },
    { id: 'cat-11', name: 'Đầu Tư', type: TransactionType.INCOME },
    { id: 'cat-12', name: 'Thu Nhập Khác', type: TransactionType.INCOME },
];