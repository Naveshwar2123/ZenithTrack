'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, Eye, EyeOff, ShieldCheck } from 'lucide-react';

export default function ForgotPasswordPage() {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSendOTP = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setLoading(true);
        try {
            const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const res = await fetch(`${API_BASE}/auth/forgot-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message);
            setMessage(data.message);
            setStep(2);
        } catch (err) {
            setError(err.message || 'Failed to send OTP.');
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setLoading(true);
        try {
            const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
            const res = await fetch(`${API_BASE}/auth/reset-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, otp, newPassword })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message);
            setMessage('Password reset successful! Redirecting to login...');
            setTimeout(() => router.push('/login'), 2000);
        } catch (err) {
            setError(err.message || 'Failed to reset password.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#f9fafb',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: '"Inter", sans-serif',
            padding: '20px'
        }}>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <h1 style={{ color: '#3b82f6', fontSize: '36px', fontWeight: '800', marginBottom: '8px', letterSpacing: '-0.5px' }}>
                    ZenithTrack
                </h1>
                <p style={{ color: '#6b7280', fontSize: '16px' }}>
                    Recover your account
                </p>
            </div>

            {/* Card */}
            <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '12px',
                padding: '40px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.05), 0 1px 3px rgba(0,0,0,0.05)',
                width: '100%',
                maxWidth: '440px'
            }}>
                {error && (
                    <div style={{
                        backgroundColor: '#fef2f2',
                        color: '#ef4444',
                        padding: '12px',
                        borderRadius: '8px',
                        marginBottom: '20px',
                        fontSize: '14px',
                        textAlign: 'center',
                        border: '1px solid #fca5a5'
                    }}>
                        {error}
                    </div>
                )}

                {message && (
                    <div style={{
                        backgroundColor: '#f0fdf4',
                        color: '#16a34a',
                        padding: '12px',
                        borderRadius: '8px',
                        marginBottom: '20px',
                        fontSize: '14px',
                        textAlign: 'center',
                        border: '1px solid #86efac'
                    }}>
                        {message}
                    </div>
                )}

                {step === 1 ? (
                    <form onSubmit={handleSendOTP}>
                        {/* Email Input */}
                        <div style={{ marginBottom: '24px', position: 'relative' }}>
                            <Mail color="#9ca3af" size={20} style={{ position: 'absolute', left: '16px', top: '14px' }} />
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                style={{
                                    width: '100%',
                                    padding: '14px 16px 14px 48px',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    backgroundColor: '#f9fafb',
                                    fontSize: '15px',
                                    color: '#111827',
                                    outline: 'none',
                                    transition: 'border-color 0.2s',
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                onBlur={(e) => { if (!email) e.target.style.borderColor = '#e5e7eb'; }}
                            />
                        </div>

                        {/* Send OTP Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                width: '100%',
                                backgroundColor: '#3b82f6',
                                color: '#ffffff',
                                padding: '14px',
                                borderRadius: '8px',
                                fontWeight: '600',
                                fontSize: '16px',
                                border: 'none',
                                cursor: loading ? 'not-allowed' : 'pointer',
                                opacity: loading ? 0.8 : 1,
                                marginBottom: '24px',
                                transition: 'background-color 0.2s'
                            }}
                            onMouseOver={(e) => !loading && (e.currentTarget.style.backgroundColor = '#2563eb')}
                            onMouseOut={(e) => !loading && (e.currentTarget.style.backgroundColor = '#3b82f6')}
                        >
                            {loading ? 'Sending OTP...' : 'Send OTP code'}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleResetPassword}>
                        {/* OTP Input */}
                        <div style={{ marginBottom: '16px', position: 'relative' }}>
                            <ShieldCheck color="#9ca3af" size={20} style={{ position: 'absolute', left: '16px', top: '14px' }} />
                            <input
                                type="text"
                                placeholder="Enter 6-digit OTP code"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                required
                                style={{
                                    width: '100%',
                                    padding: '14px 16px 14px 48px',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    backgroundColor: '#f9fafb',
                                    fontSize: '15px',
                                    color: '#111827',
                                    outline: 'none',
                                    transition: 'border-color 0.2s',
                                    letterSpacing: '2px',
                                    textAlign: 'center'
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                onBlur={(e) => { if (!otp) e.target.style.borderColor = '#e5e7eb'; }}
                            />
                        </div>

                        {/* New Password Input */}
                        <div style={{ marginBottom: '24px', position: 'relative' }}>
                            <Lock color="#9ca3af" size={20} style={{ position: 'absolute', left: '16px', top: '14px' }} />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="New Password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                required
                                style={{
                                    width: '100%',
                                    padding: '14px 48px 14px 48px',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    backgroundColor: '#f9fafb',
                                    fontSize: '15px',
                                    color: '#111827',
                                    outline: 'none',
                                    transition: 'border-color 0.2s',
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                onBlur={(e) => { if (!newPassword) e.target.style.borderColor = '#e5e7eb'; }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: 'absolute',
                                    right: '16px',
                                    top: '14px',
                                    background: 'transparent',
                                    border: 'none',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                {showPassword ? <EyeOff color="#9ca3af" size={20} /> : <Eye color="#9ca3af" size={20} />}
                            </button>
                        </div>

                        {/* Reset Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                width: '100%',
                                backgroundColor: '#22c55e',
                                color: '#ffffff',
                                padding: '14px',
                                borderRadius: '8px',
                                fontWeight: '600',
                                fontSize: '16px',
                                border: 'none',
                                cursor: loading ? 'not-allowed' : 'pointer',
                                opacity: loading ? 0.8 : 1,
                                marginBottom: '24px',
                                transition: 'background-color 0.2s'
                            }}
                            onMouseOver={(e) => !loading && (e.currentTarget.style.backgroundColor = '#16a34a')}
                            onMouseOut={(e) => !loading && (e.currentTarget.style.backgroundColor = '#22c55e')}
                        >
                            {loading ? 'Resetting...' : 'Update Password'}
                        </button>
                    </form>
                )}

                {/* Divider */}
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
                    <div style={{ flex: 1, height: '1px', backgroundColor: '#e5e7eb' }}></div>
                    <span style={{ padding: '0 16px', color: '#9ca3af', fontSize: '14px' }}>or</span>
                    <div style={{ flex: 1, height: '1px', backgroundColor: '#e5e7eb' }}></div>
                </div>

                {/* Back to Login Link */}
                <div style={{ textAlign: 'center' }}>
                    <span style={{ color: '#6b7280', fontSize: '14px' }}>Remember your password? </span>
                    <Link href="/login" style={{ color: '#3b82f6', fontSize: '14px', fontWeight: '500', textDecoration: 'none' }} onMouseOver={(e) => e.currentTarget.style.textDecoration = 'underline'} onMouseOut={(e) => e.currentTarget.style.textDecoration = 'none'}>
                        Log In
                    </Link>
                </div>
            </div>

            {/* Footer */}
            <div style={{ textAlign: 'center', marginTop: '32px' }}>
                <p style={{ color: '#6b7280', fontSize: '13px', marginBottom: '8px' }}>
                    ZenithTrack - Organize your productivity
                </p>
                <Link href="/team" style={{ color: '#3b82f6', fontSize: '14px', fontWeight: '500', textDecoration: 'none' }} onMouseOver={(e) => e.currentTarget.style.textDecoration = 'underline'} onMouseOut={(e) => e.currentTarget.style.textDecoration = 'none'}>
                    Meet the Developers
                </Link>
            </div>
        </div>
    );
}
