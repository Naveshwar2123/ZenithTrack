'use client';

import { useState } from 'react';

const DEFAULT_CATEGORIES = ['Development', 'Career', 'AI/ML', 'Mindset', 'DSA'];
const STATUS_FLOW = ['No Tasks', 'Complete', 'Partial', 'Missed'];

const STATUS_COLORS = {
    'No Tasks': 'rgba(0, 0, 0, 0.04)',
    'Complete': 'var(--accent-emerald)',
    'Partial': '#f5c518',
    'Missed': 'var(--accent-rose)'
};

export default function ConsistencyMatrix({ startDate, logs, onUpdate }) {
    const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
    const [editingIndex, setEditingIndex] = useState(null);
    const [editingValue, setEditingValue] = useState('');
    const [newCatInput, setNewCatInput] = useState('');
    const [showAddInput, setShowAddInput] = useState(false);

    // Generate days for the CURRENT month only (1st → today)
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const todayDate = now.getDate();
    const days = [];
    for (let d = 1; d <= todayDate; d++) {
        const date = new Date(year, month, d);
        days.push(date.toISOString().split('T')[0]);
    }
    // Show newest first
    days.reverse();

    const getStatus = (date, category) => {
        const log = logs.find(l => l.date === date);
        return log?.metrics?.[category] || 'No Tasks';
    };

    const handleCellClick = (date, category) => {
        const currentStatus = getStatus(date, category);
        const currentIndex = STATUS_FLOW.indexOf(currentStatus);
        const nextStatus = STATUS_FLOW[(currentIndex + 1) % STATUS_FLOW.length];
        onUpdate(date, category, nextStatus);
    };

    const startEditCat = (index) => {
        setEditingIndex(index);
        setEditingValue(categories[index]);
    };

    const commitEditCat = () => {
        if (editingValue.trim() && editingValue.trim() !== categories[editingIndex]) {
            const newCats = [...categories];
            newCats[editingIndex] = editingValue.trim();
            setCategories(newCats);
        }
        setEditingIndex(null);
        setEditingValue('');
    };

    const handleEditKeyDown = (e) => {
        if (e.key === 'Enter') commitEditCat();
        if (e.key === 'Escape') { setEditingIndex(null); setEditingValue(''); }
    };

    const removeCat = (index) => {
        setCategories(categories.filter((_, i) => i !== index));
    };

    const addCategory = () => {
        const trimmed = newCatInput.trim();
        if (trimmed && !categories.includes(trimmed)) {
            setCategories([...categories, trimmed]);
        }
        setNewCatInput('');
        setShowAddInput(false);
    };

    const handleAddKeyDown = (e) => {
        if (e.key === 'Enter') addCategory();
        if (e.key === 'Escape') { setShowAddInput(false); setNewCatInput(''); }
    };

    return (
        <div className="consistency-matrix-container">
            <style jsx>{`
                .consistency-matrix-container {
                    overflow-x: auto;
                    padding-bottom: 20px;
                }
                .matrix-table {
                    width: max-content;
                    border-collapse: separate;
                    border-spacing: 6px 8px;
                }
                .matrix-header {
                    text-align: center;
                    font-size: 12px;
                    font-weight: 700;
                    color: var(--text-secondary);
                    padding: 8px 4px;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    position: relative;
                }
                .cat-header-group {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 4px;
                    flex-wrap: nowrap;
                }
                .cat-edit-input {
                    background: var(--bg-tertiary);
                    border: 1px solid var(--accent-primary);
                    color: var(--text-primary);
                    border-radius: 4px;
                    padding: 2px 6px;
                    font-size: 11px;
                    font-weight: 700;
                    text-transform: uppercase;
                    width: 90px;
                    text-align: center;
                    outline: none;
                }
                .cat-remove-btn {
                    background: none;
                    border: none;
                    color: var(--accent-rose);
                    cursor: pointer;
                    font-size: 12px;
                    padding: 0;
                    line-height: 1;
                    opacity: 0.6;
                    transition: opacity 0.15s;
                }
                .cat-remove-btn:hover { opacity: 1; }
                .cat-label {
                    cursor: pointer;
                    padding: 2px 4px;
                    border-radius: 3px;
                    transition: background 0.15s;
                    white-space: nowrap;
                }
                .cat-label:hover {
                    background: rgba(255,255,255,0.08);
                    text-decoration: underline;
                }
                .matrix-date {
                    font-family: 'Monaco', monospace;
                    font-size: 11px;
                    color: var(--text-muted);
                    padding: 6px;
                    white-space: nowrap;
                }
                .matrix-cell {
                    width: 60px;
                    height: 44px;
                    border-radius: 8px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    position: relative;
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                :global(.dark) .matrix-cell {
                    border: 1px solid rgba(255, 255, 255, 0.05);
                }
                .matrix-cell:hover {
                    opacity: 0.8;
                    transform: scale(1.05);
                }
                .add-cat-btn {
                    background: rgba(255,255,255,0.06);
                    border: 1px dashed rgba(255,255,255,0.2);
                    color: var(--text-secondary);
                    border-radius: 6px;
                    padding: 4px 10px;
                    font-size: 12px;
                    cursor: pointer;
                    margin-top: 6px;
                    transition: all 0.15s;
                    white-space: nowrap;
                }
                .add-cat-btn:hover {
                    border-color: var(--accent-primary);
                    color: var(--accent-primary);
                    background: rgba(var(--accent-primary-rgb, 246,126,235), 0.08);
                }
                .add-cat-input {
                    background: var(--bg-tertiary);
                    border: 1px solid var(--accent-primary);
                    color: var(--text-primary);
                    border-radius: 4px;
                    padding: 3px 8px;
                    font-size: 11px;
                    width: 90px;
                    text-align: center;
                    outline: none;
                    margin-top: 6px;
                }
                .add-col-th {
                    vertical-align: middle;
                    padding: 4px;
                }
            `}</style>
            <table className="matrix-table">
                <thead>
                    <tr>
                        <th className="matrix-header">Date</th>
                        {categories.map((cat, idx) => (
                            <th key={cat} className="matrix-header">
                                <div className="cat-header-group">
                                    {editingIndex === idx ? (
                                        <input
                                            className="cat-edit-input"
                                            value={editingValue}
                                            autoFocus
                                            onChange={e => setEditingValue(e.target.value)}
                                            onBlur={commitEditCat}
                                            onKeyDown={handleEditKeyDown}
                                        />
                                    ) : (
                                        <>
                                            <span
                                                className="cat-label"
                                                title="Click to rename"
                                                onClick={() => startEditCat(idx)}
                                            >
                                                {cat}
                                            </span>
                                            <button
                                                className="cat-remove-btn"
                                                title="Remove column"
                                                onClick={() => removeCat(idx)}
                                            >✕</button>
                                        </>
                                    )}
                                </div>
                            </th>
                        ))}
                        <th className="add-col-th">
                            {showAddInput ? (
                                <input
                                    className="add-cat-input"
                                    placeholder="Type & Enter"
                                    value={newCatInput}
                                    autoFocus
                                    onChange={e => setNewCatInput(e.target.value)}
                                    onBlur={addCategory}
                                    onKeyDown={handleAddKeyDown}
                                />
                            ) : (
                                <button
                                    className="add-cat-btn"
                                    onClick={() => setShowAddInput(true)}
                                    title="Add new category"
                                >
                                    + Add
                                </button>
                            )}
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {days.map(date => (
                        <tr key={date}>
                            <td className="matrix-date">{date}</td>
                            {categories.map(cat => (
                                <td
                                    key={`${date}-${cat}`}
                                    className="matrix-cell"
                                    style={{ backgroundColor: STATUS_COLORS[getStatus(date, cat)] }}
                                    onClick={() => handleCellClick(date, cat)}
                                    title={`${date} - ${cat}: ${getStatus(date, cat)}`}
                                />
                            ))}
                            <td />
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
