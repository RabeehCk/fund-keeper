import React, { useState, useEffect, useCallback } from 'react';
import { getSummary } from '../api/expenses';

const CATEGORY_COLORS = {
  Food: '#f59e0b',
  Transport: '#3b82f6',
  Utilities: '#10b981',
  Entertainment: '#8b5cf6',
  Healthcare: '#ef4444',
  Shopping: '#ec4899',
  Others: '#6b7280',
};

function Summary() {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchSummary = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getSummary(month, year);
      setData(res.data);
    } catch (err) {
      console.error('Failed to fetch summary:', err);
    } finally {
      setLoading(false);
    }
  }, [month, year]);

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const years = [2023, 2024, 2025, 2026];

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <h2 style={styles.heading}>Monthly Summary</h2>
        <div style={styles.filters}>
          <select value={month} onChange={(e) => setMonth(Number(e.target.value))} style={styles.select}>
            {months.map((m, i) => (
              <option key={m} value={i + 1}>{m}</option>
            ))}
          </select>
          <select value={year} onChange={(e) => setYear(Number(e.target.value))} style={styles.select}>
            {years.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <p style={styles.msg}>Loading...</p>
      ) : data && data.summary.length > 0 ? (
        <>
          <div style={styles.totalBox}>
            <span style={styles.totalLabel}>Total Spent</span>
            <span style={styles.totalAmount}>₹{parseFloat(data.total).toFixed(2)}</span>
          </div>
          <div>
            {data.summary.map((item) => {
              const percentage = ((item.total / data.total) * 100).toFixed(1);
              return (
                <div key={item.category} style={styles.row}>
                  <div style={styles.rowLeft}>
                    <span
                      style={{
                        ...styles.dot,
                        background: CATEGORY_COLORS[item.category] || '#6b7280',
                      }}
                    />
                    <span style={styles.catName}>{item.category}</span>
                  </div>
                  <div style={styles.rowRight}>
                    <div style={styles.barTrack}>
                      <div
                        style={{
                          ...styles.barFill,
                          width: `${percentage}%`,
                          background: CATEGORY_COLORS[item.category] || '#6b7280',
                        }}
                      />
                    </div>
                    <span style={styles.catAmount}>₹{parseFloat(item.total).toFixed(2)}</span>
                    <span style={styles.percentage}>{percentage}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <p style={styles.msg}>No expenses recorded for this period.</p>
      )}
    </div>
  );
}

const styles = {
  card: { background: '#fff', borderRadius: 10, padding: 24, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', marginBottom: 24 },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 10 },
  heading: { margin: 0, fontSize: 18, color: '#1a1a2e' },
  filters: { display: 'flex', gap: 8 },
  select: { padding: '6px 10px', borderRadius: 6, border: '1px solid #ddd', fontSize: 13, cursor: 'pointer' },
  totalBox: { display: 'flex', justifyContent: 'space-between', background: '#f5f3ff', borderRadius: 8, padding: '12px 16px', marginBottom: 16 },
  totalLabel: { fontWeight: 600, color: '#555', fontSize: 14 },
  totalAmount: { fontWeight: 700, fontSize: 18, color: '#4f46e5' },
  msg: { textAlign: 'center', color: '#999', margin: '20px 0' },
  row: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f5f5f5' },
  rowLeft: { display: 'flex', alignItems: 'center', gap: 10, width: 120 },
  rowRight: { display: 'flex', alignItems: 'center', gap: 10, flex: 1, justifyContent: 'flex-end' },
  dot: { width: 10, height: 10, borderRadius: '50%', flexShrink: 0 },
  catName: { fontSize: 13, fontWeight: 600, color: '#333' },
  barTrack: { width: 100, height: 6, background: '#f0f0f0', borderRadius: 10, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 10, transition: 'width 0.4s ease' },
  catAmount: { fontSize: 13, fontWeight: 700, color: '#1a1a2e', minWidth: 80, textAlign: 'right' },
  percentage: { fontSize: 12, color: '#999', minWidth: 38, textAlign: 'right' },
};

export default Summary;
