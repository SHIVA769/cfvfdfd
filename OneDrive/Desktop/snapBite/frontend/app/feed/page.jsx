'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import ReelCard from '@/components/ReelCard';
import useAuthStore from '@/lib/store';
import Link from 'next/link';
import { LogIn, Search, User } from 'lucide-react';
import StoryBar from '@/components/StoryBar';

export default function FeedPage() {
    const [reels, setReels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('smart'); // 'smart', 'latest', 'trending', or 'following'
    const [location, setLocation] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const user = useAuthStore((state) => state.user);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    useEffect(() => {
        // Get user location for smart ranking
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition((position) => {
                setLocation({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                });
            });
        }
    }, []);

    useEffect(() => {
        const fetchReels = async () => {
            setLoading(true);
            try {
                let query = `?filter=${filter}`;
                if (filter === 'smart' && location) {
                    query += `&lat=${location.lat}&lng=${location.lng}`;
                }
                if (searchQuery) {
                    query += `&search=${encodeURIComponent(searchQuery)}`;
                }
                const { data } = await api.get(`/reels${query}`);
                setReels(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchReels();
    }, [filter, location, searchQuery]);

    return (
        <div className="min-h-screen bg-black text-white pb-20">
            {/* Header */}
            <header className="fixed top-0 w-full bg-black/80 backdrop-blur-2xl border-b border-white/5 p-4 z-50 flex justify-between items-center">
                <div className="flex items-center gap-6">
                    <h1 className="text-2xl font-black tracking-tighter italic bg-gradient-to-tr from-[#ff007f] to-[#00f2ff] bg-clip-text text-transparent transform -skew-x-12">
                        SNAPBITE
                    </h1>
                    <div className="flex space-x-1 bg-white/5 backdrop-blur-xl rounded-full p-1 border border-white/10">
                        <button
                            onClick={() => setFilter('smart')}
                            className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${filter === 'smart' ? 'bg-gradient-to-r from-[#ff007f] to-[#9d00ff] text-white shadow-[0_0_15px_rgba(255,0,127,0.4)]' : 'text-zinc-500 hover:text-zinc-300'}`}
                        >
                            For You
                        </button>
                        <button
                            onClick={() => setFilter('latest')}
                            className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${filter === 'latest' ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
                        >
                            New
                        </button>
                        <button
                            onClick={() => setFilter('trending')}
                            className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${filter === 'trending' ? 'bg-[#00f2ff]/20 text-[#00f2ff] shadow-[0_0_15px_rgba(0,242,255,0.2)]' : 'text-zinc-500 hover:text-zinc-300'}`}
                        >
                            Trending
                        </button>
                        {isAuthenticated && (
                            <button
                                onClick={() => setFilter('following')}
                                className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${filter === 'following' ? 'bg-[#9d00ff]/20 text-[#9d00ff] shadow-[0_0_15px_rgba(157,0,255,0.2)]' : 'text-zinc-500 hover:text-zinc-300'}`}
                            >
                                Following
                            </button>
                        )}
                    </div>

                    {/* AI Search Bar */}
                    <div className="hidden md:flex items-center relative group">
                        <Search className="absolute left-4 text-zinc-500 group-focus-within:text-[#00f2ff] transition-colors" size={16} />
                        <input
                            type="text"
                            placeholder="Find your vibe..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-xs font-bold text-white focus:outline-none focus:border-[#00f2ff] focus:ring-1 focus:ring-[#00f2ff]/50 transition-all w-64 placeholder:text-zinc-600"
                        />
                    </div>
                </div>

                <div className="flex items-center space-x-4">
                    {isAuthenticated ? (
                        <Link href={user?.role === 'creator' ? '/creator/dashboard' : '/profile'} className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#ff007f] to-[#00f2ff] p-[2px] hover:scale-110 transition active:scale-95">
                            <div className="w-full h-full bg-black rounded-full flex items-center justify-center overflow-hidden border-2 border-black">
                                {user?.avatar ? (
                                    <img src={user.avatar} className="w-full h-full object-cover" />
                                ) : (
                                    <User size={20} className="text-white" />
                                )}
                            </div>
                        </Link>
                    ) : (
                        <Link href="/auth/login" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest bg-zinc-800 text-white px-6 py-2 rounded-full hover:bg-[#ff007f] transition shadow-lg">
                            <LogIn size={14} /> Login
                        </Link>
                    )}
                </div>
            </header>

            <main className="container mx-auto px-0 pt-20 max-w-md">
                <StoryBar />

                <div className="px-4">
                    {loading ? (
                        <div className="flex justify-center mt-20">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
                        </div>
                    ) : (
                        reels.map((reel) => (
                            <ReelCard key={reel._id} reel={reel} />
                        ))
                    )}
                    {reels.length === 0 && !loading && (
                        <div className="text-center mt-20 text-zinc-500">
                            <p>No reels yet.</p>
                            <p className="text-sm">Be the first to create one!</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
