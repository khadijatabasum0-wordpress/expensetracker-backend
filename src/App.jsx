import React, { useState, useEffect } from 'react';
import { getAllExpenses, getStats, createExpense, deleteExpense } from './api/expenseApi';

import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import FilterBar from './components/FilterBar';
import StatsPanel from './components/StatsPanel';

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    category: '',
    search: '',
    minAmount: '',
    maxAmount: ''
  });

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const expensesRes = await getAllExpenses(filters);
      const statsRes = await getStats();
      if (expensesRes.success) setExpenses(expensesRes.data);
      if (statsRes.success) setStats(statsRes.data);
    } catch (err) {
      setError('Failed to fetch data from backend.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [filters]);

  const handleCreate = async (formData) => {
    try {
      const res = await createExpense(formData);
      if (res.success) {
        fetchData();
      }
    } catch (err) {
      setError('Failed to create expense.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        const res = await deleteExpense(id);
        if (res.success) {
          fetchData();
        }
      } catch (err) {
        setError('Failed to delete expense.');
      }
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
          ExpenseTracker
        </h1>

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-center">
            {error}
          </div>
        )}

        <StatsPanel stats={stats} />
        <ExpenseForm onCreate={handleCreate} />
        <FilterBar filters={filters} onFilterChange={handleFilterChange} />

        {loading ? (
          <p className="text-center text-gray-500 py-6">Loading expenses...</p>
        ) : (
          <ExpenseList expenses={expenses} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
}