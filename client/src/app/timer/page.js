'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { Play, Pause, Square, RotateCcw, Timer as TimerIcon, Save, TrendingUp, BookOpen } from 'lucide-react';

const API = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api') + '/study-sessions';
const getToken = () => typeof window !== 'undefined' ? localStorage.getItem('zenith_token') : null;

function formatDuration(secs) {
    const h = Math.floor(secs / 3600).toString().padStart(2, '0');
    const m = Math.floor((secs % 3600) / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
}

function todayStr() {
    return new Date().toISOString().split('T')[0];
}

function getCurrentWeek() {
    const today = new Date();
    // getDay() gives 0 for Sun, 1 for Mon. We want Mon=0, Sun=6
    const dayOfWeek = today.getDay() === 0 ? 6 : today.getDay() - 1;
    const monday = new Date(today);
    monday.setDate(today.getDate() - dayOfWeek);
    
    const days = [];
    for (let i = 0; i < 7; i++) {
        const d = new Date(monday);
        d.setDate(monday.getDate() + i);
        days.push({
            date: d.toISOString().split('T')[0],
            label: d.toLocaleDateString('en-US', { weekday: 'short' })
        });
    }
    return days;
}

export default function TimerPage() {
    const [sessions, setSessions] = useState([]);
    const [label, setLabel] = useState('');
    const [elapsed, setElapsed] = useState(0);
    const [running, setRunning] = useState(false);
    const [saving, setSaving] = useState(false);
    const intervalRef = useRef(null);

    const fetchSessions = useCallback(async () => {
        try {
            const res = await axios.get(API, {
                headers: { Authorization: `Bearer ${getToken()}` }
            });
            setSessions(res.data);
        } catch (e) {
            console.error('Failed to load sessions', e);
        }
    }, []);

    useEffect(() => {
        fetchSessions();
    }, [fetchSessions]);

    useEffect(() => {
        if (running) {
            intervalRef.current = setInterval(() => setElapsed(e => e + 1), 1000);
        } else {
            clearInterval(intervalRef.current);
        }
        return () => clearInterval(intervalRef.current);
    }, [running]);

    const handleStart = () => setRunning(true);
    const handlePause = () => setRunning(false);
    const handleReset = () => {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        setRunning(false);
        setElapsed(0);
    };

    const handleStop = async () => {
        if (elapsed === 0) return;
        setRunning(false);
        setSaving(true);
        try {
            await axios.post(API, {
                label: label.trim() || 'Study Session',
                duration: elapsed,
                date: todayStr()
            }, { headers: { Authorization: `Bearer ${getToken()}` } });
            await fetchSessions();
            setElapsed(0);
            setLabel('');
        } catch (e) {
            console.error('Failed to save session', e);
        }
        setSaving(false);
    };

    // Today's sessions
    const todaySessions = sessions.filter(s => s.date === todayStr());
    const todayTotal = todaySessions.reduce((sum, s) => sum + s.duration, 0);

    // Current week chart data
    const last7 = getCurrentWeek();
    const chartData = last7.map(day => {
        const dayTotal = sessions
            .filter(s => s.date === day.date)
            .reduce((sum, s) => sum + s.duration, 0);
        return { day: day.label, hours: parseFloat((dayTotal / 3600).toFixed(2)), date: day.date };
    });

    const isToday = (date) => date === todayStr();

    return (
        <div className="page-content">
            <style>{`
                .timer-page { max-width: 860px; margin: 0 auto; }
                .timer-clock {
                    font-size: 72px;
                    font-weight: 800;
                    font-family: 'Monaco', 'Courier New', monospace;
                    letter-spacing: 6px;
                    text-align: center;
                    padding: 32px 0 24px;
                    background: linear-gradient(135deg, var(--accent-sunset), var(--accent-emerald));
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    line-height: 1;
                }
                .timer-label-input {
                    width: 100%;
                    background: var(--bg-tertiary);
                    border: 1px solid var(--border-color);
                    color: var(--text-primary);
                    border-radius: 8px;
                    padding: 12px 16px;
                    font-size: 15px;
                    outline: none;
                    margin-bottom: 24px;
                    transition: border-color 0.2s;
                    box-sizing: border-box;
                }
                .timer-label-input:focus { border-color: var(--accent-primary); }
                .timer-label-input::placeholder { color: var(--text-muted); }
                .timer-btn-row {
                    display: flex;
                    gap: 12px;
                    justify-content: center;
                    margin-bottom: 28px;
                }
                .timer-btn {
                    padding: 12px 28px;
                    border-radius: 10px;
                    font-size: 15px;
                    font-weight: 700;
                    cursor: pointer;
                    border: none;
                    transition: all 0.2s ease;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .timer-btn:hover { transform: translateY(-2px); opacity: 0.9; }
                .timer-btn:active { transform: translateY(0); }
                .btn-start { background: var(--accent-emerald); color: #fff; }
                .btn-pause { background: #f5c518; color: #111; }
                .btn-stop  { background: var(--accent-primary); color: #fff; }
                .btn-reset { background: var(--bg-tertiary); color: var(--text-secondary); border: 1px solid var(--border-color); }
                .btn-disabled { opacity: 0.4; cursor: not-allowed; transform: none !important; }
                .today-total {
                    text-align: center;
                    font-size: 13px;
                    color: var(--text-muted);
                    margin-bottom: 8px;
                }
                .today-total span {
                    color: var(--accent-emerald);
                    font-weight: 700;
                    font-size: 15px;
                }
                .session-list { margin-top: 8px; }
                .session-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 10px 14px;
                    background: var(--bg-tertiary);
                    border-radius: 8px;
                    margin-bottom: 8px;
                    border: 1px solid var(--border-color);
                    font-size: 14px;
                }
                .session-label { color: var(--text-primary); font-weight: 500; }
                .session-dur { color: var(--accent-emerald); font-family: monospace; font-weight: 700; font-size: 13px; }
                .session-time { color: var(--text-muted); font-size: 12px; margin-top: 2px; }
                .chart-tooltip {
                    background: var(--bg-secondary);
                    border: 1px solid var(--border-color);
                    border-radius: 8px;
                    padding: 10px 14px;
                    font-size: 13px;
                    color: var(--text-primary);
                }
                .saving-badge {
                    text-align: center;
                    font-size: 13px;
                    color: var(--text-muted);
                    margin-bottom: 8px;
                    animation: pulse 1s infinite;
                }
                @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
            `}</style>

            <div className="timer-page">
                <header className="mb-8">
                    <button
                        onClick={() => window.location.href = '/dashboard'}
                        style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', marginBottom: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px' }}
                    >
                        ← Back to Command Center
                    </button>
                    <h1 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <TimerIcon size={28} style={{ color: 'var(--accent-sunset)' }} /> Focus Timer
                    </h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Track your study sessions and visualize your daily progress.</p>
                </header>

                {/* Timer Card */}
                <div className="glass-card" style={{ padding: '32px', marginBottom: '24px' }}>
                    <input
                        className="timer-label-input"
                        placeholder="What are you studying? (e.g. DSA, Development, AI/ML...)"
                        value={label}
                        onChange={e => setLabel(e.target.value)}
                        disabled={running}
                    />

                    <div className="timer-clock">{formatDuration(elapsed)}</div>

                    {saving && <div className="saving-badge" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}><Save size={14} /> Saving session...</div>}

                    <div className="timer-btn-row">
                        {!running ? (
                            <button className="timer-btn btn-start" onClick={handleStart}>
                                <Play size={16} fill="currentColor" /> {elapsed > 0 ? 'Resume' : 'Start'}
                            </button>
                        ) : (
                            <button className="timer-btn btn-pause" onClick={handlePause}>
                                <Pause size={16} fill="currentColor" /> Pause
                            </button>
                        )}
                        <button
                            className={`timer-btn btn-stop ${elapsed === 0 ? 'btn-disabled' : ''}`}
                            onClick={handleStop}
                            disabled={elapsed === 0 || saving}
                        >
                            <Square size={16} fill="currentColor" /> Stop & Save
                        </button>
                        <button
                            className={`timer-btn btn-reset ${!running && elapsed === 0 ? 'btn-disabled' : ''}`}
                            onClick={handleReset}
                            disabled={!running && elapsed === 0}
                        >
                            <RotateCcw size={16} /> Reset
                        </button>
                    </div>

                    {/* Today summary */}
                    <div className="today-total">
                        Today's total: <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{formatDuration(todayTotal + elapsed)}</span>
                        &nbsp;·&nbsp; {todaySessions.length} session{todaySessions.length !== 1 ? 's' : ''}
                    </div>

                    {todaySessions.length > 0 && (
                        <div className="session-list">
                            <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>
                                Today's Sessions
                            </div>
                            {todaySessions.map(s => (
                                <div key={s._id} className="session-item">
                                    <div>
                                        <div className="session-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><BookOpen size={14} /> {s.label}</div>
                                        <div className="session-time">
                                            {new Date(s.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </div>
                                    <div className="session-dur">{formatDuration(s.duration)}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* 7-day Chart */}
                <div className="glass-card" style={{ padding: '28px' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}><TrendingUp size={18} className="text-accent-emerald" /> Study Hours — This Week</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '24px' }}>
                        Total hours studied per day. Click Stop & Save to record each session.
                    </p>
                    <ResponsiveContainer width="100%" height={240}>
                        <BarChart data={chartData} barSize={36} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                            <XAxis dataKey="day" tick={{ fill: 'var(--text-muted)', fontSize: 13 }} axisLine={false} tickLine={false} />
                            <YAxis
                                tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
                                axisLine={false}
                                domain={[0, 18]}
                                ticks={[0, 3, 6, 9, 12, 15, 18]}
                            />
                            <Tooltip
                                content={({ active, payload, label: lbl }) => {
                                    if (active && payload && payload.length) {
                                        return (
                                            <div className="chart-tooltip">
                                                <div style={{ fontWeight: 700, marginBottom: 4 }}>{lbl}</div>
                                                <div style={{ color: 'var(--accent-emerald)' }}>{payload[0].value} hrs</div>
                                            </div>
                                        );
                                    }
                                    return null;
                                }}
                            />
                            <Bar dataKey="hours" radius={[6, 6, 0, 0]} minPointSize={4}>
                                {chartData.map((entry, i) => (
                                    <Cell
                                        key={i}
                                        fill={isToday(entry.date)
                                            ? 'var(--accent-primary)'
                                            : entry.hours > 0
                                                ? 'var(--accent-emerald)'
                                                : 'rgba(255,255,255,0.06)'}
                                    />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                    <div style={{ display: 'flex', gap: '16px', marginTop: '16px', fontSize: '12px', color: 'var(--text-muted)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <div style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--accent-primary)' }} />
                            Today
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <div style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--accent-emerald)' }} />
                            Past days
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
