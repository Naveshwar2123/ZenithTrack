'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Mail, Lock, Eye, EyeOff, User } from 'lucide-react';

export default function RegisterPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await register(name, email, password);
            router.push('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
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
                    Start your productivity journey
                </p>
            </div>

            {/* Register Card */}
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

                <form onSubmit={handleSubmit}>
                    {/* Name Input */}
                    <div style={{ marginBottom: '16px', position: 'relative' }}>
                        <User color="#9ca3af" size={20} style={{ position: 'absolute', left: '16px', top: '14px' }} />
                        <input
                            type="text"
                            placeholder="Full Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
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
                            onBlur={(e) => { if (!name) e.target.style.borderColor = '#e5e7eb'; }}
                        />
                    </div>

                    {/* Email Input */}
                    <div style={{ marginBottom: '16px', position: 'relative' }}>
                        <Mail color="#9ca3af" size={20} style={{ position: 'absolute', left: '16px', top: '14px' }} />
                        <input
                            type="email"
                            placeholder="Email"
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

                    {/* Password Input */}
                    <div style={{ marginBottom: '24px', position: 'relative' }}>
                        <Lock color="#9ca3af" size={20} style={{ position: 'absolute', left: '16px', top: '14px' }} />
                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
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
                            onBlur={(e) => { if (!password) e.target.style.borderColor = '#e5e7eb'; }}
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

                    {/* Register Button */}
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
                            marginBottom: '20px',
                            transition: 'background-color 0.2s'
                        }}
                        onMouseOver={(e) => !loading && (e.currentTarget.style.backgroundColor = '#16a34a')}
                        onMouseOut={(e) => !loading && (e.currentTarget.style.backgroundColor = '#22c55e')}
                    >
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>

                    {/* Divider */}
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
                        <div style={{ flex: 1, height: '1px', backgroundColor: '#e5e7eb' }}></div>
                        <span style={{ padding: '0 16px', color: '#9ca3af', fontSize: '14px' }}>or</span>
                        <div style={{ flex: 1, height: '1px', backgroundColor: '#e5e7eb' }}></div>
                    </div>

                    {/* Login Link */}
                    <div style={{ textAlign: 'center' }}>
                        <span style={{ color: '#6b7280', fontSize: '14px' }}>Already have an account? </span>
                        <Link href="/login" style={{ color: '#3b82f6', fontSize: '14px', fontWeight: '500', textDecoration: 'none' }} onMouseOver={(e) => e.currentTarget.style.textDecoration = 'underline'} onMouseOut={(e) => e.currentTarget.style.textDecoration = 'none'}>
                            Log In
                        </Link>
                    </div>
                </form>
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
