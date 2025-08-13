import type { Transaction, BudgetGoal } from './types';

export const transactions: Transaction[] = [
  { id: '1', description: 'Monthly Salary', amount: 5000, date: '2024-07-01', category: 'Salary', type: 'income' },
  { id: '2', description: 'Grocery Store', amount: 150.75, date: '2024-07-05', category: 'Groceries', type: 'expense' },
  { id: '3', description: 'Apartment Rent', amount: 1200, date: '2024-07-01', category: 'Rent', type: 'expense' },
  { id: '4', description: 'Dinner with friends', amount: 85.50, date: '2024-07-03', category: 'Food', type: 'expense' },
  { id: '5', description: 'Gasoline', amount: 45.30, date: '2024-07-06', category: 'Transport', type: 'expense' },
  { id: '6', description: 'Movie tickets', amount: 32.00, date: '2024-07-08', category: 'Entertainment', type: 'expense' },
  { id: '7', description: 'Pharmacy', amount: 22.10, date: '2024-07-09', category: 'Health', type: 'expense' },
  { id: '8', description: 'Online Shopping', amount: 210.00, date: '2024-07-10', category: 'Shopping', type: 'expense' },
];

export const budgetGoals: BudgetGoal[] = [
  { category: 'Groceries', limit: 400, spent: 150.75 },
  { category: 'Food', limit: 300, spent: 85.50 },
  { category: 'Entertainment', limit: 150, spent: 32.00 },
  { category: 'Shopping', limit: 300, spent: 210.00 },
];

export const overviewData = [
  { name: 'Feb', income: 4000, expenses: 2400 },
  { name: 'Mar', income: 3000, expenses: 1398 },
  { name: 'Apr', income: 4500, expenses: 3800 },
  { name: 'May', income: 4800, expenses: 3908 },
  { name: 'Jun', income: 5200, expenses: 4800 },
  { name: 'Jul', income: 5000, expenses: 1745 },
];

export const categoryData = [
    { name: 'Rent', value: 1200, fill: 'hsl(var(--chart-1))' },
    { name: 'Groceries', value: 150.75, fill: 'hsl(var(--chart-2))' },
    { name: 'Food', value: 85.50, fill: 'hsl(var(--chart-3))' },
    { name: 'Transport', value: 45.30, fill: 'hsl(var(--chart-4))' },
    { name: 'Entertainment', value: 32.00, fill: 'hsl(var(--chart-5))' },
    { name: 'Health', value: 22.10, fill: 'hsl(var(--chart-2))' },
    { name: 'Shopping', value: 210.00, fill: 'hsl(var(--chart-3))' },
]
