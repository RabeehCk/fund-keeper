import React from 'react';

const CATEGORY_COLORS = {
  Food: '#f59e0b',
  Transport: '#3b82f6',
  Utilities: '#10b981',
  Entertainment: '#8b5cf6',
  Healthcare: '#ef4444',
  Shopping: '#ec4899',
  Others: '#6b7280',
};

function ExpenseList({ expenses, onEdit, onDelete, loading }) {
  if (loading) {
    return <div style={styles.empty}>Loading expenses...</div>;
  }

  if (!expenses || expenses.length === 0) {
    return (
      <div style={styles.empty}>
        <p style={{ margin: 0, color: '#999' }}>No expenses found. Add one above!</p>
      </div>
    );
  }

  return (
    <div style={styles.card}>
      <h2 style={styles.heading}>Expenses ({expenses.length})</h2>
      <div>
        {expenses.map((expense) => (
          <div key={expense.id} style={styles.item}>
            <div style={styles.left}>
              <span
                style={{
                  ...styles.categoryBadge,
                  background: CATEGORY_COLORS[expense.category] || '#6b7280',
                }}
              >
                {expense.category}
              </span>
              <div>
                <p style={styles.title}>{expense.title}</p>
                <p style={styles.meta}>
                  {new Date(expense.date).toLocaleDateString('en-IN', {
                    day: 'numeric', month: 'short', year: 'numeric',
                  })}
                  {expense.notes && ` · ${expense.notes}`}
                </p>
              </div>
            </div>
            <div style={styles.right}>
              <span style={styles.amount}>₹{parseFloat(expense.amount).toFixed(2)}</span>
              <div style={styles.actions}>
                <button onClick={() => onEdit(expense)} style={styles.btnEdit}>Edit</button>
                <button onClick={() => onDelete(expense.id)} style={styles.btnDelete}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  card: { background: '#fff', borderRadius: 10, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', marginBottom: 24 },
  heading: { margin: '0 0 16px', fontSize: 18, color: '#1a1a2e' },
  empty: { background: '#fff', borderRadius: 10, padding: 40, textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', marginBottom: 24 },
  item: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '14px 0', borderBottom: '1px solid #f0f0f0',
  },
  left: { display: 'flex', alignItems: 'center', gap: 14 },
  right: { display: 'flex', alignItems: 'center', gap: 16 },
  categoryBadge: {
    fontSize: 11, fontWeight: 700, color: '#fff', padding: '3px 9px',
    borderRadius: 20, whiteSpace: 'nowrap', textTransform: 'uppercase', letterSpacing: 0.5,
  },
  title: { margin: 0, fontWeight: 600, fontSize: 14, color: '#1a1a2e' },
  meta: { margin: '3px 0 0', fontSize: 12, color: '#999' },
  amount: { fontWeight: 700, fontSize: 16, color: '#1a1a2e', whiteSpace: 'nowrap' },
  actions: { display: 'flex', gap: 6 },
  btnEdit: { padding: '5px 12px', fontSize: 12, background: '#f0f0f0', border: 'none', borderRadius: 5, cursor: 'pointer', fontWeight: 600 },
  btnDelete: { padding: '5px 12px', fontSize: 12, background: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: 5, cursor: 'pointer', fontWeight: 600 },
};

export default ExpenseList;
