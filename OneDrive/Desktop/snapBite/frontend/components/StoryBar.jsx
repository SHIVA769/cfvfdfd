'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Plus, Loader2, Camera } from 'lucide-react';
import useAuthStore from '@/lib/store';
import StoryViewer from './StoryViewer';

export default function StoryBar() {
    const [stories, setStories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isPosting, setIsPosting] = useState(false);
    const [selectedUserStories, setSelectedUserStories] = useState(null);
    const user = useAuthStore((state) => state.user);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    const fetchStories = async () => {
        try {
            const { data } = await api.get('/stories');
            setStories(data);
        } catch (error) {
            console.error("Failed to fetch stories", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStories();
    }, []);

    const handleAddStory = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('media', file);

        setIsPosting(true);
        try {
            await api.post('/stories', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            await fetchStories(); // Refresh
        } catch (error) {
            alert('Failed to post story');
        } finally {
            setIsPosting(false);
        }
    };

    const displayStories = stories;

    return (
        <div className="flex space-x-4 overflow-x-auto py-4 px-2 no-scrollbar bg-black/50 backdrop-blur-sm border-b border-zinc-800/50 mb-2">
            {/* Add Story Button */}
            {isAuthenticated && (
                <label className="flex flex-col items-center space-y-1 flex-shrink-0 cursor-pointer group">
                    <input type="file" accept="image/*,video/*" className="hidden" onChange={handleAddStory} disabled={isPosting} />
                    <div className="relative">
                        <div className="w-16 h-16 rounded-full bg-zinc-800 border-2 border-zinc-700 flex items-center justify-center overflow-hidden group-hover:border-orange-500 transition-colors">
                            {user?.avatar ? (
                                <img src={user.avatar} className="w-full h-full object-cover" alt="Me" />
                            ) : (
                                <span className="text-xl font-bold text-zinc-500">{user?.name?.[0] || 'U'}</span>
                            )}
                            {isPosting && (
                                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                    <Loader2 size={24} className="animate-spin text-orange-500" />
                                </div>
                            )}
                        </div>
                        {!isPosting && (
                            <div className="absolute bottom-0 right-0 bg-orange-600 rounded-full border-2 border-black p-0.5">
                                <Plus size={14} className="text-white" />
                            </div>
                        )}
                    </div>
                    <span className="text-[10px] text-zinc-400 font-medium">Your Story</span>
                </label>
            )}

            {/* Loading State for others */}
            {loading && stories.length === 0 && (
                [1, 2, 3, 4].map(i => (
                    <div key={i} className="flex flex-col items-center space-y-1 animate-pulse">
                        <div className="w-16 h-16 rounded-full bg-zinc-900 border-2 border-zinc-800" />
                        <div className="w-12 h-2 bg-zinc-900 rounded" />
                    </div>
                ))
            )}

            {/* Stories List */}
            {displayStories.map((item, index) => (
                <div
                    key={item.user._id || index}
                    onClick={() => setSelectedUserStories(item)}
                    className="flex flex-col items-center space-y-2 flex-shrink-0 cursor-pointer group active:scale-90 transition-all"
                >
                    <div className="relative p-[3px] rounded-full bg-gradient-to-tr from-[#ff007f] via-[#9d00ff] to-[#00f2ff] shadow-[0_0_15px_rgba(255,0,127,0.2)] group-hover:shadow-[0_0_25px_rgba(255,0,127,0.5)] transition-all">
                        <div className="w-16 h-16 rounded-full bg-black border-[2.5px] border-black flex items-center justify-center overflow-hidden">
                            {item.user.avatar ? (
                                <img
                                    src={item.user.avatar.startsWith('http') ? item.user.avatar : `http://localhost:5000${item.user.avatar}`}
                                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all"
                                    alt={item.user.name}
                                />
                            ) : (
                                <div className="w-full h-full bg-zinc-900 flex items-center justify-center text-xl font-black text-[#00f2ff]">
                                    {item.user.name[0]}
                                </div>
                            )}
                        </div>
                        {/* GenZ Badge */}
                        <div className="absolute -top-1 -right-1 bg-[#ccff00] text-black text-[8px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-tighter shadow-sm">
                            New
                        </div>
                    </div>
                    <span className="text-[10px] text-zinc-100 font-bold tracking-tight truncate w-16 text-center group-hover:text-[#00f2ff] transition-colors">
                        {item.user.name}
                    </span>
                </div>
            ))}

            {/* Story Viewer Component */}
            {selectedUserStories && (
                <StoryViewer
                    userStories={selectedUserStories}
                    onClose={() => setSelectedUserStories(null)}
                />
            )}

            <style jsx>{`
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </div>
    );
}
