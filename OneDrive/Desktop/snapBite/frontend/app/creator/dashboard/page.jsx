'use client';
import { useState, useEffect } from 'react';
import api from '@/lib/api';
import {
    BarChart3,
    TrendingUp,
    ShoppingBag,
    Users,
    Sparkles,
    ArrowRight,
    Loader2,
    CheckCircle2,
    AlertCircle
} from 'lucide-react';
import Link from 'next/link';
import useAuthStore from '@/lib/store';

export default function CreatorDashboardPage() {
    const [stats, setStats] = useState(null);
    const [insights, setInsights] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isInsightLoading, setIsInsightLoading] = useState(false);
    const [error, setError] = useState(null);
    const { user } = useAuthStore();

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const { data } = await api.get('/reels/analytics');
                setStats(data);

                // Fetch AI insights after getting stats
                setIsInsightLoading(true);
                const insightResponse = await api.post('/ai/insights', { stats: data });
                setInsights(insightResponse.data.insights);
            } catch (error) {
                console.error('Dashboard fetch error:', error);
                setError(error.response?.data?.message || error.message);
            } finally {
                setLoading(false);
                setIsInsightLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    if (loading) return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center">
            <Loader2 className="animate-spin text-orange-500" size={32} />
        </div>
    );

    if (error) return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 text-center">
            <AlertCircle className="text-red-500 mb-4" size={48} />
            <h1 className="text-xl font-bold mb-2">Access Denied</h1>
            <p className="text-zinc-500 mb-4">{error}</p>
            <p className="text-xs text-zinc-600 mb-6">Current Role: <span className="text-orange-500 font-mono">{user?.role}</span></p>
            <Link href="/feed" className="bg-zinc-800 px-6 py-2 rounded-full text-sm font-bold">Back to Feed</Link>
        </div>
    );

    return (
        <div className="min-h-screen bg-black text-white pb-24">
            <header className="px-6 py-8 border-b border-white/5 bg-black/60 backdrop-blur-3xl sticky top-0 z-20">
                <div className="flex items-center justify-between max-w-4xl mx-auto">
                    <div>
                        <h1 className="text-3xl font-black italic tracking-tighter transform -skew-x-12 bg-gradient-to-r from-[#ff007f] to-[#00f2ff] bg-clip-text text-transparent uppercase">
                            CREATOR STUDIO
                        </h1>
                        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em] mt-1 opacity-70">Monitor your digital vibe</p>
                    </div>
                </div>
            </header>

            <main className="p-6 max-w-4xl mx-auto space-y-10">

                {/* Quick Profile Section */}
                <div className="genz-card p-6 flex items-center justify-between bg-gradient-to-r from-white/5 to-transparent">
                    <div className="flex items-center gap-5">
                        <div className="w-16 h-16 rounded-full p-[3px] bg-gradient-to-tr from-[#ff007f] via-[#9d00ff] to-[#00f2ff] shadow-[0_0_20px_rgba(255,0,127,0.3)]">
                            <div className="w-full h-full bg-black rounded-full overflow-hidden border-2 border-black flex items-center justify-center">
                                {user?.avatar ? (
                                    <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} />
                                ) : (
                                    <span className="text-2xl font-black text-[#00f2ff]">{user?.name?.[0] || 'U'}</span>
                                )}
                            </div>
                        </div>
                        <div>
                            <h2 className="text-xl font-black tracking-tight text-white uppercase italic">{user?.name}</h2>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="status-badge">Creator Mode</span>
                                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{user?.email}</span>
                            </div>
                        </div>
                    </div>
                    <Link href="/creator/profile" className="p-3 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition group">
                        <ArrowRight size={20} className="text-[#00f2ff] group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Stat Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 perspective-3d">
                    <StatCard icon={<Users size={18} />} label="Total Views" value={stats.totalViews} color="cyan" />
                    <StatCard icon={<TrendingUp size={18} />} label="Total Likes" value={stats.totalLikes} color="pink" />
                    <StatCard icon={<ShoppingBag size={18} />} label="Total Orders" value={stats.totalOrders} color="lime" />
                    <StatCard icon={<CheckCircle2 size={18} />} label="Conversion" value={`${stats.conversionRate}%`} color="purple" />
                </div>

                {/* AI Insights Section */}
                <section className="bg-gradient-to-br from-[#ff007f10] via-black to-[#00f2ff10] border border-white/10 rounded-[32px] p-8 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                        <Sparkles size={160} className="text-[#00f2ff]" />
                    </div>

                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-2xl bg-[#9d00ff]/20 flex items-center justify-center text-[#9d00ff] shadow-[0_0_15px_rgba(157,0,255,0.2)]">
                            <Sparkles size={20} />
                        </div>
                        <div>
                            <h2 className="text-xl font-black italic tracking-tight uppercase">AI Magic Insights</h2>
                            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-0.5">Automated Content Strategy</p>
                        </div>
                        {isInsightLoading && <Loader2 size={16} className="animate-spin text-[#00f2ff] ml-auto" />}
                    </div>

                    <div className="grid md:grid-cols-3 gap-5">
                        {insights.map((insight, i) => (
                            <div key={i} className="bg-white/5 border border-white/5 p-5 rounded-2xl hover:border-[#9d00ff]/30 transition-all hover:translate-y-[-4px] group backdrop-blur-sm">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-[10px] uppercase font-black tracking-widest text-[#9d00ff] group-hover:text-[#ff007f] transition-colors">{insight.type}</span>
                                    <span className={`text-[10px] px-2.5 py-1 rounded-full font-black uppercase tracking-tighter ${insight.impact === 'High' ? 'bg-[#ccff00] text-black shadow-[0_0_10px_rgba(204,255,0,0.3)]' : 'bg-white/10 text-zinc-400'}`}>
                                        {insight.impact}
                                    </span>
                                </div>
                                <p className="text-xs text-zinc-300 leading-relaxed font-medium">{insight.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Top Performing Reels */}
                <section className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-black italic tracking-tight uppercase">Banger Content</h2>
                        <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Sorted by Orders</span>
                    </div>
                    <div className="space-y-4">
                        {stats.reels.sort((a, b) => b.orders - a.orders).slice(0, 5).map(reel => (
                            <div key={reel.id} className="genz-card p-5 flex items-center justify-between group hover:border-[#00f2ff]/30">
                                <div className="flex items-center gap-5">
                                    <div className="w-14 h-20 bg-zinc-900 rounded-xl bg-cover bg-center border border-white/5 group-hover:border-[#00f2ff]/50 transition-all" style={{ backgroundImage: `url(/placeholder-reel.jpg)` }}></div>
                                    <div>
                                        <h3 className="text-sm font-black tracking-tight line-clamp-1 text-white uppercase">{reel.caption || 'Untitled Banger'}</h3>
                                        <div className="flex items-center gap-4 mt-2">
                                            <div className="flex flex-col">
                                                <span className="text-[9px] text-zinc-500 font-black uppercase tracking-tighter">Views</span>
                                                <span className="text-xs font-black text-white">{reel.views.toLocaleString()}</span>
                                            </div>
                                            <div className="w-[1px] h-6 bg-white/5"></div>
                                            <div className="flex flex-col">
                                                <span className="text-[9px] text-zinc-500 font-black uppercase tracking-tighter">Impact</span>
                                                <span className="text-xs font-black text-[#ccff00]">{reel.orders} Orders</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-zinc-600 group-hover:text-[#00f2ff] group-hover:bg-[#00f2ff]/10 transition-all">
                                    <ArrowRight size={18} />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}

function StatCard({ icon, label, value, color }) {
    const colors = {
        cyan: 'text-[#00f2ff] bg-[#00f2ff10] border-[#00f2ff20] hover:border-[#00f2ff50] shadow-[0_0_20px_rgba(0,242,255,0.05)]',
        pink: 'text-[#ff007f] bg-[#ff007f10] border-[#ff007f20] hover:border-[#ff007f50] shadow-[0_0_20px_rgba(255,0,127,0.05)]',
        lime: 'text-[#ccff00] bg-[#ccff0010] border-[#ccff0020] hover:border-[#ccff0050] shadow-[0_0_20px_rgba(204,255,0,0.05)]',
        purple: 'text-[#9d00ff] bg-[#9d00ff10] border-[#9d00ff20] hover:border-[#9d00ff50] shadow-[0_0_20px_rgba(157,0,255,0.05)]'
    };

    return (
        <div className={`p-5 rounded-[24px] border transition-all duration-500 tilt-card ${colors[color]} flex flex-col gap-1 backdrop-blur-sm`}>
            <div className="tilt-content">
                <div className="flex items-center gap-2 mb-2">
                    <div className="opacity-80 scale-110">{icon}</div>
                    <span className="text-[9px] uppercase font-black tracking-[0.15em] opacity-60">{label}</span>
                </div>
                <span className="text-2xl font-black tracking-tighter">{value}</span>
            </div>
        </div>
    );
}
