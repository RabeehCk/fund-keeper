import React, { useState, useEffect } from 'react';

const CATEGORIES = ['Food', 'Transport', 'Utilities', 'Entertainment', 'Healthcare', 'Shopping', 'Others'];

const defaultForm = {
  title: '',
  amount: '',
  category: 'Food',
  date: new Date().toISOString().split('T')[0],
  notes: '',
};

function ExpenseForm({ onSubmit, editingExpense, onCancel }) {
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingExpense) {
      setForm({
        title: editingExpense.title,
        amount: editingExpense.amount,
        category: editingExpense.category,
        date: editingExpense.date,
        notes: editingExpense.notes || '',
      });
    } else {
      setForm(defaultForm);
    }
    setErrors({});
  }, [editingExpense]);

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = 'Title is required';
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0)
      newErrors.amount = 'Enter a valid amount greater than 0';
    if (!form.date) newErrors.date = 'Date is required';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit({ ...form, amount: parseFloat(form.amount) });
    setForm(defaultForm);
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.heading}>{editingExpense ? 'Edit Expense' : 'Add Expense'}</h2>
      <form onSubmit={handleSubmit}>
        <div style={styles.field}>
          <label style={styles.label}>Title</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Lunch at cafe"
            style={styles.input}
          />
          {errors.title && <span style={styles.error}>{errors.title}</span>}
        </div>

        <div style={styles.row}>
          <div style={{ ...styles.field, flex: 1 }}>
            <label style={styles.label}>Amount (₹)</label>
            <input
              name="amount"
              type="number"
              value={form.amount}
              onChange={handleChange}
              placeholder="0.00"
              style={styles.input}
              min="0"
              step="0.01"
            />
            {errors.amount && <span style={styles.error}>{errors.amount}</span>}
          </div>

          <div style={{ ...styles.field, flex: 1 }}>
            <label style={styles.label}>Date</label>
            <input
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              style={styles.input}
            />
            {errors.date && <span style={styles.error}>{errors.date}</span>}
          </div>
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Category</label>
          <select name="category" value={form.category} onChange={handleChange} style={styles.input}>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Notes (optional)</label>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="Any additional details..."
            style={{ ...styles.input, height: '70px', resize: 'vertical' }}
          />
        </div>

        <div style={styles.actions}>
          <button type="submit" style={styles.btnPrimary}>
            {editingExpense ? 'Update' : 'Add Expense'}
          </button>
          {editingExpense && (
            <button type="button" onClick={onCancel} style={styles.btnSecondary}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

const styles = {
  card: { background: '#fff', borderRadius: 10, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', marginBottom: 24 },
  heading: { margin: '0 0 20px', fontSize: 18, color: '#1a1a2e' },
  field: { marginBottom: 14, display: 'flex', flexDirection: 'column' },
  row: { display: 'flex', gap: 16 },
  label: { fontSize: 13, fontWeight: 600, color: '#555', marginBottom: 4 },
  input: { padding: '8px 12px', borderRadius: 6, border: '1px solid #ddd', fontSize: 14, outline: 'none' },
  error: { fontSize: 12, color: '#e74c3c', marginTop: 3 },
  actions: { display: 'flex', gap: 10, marginTop: 8 },
  btnPrimary: { padding: '9px 20px', background: '#4f46e5', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', fontWeight: 600 },
  btnSecondary: { padding: '9px 20px', background: '#f1f1f1', color: '#333', border: 'none', borderRadius: 6, cursor: 'pointer' },
};

export default ExpenseForm;
