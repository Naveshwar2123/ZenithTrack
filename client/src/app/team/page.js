'use client';

import { useAuth } from '@/context/AuthContext';
import AppLayout from '@/components/AppLayout';
import Header from '@/components/Header';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

const developers = [
    {
        name: 'Rishabh Malviya',
        role: 'Full Stack Developer',
        description: 'Frontend & Backend Architect',
        avatar: 'https://github.com/RishabhMalviya75.png',
        skills: ['JavaScript', 'Node.js', 'MongoDB'],
        links: {
            github: 'https://github.com/RishabhMalviya75',
            linkedin: 'https://www.linkedin.com/in/rishabh-malviya-59713b318/',
            email: 'malviyarishabh88@gmail.com',
        },
        gradient: 'linear-gradient(135deg, #FF6B35, #E85D26)',
        glowColor: 'rgba(255, 107, 53, 0.4)',
    },
    {
        name: 'Snehal Kushwaha',
        role: 'Full Stack Developer',
        description: 'Frontend & Backend Engineer',
        avatar: 'https://github.com/http-snehal.png',
        skills: ['Express.js', 'Node.js', 'MongoDB'],
        links: {
            github: 'https://github.com/http-snehal',
            linkedin: 'https://www.linkedin.com/in/snehal-kushwah-492a70326/',
            email: 'snehalkushwah24@gmail.com',
        },
        gradient: 'linear-gradient(135deg, #2ECC71, #1ABC9C)',
        glowColor: 'rgba(46, 204, 113, 0.4)',
    },
];

