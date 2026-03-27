'use client';

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function ConsistencyChart({ logs }) {
    // Process logs for the CURRENT month only (1st → today)
    const data = [];
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const todayDate = today.getDate();

    for (let currentDay = 1; currentDay <= todayDate; currentDay++) {
        const currentDate = new Date(year, month, currentDay);
        // Correct for timezone offset to get YYYY-MM-DD reliably
        const offset = currentDate.getTimezoneOffset();
        const localDate = new Date(currentDate.getTime() - (offset*60*1000));
        const dateStr = localDate.toISOString().split('T')[0];

        const log = logs.find(l => l.date === dateStr);
        let score = 0;

        if (log) {
            const values = Object.values(log.metrics);
            const validTasks = values.filter(v => v !== 'No Tasks').length;
            let completed = 0;
            let partial = 0;

            values.forEach(v => {
                if (v === 'Complete') completed++;
                if (v === 'Partial') partial++;
            });

            // Complete = 100%, Partial = 50%
            score = validTasks > 0 ? ((completed * 1) + (partial * 0.5)) / validTasks * 100 : 0;
        }

        const monthStr = currentDate.toLocaleDateString('en-US', { month: 'short' });
        
        let displayDate = currentDay.toString();
        // Show month name on the very first point of the month
        if (currentDay === 1) {
            displayDate = `${monthStr} ${currentDay}`;
        }

        data.push({
            date: displayDate,
            score: parseFloat(score.toFixed(1))
        });
    }

    return (
        <div className="glass-card" style={{ padding: '24px', marginBottom: '24px', height: '350px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '20px', color: 'var(--text-primary)' }}>
                Velocity Analytics (Current Month)
            </h3>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6C63FF" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#6C63FF" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.06)" />
                    <XAxis
                        dataKey="date"
                        stroke="var(--text-muted)"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        stroke="var(--text-muted)"
                        fontSize={11}
                        tickLine={false}
                        axisLine={false}
                        domain={[0, 100]}
                        unit="%"
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border-color)',
                            borderRadius: '8px',
                            color: 'var(--text-primary)'
                        }}
                        itemStyle={{ color: '#6C63FF' }}
                    />
                    <Area
                        type="monotone"
                        dataKey="score"
                        stroke="#6C63FF"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorScore)"
                        activeDot={{ r: 6, strokeWidth: 0, fill: '#fff' }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
