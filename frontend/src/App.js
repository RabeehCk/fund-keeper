import React, { useState, useEffect, useCallback } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Summary from './components/Summary';
import { getExpenses, createExpense, updateExpense, deleteExpense } from './api/expenses';

const CATEGORIES = ['All', 'Food', 'Transport', 'Utilities', 'Entertainment', 'Healthcare', 'Shopping', 'Others'];

function App() {
  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('expenses'); // 'expenses' | 'summary'
  const [filterCategory, setFilterCategory] = useState('All');
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchExpenses = useCallback(async () => {
    setLoading(true);
    try {
      const params = filterCategory !== 'All' ? { category: filterCategory } : {};
      const res = await getExpenses(params);
      setExpenses(res.data);
    } catch (err) {
      showToast('Failed to load expenses.', 'error');
    } finally {
      setLoading(false);
    }
  }, [filterCategory]);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  const handleSubmit = async (data) => {
    try {
      if (editingExpense) {
        await updateExpense(editingExpense.id, data);
        showToast('Expense updated successfully.');
        setEditingExpense(null);
      } else {
        await createExpense(data);
        showToast('Expense added successfully.');
      }
      fetchExpenses();
    } catch (err) {
      showToast('Something went wrong. Please try again.', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await deleteExpense(id);
      showToast('Expense deleted.');
      fetchExpenses();
    } catch (err) {
      showToast('Failed to delete expense.', 'error');
    }
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={styles.app}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <h1 style={styles.logo}>💰 Fund Keeper</h1>
          <p style={styles.tagline}>Track your spending, one entry at a time</p>
        </div>
      </header>

      {/* Toast */}
      {toast && (
        <div style={{ ...styles.toast, background: toast.type === 'error' ? '#ef4444' : '#10b981' }}>
          {toast.msg}
        </div>
      )}

      {/* Main */}
      <main style={styles.main}>
        {/* Add / Edit Form */}
        <ExpenseForm
          onSubmit={handleSubmit}
          editingExpense={editingExpense}
          onCancel={() => setEditingExpense(null)}
        />

        {/* Tabs */}
        <div style={styles.tabs}>
          <button
            onClick={() => setActiveTab('expenses')}
            style={activeTab === 'expenses' ? styles.tabActive : styles.tab}
          >
            Expenses
          </button>
          <button
            onClick={() => setActiveTab('summary')}
            style={activeTab === 'summary' ? styles.tabActive : styles.tab}
          >
            Summary
          </button>
        </div>

        {/* Category Filter (only on Expenses tab) */}
        {activeTab === 'expenses' && (
          <div style={styles.filterRow}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                style={filterCategory === cat ? styles.filterActive : styles.filterBtn}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Tab Content */}
        {activeTab === 'expenses' ? (
          <ExpenseList
            expenses={expenses}
            onEdit={handleEdit}
            onDelete={handleDelete}
            loading={loading}
          />
        ) : (
          <Summary />
        )}
      </main>
    </div>
  );
}

const styles = {
  app: { minHeight: '100vh', background: '#f5f6fa', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' },
  header: { background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', padding: '28px 20px', color: '#fff' },
  headerInner: { maxWidth: 720, margin: '0 auto' },
  logo: { margin: 0, fontSize: 26, fontWeight: 800 },
  tagline: { margin: '6px 0 0', fontSize: 14, opacity: 0.8 },
  main: { maxWidth: 720, margin: '0 auto', padding: '24px 16px' },
  toast: {
    position: 'fixed', top: 20, right: 20, padding: '12px 20px',
    borderRadius: 8, color: '#fff', fontWeight: 600, fontSize: 14,
    zIndex: 1000, boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
  },
  tabs: { display: 'flex', gap: 0, marginBottom: 16, background: '#e5e7eb', borderRadius: 8, padding: 4 },
  tab: { flex: 1, padding: '8px 0', border: 'none', background: 'transparent', borderRadius: 6, cursor: 'pointer', fontSize: 14, fontWeight: 600, color: '#6b7280' },
  tabActive: { flex: 1, padding: '8px 0', border: 'none', background: '#fff', borderRadius: 6, cursor: 'pointer', fontSize: 14, fontWeight: 600, color: '#4f46e5', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' },
  filterRow: { display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 },
  filterBtn: { padding: '5px 12px', fontSize: 12, background: '#fff', border: '1px solid #ddd', borderRadius: 20, cursor: 'pointer', fontWeight: 500 },
  filterActive: { padding: '5px 12px', fontSize: 12, background: '#4f46e5', color: '#fff', border: '1px solid #4f46e5', borderRadius: 20, cursor: 'pointer', fontWeight: 600 },
};

export default App;