const TeamContent = ({ publicView }) => {
    const router = useRouter();

    return (
        <div className="page-content" style={publicView ? { maxWidth: '1200px', margin: '0 auto', paddingTop: '40px' } : {}}>
            {publicView && (
                <button
                    onClick={() => router.push('/login')}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: 'rgba(255,255,255,0.1)',
                        border: '1px solid rgba(255,255,255,0.2)',
                        padding: '10px 20px',
                        borderRadius: '30px',
                        color: '#fff',
                        cursor: 'pointer',
                        marginBottom: '40px',
                        backdropFilter: 'blur(10px)',
                        transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
                        e.currentTarget.style.transform = 'translateX(-5px)';
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                        e.currentTarget.style.transform = 'translate(0)';
                    }}
                >
                    <ArrowLeft size={20} />
                    Back to Login
                </button>
            )}

            {/* Hero Section */}
            <div className="team-hero animate-fade-in" style={{ textAlign: 'center', marginBottom: '60px' }}>
                <div className="team-hero-icon" style={{ fontSize: '48px', marginBottom: '20px', display: 'inline-block' }}>⚔️</div>
                <h2 className="team-hero-title" style={{ fontSize: '42px', fontWeight: '800', marginBottom: '16px', background: 'linear-gradient(to right, #fff, #aaa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    Meet the Developers
                </h2>
                <p className="team-hero-subtitle" style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
                    The brave warriors who brought ZenithTrack to life — transforming tasks into epic quests.
                </p>
            </div>

            {/* Developers Section */}
            <div className="team-section-label" style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '24px', fontWeight: '700', marginBottom: '32px', color: '#fff' }}>
                <span className="team-section-icon">🛡️</span>
                Developers
            </div>

            <div className="team-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                {developers.map((dev, index) => (
                    <div
                        key={dev.name}
                        className="team-card glass-card animate-slide-up"
                        style={{
                            animationDelay: `${index * 150}ms`,
                            '--card-gradient': dev.gradient,
                            '--card-glow': dev.glowColor,
                            position: 'relative',
                            overflow: 'hidden',
                            padding: '30px',
                            background: 'rgba(255,255,255,0.03)',
                            borderRadius: '24px',
                            border: '1px solid rgba(255,255,255,0.05)',
                            transition: 'all 0.4s ease'
                        }}
                    >
                        {/* Decorative top bar */}
                        <div className="team-card-accent" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: dev.gradient }}></div>

                        {/* Avatar */}
                        <div className="team-avatar-wrapper" style={{ position: 'relative', width: '100px', height: '100px', margin: '0 auto 24px' }}>
                            <div
                                className="team-avatar"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    borderRadius: '50%',
                                    border: '3px solid transparent',
                                    backgroundImage: `linear-gradient(#1a1a1a, #1a1a1a), ${dev.gradient}`,
                                    backgroundOrigin: 'border-box',
                                    backgroundClip: 'content-box, border-box',
                                    padding: '3px',
                                    overflow: 'hidden'
                                }}
                            >
                                <img
                                    src={dev.avatar}
                                    alt={dev.name}
                                    className="team-avatar-img"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.parentElement.querySelector('.team-avatar-fallback').style.display = 'flex';
                                    }}
                                />
                                <div className="team-avatar-fallback" style={{ display: 'none', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', background: dev.gradient, color: '#fff', fontSize: '24px', fontWeight: 'bold' }}>
                                    {dev.name.split(' ').map(n => n[0]).join('')}
                                </div>
                            </div>
                            <div className="team-avatar-glow" style={{ position: 'absolute', inset: -10, background: dev.glowColor, borderRadius: '50%', filter: 'blur(20px)', zIndex: -1, opacity: 0.5 }}></div>
                        </div>

                        {/* Info */}
                        <h3 className="team-name" style={{ textAlign: 'center', fontSize: '24px', fontWeight: '700', marginBottom: '8px', color: '#fff' }}>{dev.name}</h3>
                        <div className="team-role" style={{ textAlign: 'center', fontSize: '14px', fontWeight: '600', marginBottom: '16px', background: dev.gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                            {dev.role}
                        </div>
                        <p className="team-description" style={{ textAlign: 'center', fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: '1.6' }}>{dev.description}</p>

                        {/* Skills */}
                        <div className="team-skills" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginBottom: '32px' }}>
                            {dev.skills.map((skill) => (
                                <span key={skill} className="team-skill-badge" style={{ fontSize: '12px', padding: '6px 12px', borderRadius: '20px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-secondary)' }}>
                                    {skill}
                                </span>
                            ))}
                        </div>

                        {/* Social Links */}
                        <div className="team-social-links" style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
                            <a href={dev.links.github} target="_blank" rel="noopener noreferrer" className="team-social-btn" title="GitHub" style={{ color: '#fff', opacity: 0.7, transition: 'all 0.2s' }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                </svg>
                            </a>
                            <a href={dev.links.linkedin} target="_blank" rel="noopener noreferrer" className="team-social-btn" title="LinkedIn" style={{ color: '#fff', opacity: 0.7, transition: 'all 0.2s' }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </a>
                            <a href={`mailto:${dev.links.email}`} className="team-social-btn" title="Email" style={{ color: '#fff', opacity: 0.7, transition: 'all 0.2s' }}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                ))}
            </div>

            {/* Mentor Section */}
            <div className="team-section-label" style={{ marginTop: '80px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '24px', fontWeight: '700', marginBottom: '32px', color: '#fff' }}>
                <span className="team-section-icon">🧙‍♂️</span>
                Mentor
            </div>

            <div className="team-mentor-card glass-card animate-fade-in" style={{ padding: '40px', background: 'rgba(255,255,255,0.03)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
                <div className="team-mentor-inner">
                    <div
                        className="team-mentor-avatar"
                        style={{
                            width: '120px',
                            height: '120px',
                            margin: '0 auto 24px',
                            borderRadius: '50%',
                            overflow: 'hidden',
                            border: '3px solid rgba(255, 107, 53, 0.5)',
                            boxShadow: '0 0 20px rgba(255, 107, 53, 0.2)'
                        }}
                    >
                        <img
                            src="/team/mentor.png"
                            alt="Bhagyashree Kamle"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.parentElement.innerHTML = '<div style="width:100%;height:100%;background:linear-gradient(135deg, #FF6B35, #E85D26);display:flex;align-items:center;justify-content:center;color:#fff;font-size:32px;font-weight:bold">BK</div>';
                            }}
                        />
                    </div>

                    <h3 className="team-mentor-title" style={{ fontSize: '28px', fontWeight: '700', marginBottom: '16px', color: '#fff' }}>
                        Bhagyashree Kamle
                    </h3>

                    <p className="team-mentor-subtitle" style={{ fontSize: '16px', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 20px', fontStyle: 'italic' }}>
                        "True leadership is not about being in charge. It is about taking care of those in your charge. Guiding the next generation of developers to build their own path."
                    </p>

                    <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '32px' }}>
                        <span style={{ fontSize: '12px', padding: '4px 12px', borderRadius: '12px', background: 'rgba(255, 107, 53, 0.1)', color: 'var(--accent-sunset)', border: '1px solid rgba(255, 107, 53, 0.2)' }}>#leadership</span>
                        <span style={{ fontSize: '12px', padding: '4px 12px', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.1)', color: '#fff', border: '1px solid rgba(255, 255, 255, 0.2)' }}>#mentor</span>
                    </div>

                    <div className="team-social-links" style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
                        <a href="https://linkedin.com/in/bhagyashree-kamle-1412b9301" target="_blank" rel="noopener noreferrer" className="team-social-btn" title="LinkedIn" style={{ color: '#fff', opacity: 0.8, transition: 'all 0.2s' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                            </svg>
                        </a>
                        <a href="mailto:bhagyashreekamle180@gmail.com" className="team-social-btn" title="Email" style={{ color: '#fff', opacity: 0.8, transition: 'all 0.2s' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div style={{ textAlign: 'center', marginTop: '80px', marginBottom: '24px', fontSize: '13px', color: 'var(--text-muted)' }}>
                <p>Built with 🔥 by the ZenithTrack team</p>
            </div>
        </div>
    );
};

export default function TeamPage() {
    const { user } = useAuth();

    // If user is authenticated, use AppLayout
    if (user) {
        return (
            <AppLayout>
                <Header title="👥 The Guild" subtitle="Meet the adventurers who forged ZenithTrack" />
                <TeamContent publicView={false} />
            </AppLayout>
        );
    }

    // If not authenticated, render purely public view without AppLayout
    return (
        <div style={{ background: '#0c0c0c', minHeight: '100vh', padding: '20px' }}>
            <TeamContent publicView={true} />
        </div>
    );
}
