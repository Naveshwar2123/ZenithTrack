'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { authAPI } from '@/lib/api';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [step, setStep] = useState(1); // 1=email, 2=otp, 3=reset-password(optional)
    const [mode, setMode] = useState('login'); // 'login' or 'reset'
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const [darkMode, setDarkMode] = useState(true);
    const [cooldown, setCooldown] = useState(0);
    const { loginWithOtp } = useAuth();
    const router = useRouter();

    // Cooldown timer for resend
    useEffect(() => {
        if (cooldown <= 0) return;
        const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
        return () => clearTimeout(timer);
    }, [cooldown]);

    const handleSendOtp = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);
        try {
            await authAPI.forgotPassword({ email });
            setSuccess('OTP sent to your email! Check your inbox.');
            setStep(2);
            setCooldown(60);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to send OTP. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleResendOtp = async () => {
        if (cooldown > 0) return;
        setError('');
        setSuccess('');
        setLoading(true);
        try {
            await authAPI.forgotPassword({ email });
            setSuccess('New OTP sent to your email!');
            setCooldown(60);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to resend OTP.');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyAndLogin = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);
        try {
            await loginWithOtp(email, otp);
            router.push('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid OTP. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        if (newPassword.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }
        setLoading(true);
        try {
            await authAPI.resetPassword({ email, otp, newPassword });
            setSuccess('Password reset successfully! Redirecting to login...');
            setTimeout(() => router.push('/login'), 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Password reset failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Generate ring bars (same as login page)
    const spans = Array.from({ length: 50 }, (_, i) => {
        const rotation = i * (360 / 50);
        const delay = i * (3 / 50);
        return (
            <span
                key={i}
                className="ring-bar"
                style={{
                    transform: `scale(2.2) rotate(${rotation}deg)`,
                    animationDelay: `${delay}s`,
                }}
            />
        );
    });

    return (
        <div className={`login-container ${darkMode ? 'dark' : 'light'}`}>
            {/* Dark/Light mode toggle */}
            <button
                className="theme-toggle"
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Toggle theme"
            >
                {darkMode ? '☀️' : '🌙'}
            </button>

            <div className="ring-wrapper">
                <div className="login-box">
                    <h2>{step === 3 ? 'Reset Password' : 'Forgot Password'}</h2>

                    {error && (
                        <div className="login-error">
                            ⚠️ {error}
                        </div>
                    )}

                    {success && (
                        <div className="login-success">
                            ✅ {success}
                        </div>
                    )}

                    {/* STEP 1: Enter Email */}
                    {step === 1 && (
                        <form onSubmit={handleSendOtp}>
                            <p className="step-info">Enter your registered email to receive a one-time password.</p>
                            <div className="input-box">
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <label>Email</label>
                            </div>
                            <button type="submit" className="login-btn" disabled={loading}>
                                {loading ? 'Sending...' : 'Send OTP'}
                            </button>
                            <div className="signup-link">
                                <Link href="/login">← Back to Login</Link>
                            </div>
                        </form>
                    )}

                    {/* STEP 2: Enter OTP */}
                    {step === 2 && (
                        <form onSubmit={mode === 'login' ? handleVerifyAndLogin : (e) => { e.preventDefault(); setStep(3); }}>
                            <p className="step-info">Enter the 6-digit OTP sent to <strong>{email}</strong></p>
                            <div className="otp-input-container">
                                <input
                                    type="text"
                                    className="otp-input"
                                    maxLength={6}
                                    required
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                    placeholder="● ● ● ● ● ●"
                                    autoFocus
                                />
                            </div>

                            {/* Mode toggle */}
                            <div className="mode-toggle">
                                <button
                                    type="button"
                                    className={`mode-btn ${mode === 'login' ? 'active' : ''}`}
                                    onClick={() => setMode('login')}
                                >
                                    Login with OTP
                                </button>
                                <button
                                    type="button"
                                    className={`mode-btn ${mode === 'reset' ? 'active' : ''}`}
                                    onClick={() => setMode('reset')}
                                >
                                    Reset Password
                                </button>
                            </div>

                            <button type="submit" className="login-btn" disabled={loading || otp.length !== 6}>
                                {loading ? 'Verifying...' : mode === 'login' ? 'Verify & Login' : 'Next →'}
                            </button>

                            <div className="resend-row">
                                <button
                                    type="button"
                                    className="resend-btn"
                                    onClick={handleResendOtp}
                                    disabled={cooldown > 0 || loading}
                                >
                                    {cooldown > 0 ? `Resend OTP in ${cooldown}s` : 'Resend OTP'}
                                </button>
                            </div>

                            <div className="signup-link">
                                <Link href="/login">← Back to Login</Link>
                            </div>
                        </form>
                    )}

                    {/* STEP 3: Set New Password */}
                    {step === 3 && (
                        <form onSubmit={handleResetPassword}>
                            <p className="step-info">Set a new password for your account.</p>
                            <div className="input-box">
                                <input
                                    type="password"
                                    required
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    minLength={6}
                                />
                                <label>New Password</label>
                            </div>
                            <button type="submit" className="login-btn" disabled={loading}>
                                {loading ? 'Resetting...' : 'Reset Password'}
                            </button>
                            <div className="signup-link">
                                <button type="button" className="back-link" onClick={() => setStep(2)}>← Back</button>
                            </div>
                        </form>
                    )}
                </div>

                {spans}
            </div>

            <style jsx global>{`
                @import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;500&display=swap");

                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
            `}</style>

            <style jsx>{`
                .login-container {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100vw;
                    height: 100vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-family: "Poppins", sans-serif;
                    overflow: hidden;
                    transition: background 0.5s ease;
                }

                .login-container.dark {
                    background: #0c0c0c;
                }

                .login-container.light {
                    background: #f0f2f5;
                }

                .theme-toggle {
                    position: fixed;
                    top: 24px;
                    right: 24px;
                    z-index: 10;
                    width: 48px;
                    height: 48px;
                    border-radius: 50%;
                    border: 2px solid rgba(108, 99, 255, 0.3);
                    cursor: pointer;
                    font-size: 22px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.3s ease;
                }

                .dark .theme-toggle {
                    background: rgba(255, 255, 255, 0.05);
                }

                .light .theme-toggle {
                    background: rgba(0, 0, 0, 0.05);
                    border-color: rgba(108, 99, 255, 0.4);
                }

                .theme-toggle:hover {
                    transform: scale(1.1) rotate(20deg);
                    border-color: #6C63FF;
                    box-shadow: 0 0 20px rgba(108, 99, 255, 0.3);
                }

                .ring-wrapper {
                    position: relative;
                    width: 256px;
                    height: 256px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }

                .ring-wrapper :global(.ring-bar) {
                    position: absolute;
                    left: 0;
                    width: 32px;
                    height: 6px;
                    border-radius: 8px;
                    transform-origin: 128px;
                    animation: animateBlink 3s linear infinite;
                    transition: background 0.5s ease;
                }

                .dark .ring-wrapper :global(.ring-bar) {
                    background: #2c4766;
                }

                .light .ring-wrapper :global(.ring-bar) {
                    background: #c8d0da;
                }

                @keyframes animateBlink {
                    0% {
                        background: #6C63FF;
                    }
                    25% {
                        background: inherit;
                    }
                }

                .login-box {
                    position: absolute;
                    width: 420px;
                    z-index: 1;
                }

                .login-box form {
                    width: 100%;
                    padding: 0 50px;
                }

                h2 {
                    font-size: 1.8em;
                    color: #6C63FF;
                    text-align: center;
                    margin-bottom: 4px;
                }

                .step-info {
                    text-align: center;
                    font-size: 0.82em;
                    margin: 8px 0 18px;
                    line-height: 1.5;
                }

                .dark .step-info {
                    color: #aaa;
                }

                .light .step-info {
                    color: #666;
                }

                .step-info strong {
                    color: #6C63FF;
                }

                .login-error {
                    text-align: center;
                    color: #ff4444;
                    font-size: 0.82em;
                    margin: 8px 50px;
                    padding: 8px 12px;
                    background: rgba(255, 68, 68, 0.1);
                    border: 1px solid rgba(255, 68, 68, 0.3);
                    border-radius: 8px;
                }

                .login-success {
                    text-align: center;
                    color: #44cc66;
                    font-size: 0.82em;
                    margin: 8px 50px;
                    padding: 8px 12px;
                    background: rgba(68, 204, 102, 0.1);
                    border: 1px solid rgba(68, 204, 102, 0.3);
                    border-radius: 8px;
                }

                .input-box {
                    position: relative;
                    margin: 25px 0;
                }

                .input-box input {
                    width: 100%;
                    height: 50px;
                    background: transparent;
                    outline: none;
                    border-radius: 40px;
                    font-size: 1em;
                    padding: 0 20px;
                    transition: 0.5s;
                    font-family: "Poppins", sans-serif;
                }

                .dark .input-box input {
                    border: 2px solid #2c4766;
                    color: #fff;
                }

                .light .input-box input {
                    border: 2px solid #bcc3ce;
                    color: #1a1a2e;
                }

                .input-box input:focus,
                .input-box input:valid {
                    border-color: #6C63FF;
                }

                .input-box label {
                    position: absolute;
                    top: 50%;
                    left: 20px;
                    transform: translateY(-50%);
                    font-size: 1em;
                    pointer-events: none;
                    transition: 0.5s ease;
                }

                .dark .input-box label {
                    color: #fff;
                }

                .light .input-box label {
                    color: #555;
                }

                .input-box input:focus ~ label,
                .input-box input:valid ~ label {
                    top: 1px;
                    font-size: 0.8em;
                    padding: 0 6px;
                    color: #6C63FF;
                }

                .dark .input-box input:focus ~ label,
                .dark .input-box input:valid ~ label {
                    background-color: #0c0c0c;
                }

                .light .input-box input:focus ~ label,
                .light .input-box input:valid ~ label {
                    background-color: #f0f2f5;
                }

                /* OTP Input */
                .otp-input-container {
                    text-align: center;
                    margin: 20px 0;
                }

                .otp-input {
                    width: 200px;
                    height: 56px;
                    text-align: center;
                    font-size: 1.8em;
                    font-weight: 600;
                    letter-spacing: 12px;
                    background: transparent;
                    border-radius: 14px;
                    border: 2px solid #2c4766;
                    outline: none;
                    font-family: "Poppins", sans-serif;
                    transition: all 0.3s ease;
                }

                .dark .otp-input {
                    color: #6C63FF;
                    border-color: #2c4766;
                }

                .light .otp-input {
                    color: #6C63FF;
                    border-color: #bcc3ce;
                }

                .otp-input:focus {
                    border-color: #6C63FF;
                    box-shadow: 0 0 20px rgba(108, 99, 255, 0.15);
                }

                .otp-input::placeholder {
                    font-size: 0.6em;
                    letter-spacing: 6px;
                    opacity: 0.3;
                }

                /* Mode toggle */
                .mode-toggle {
                    display: flex;
                    gap: 8px;
                    margin: 16px 0;
                    border-radius: 12px;
                    padding: 4px;
                    transition: background 0.3s;
                }

                .dark .mode-toggle {
                    background: rgba(255, 255, 255, 0.05);
                }

                .light .mode-toggle {
                    background: rgba(0, 0, 0, 0.05);
                }

                .mode-btn {
                    flex: 1;
                    padding: 8px 12px;
                    border: none;
                    border-radius: 10px;
                    cursor: pointer;
                    font-size: 0.78em;
                    font-weight: 500;
                    font-family: "Poppins", sans-serif;
                    transition: all 0.3s ease;
                    background: transparent;
                }

                .dark .mode-btn {
                    color: #888;
                }

                .light .mode-btn {
                    color: #777;
                }

                .mode-btn.active {
                    background: #6C63FF;
                    color: #fff;
                    box-shadow: 0 2px 10px rgba(108, 99, 255, 0.3);
                }

                .mode-btn:hover:not(.active) {
                    color: #6C63FF;
                }

                /* Buttons */
                .login-btn {
                    width: 100%;
                    height: 45px;
                    border-radius: 45px;
                    background: #6C63FF;
                    border: none;
                    outline: none;
                    cursor: pointer;
                    font-size: 1em;
                    color: #fff;
                    font-weight: 600;
                    font-family: "Poppins", sans-serif;
                    transition: 0.3s;
                }

                .login-btn:hover {
                    background: #5A52E0;
                    transform: scale(1.02);
                }

                .login-btn:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                    transform: none;
                }

                .resend-row {
                    text-align: center;
                    margin: 14px 0 4px;
                }

                .resend-btn {
                    background: none;
                    border: none;
                    cursor: pointer;
                    font-size: 0.82em;
                    font-family: "Poppins", sans-serif;
                    transition: color 0.3s;
                }

                .dark .resend-btn {
                    color: #888;
                }

                .light .resend-btn {
                    color: #777;
                }

                .resend-btn:hover:not(:disabled) {
                    color: #6C63FF;
                    text-decoration: underline;
                }

                .resend-btn:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }

                .signup-link {
                    margin: 16px 0 10px;
                    text-align: center;
                }

                .signup-link :global(a) {
                    font-size: 0.9em;
                    color: #6C63FF;
                    text-decoration: none;
                    font-weight: 500;
                }

                .signup-link :global(a:hover) {
                    text-decoration: underline;
                }

                .back-link {
                    background: none;
                    border: none;
                    color: #6C63FF;
                    font-size: 0.9em;
                    font-weight: 500;
                    cursor: pointer;
                    font-family: "Poppins", sans-serif;
                }

                .back-link:hover {
                    text-decoration: underline;
                }
            `}</style>
        </div>
    );
}
