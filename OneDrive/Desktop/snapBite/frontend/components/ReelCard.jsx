'use client';
import { useState } from 'react';
import api from '@/lib/api';
import Link from 'next/link';
import { ShoppingCart, Heart, MessageCircle, Bookmark, Share2, UserPlus, UserMinus, Sparkles } from 'lucide-react';
import useAuthStore from '@/lib/store';

export default function ReelCard({ reel }) {
    const [liked, setLiked] = useState(false);
    const [saved, setSaved] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const [comments, setComments] = useState([]);
    const [commentText, setCommentText] = useState('');
    const [loadingComments, setLoadingComments] = useState(false);
    const [isFollowing, setIsFollowing] = useState(false); // Optimistic state
    const currentUser = useAuthStore((state) => state.user);
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    const handleToggleSave = async () => {
        try {
            const { data } = await api.post(`/reels/${reel._id}/save`);
            setSaved(data.saved);
        } catch (error) {
            console.error('Failed to toggle save', error);
        }
    };

    const handleAddToCart = async () => {
        if (!reel.menuItem) return;
        try {
            await api.post('/cart', {
                restaurantId: reel.restaurant._id,
                menuItemId: reel.menuItem._id,
                quantity: 1,
                price: reel.menuItem.price,
                reelId: reel._id
            });
            alert('Added to cart!');
        } catch (error) {
            alert('Failed to add to cart: ' + (error.response?.data?.message || error.message));
        }
    };

    const toggleComments = async () => {
        if (!showComments) {
            setLoadingComments(true);
            try {
                const { data } = await api.get(`/reels/${reel._id}/comments`);
                setComments(data);
            } catch (error) {
                console.error("Failed to fetch comments", error);
            } finally {
                setLoadingComments(false);
            }
        }
        setShowComments(!showComments);
    };

    const handlePostComment = async (e) => {
        e.preventDefault();
        if (!commentText.trim()) return;
        try {
            const { data } = await api.post(`/reels/${reel._id}/comments`, { text: commentText });
            setComments([data, ...comments]);
            setCommentText('');
        } catch (error) {
            alert('Failed to post comment');
        }
    };

    const handleToggleFollow = async () => {
        if (!isAuthenticated) return alert('Login to follow creators!');
        try {
            const { data } = await api.post(`/users/${reel.creator._id}/follow`);
            setIsFollowing(data.following);
        } catch (error) {
            console.error('Failed to toggle follow', error);
        }
    };

    const handleShare = async () => {
        const shareUrl = `${window.location.origin}/reel/${reel._id}`;
        try {
            await navigator.clipboard.writeText(shareUrl);
            alert('Link copied to clipboard! 🚀');
        } catch (err) {
            console.error('Failed to copy link', err);
        }
    };

    return (
        <div className="perspective-3d mb-10">
            <div className="genz-card tilt-card max-w-sm mx-auto shadow-2xl group/card border-white/5 bg-white/5 backdrop-blur-3xl overflow-visible">
                <div className="tilt-content transform-style-3d">
                    {/* Video Container */}
                    <div className="relative aspect-[9/16] bg-black">
                        <video
                            src={`http://localhost:5000${reel.videoUrl}`}
                            controls
                            className="w-full h-full object-contain"
                        />
                        {reel.isBoosted && (
                            <div className="absolute top-4 right-4 bg-gradient-to-r from-[#ff007f] via-[#9d00ff] to-[#00f2ff] text-white px-4 py-1.5 rounded-full text-[10px] font-black shadow-[0_10px_20px_rgba(255,0,127,0.4)] flex items-center gap-1.5 uppercase tracking-widest animate-float">
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M13 10h7l-9 13v-9H4l9-13z" />
                                </svg>
                                Fire Content
                            </div>
                        )}
                    </div>

                    {/* Content Actions */}
                    <div className="p-4">
                        <div className="flex justify-between items-start mb-4">
                            <Link href={`/creator/${reel.creator?._id}`} className="flex items-center space-x-3 group">
                                <div className="w-12 h-12 p-[2px] rounded-full bg-gradient-to-tr from-[#ff007f] to-[#00f2ff]">
                                    <div className="w-full h-full bg-black rounded-full flex items-center justify-center text-white font-black group-hover:bg-zinc-900 transition text-lg overflow-hidden border-2 border-black">
                                        {reel.creator?.avatar ? (
                                            <img src={reel.creator.avatar} className="w-full h-full object-cover" />
                                        ) : (
                                            reel.creator?.name?.[0] || 'U'
                                        )}
                                    </div>
                                </div>
                                <div>
                                    <span className="font-black text-base text-white block group-hover:text-[#00f2ff] transition tracking-tight uppercase italic">{reel.creator?.name || 'Unknown'}</span>
                                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Digital Creator</span>
                                </div>
                            </Link>

                            {isAuthenticated && currentUser?._id !== reel.creator?._id && (
                                <button
                                    onClick={handleToggleFollow}
                                    className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${isFollowing ? 'bg-zinc-800 text-zinc-400' : 'bg-[#9d00ff] text-white shadow-[0_0_15px_rgba(157,0,255,0.4)] hover:scale-105 active:scale-95'}`}
                                >
                                    {isFollowing ? 'Following' : '+ Follow'}
                                </button>
                            )}
                        </div>

                        <p className="mb-4 text-sm text-zinc-300">{reel.caption}</p>

                        {/* Tagged Item Bubble */}
                        {reel.menuItem && (
                            <div className="bg-zinc-800/50 p-2 rounded-lg flex justify-between items-center mb-4 border border-zinc-700/50 relative">
                                {reel.menuItem.isHighlighted && (
                                    <div className="absolute -top-2 -left-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-2 py-0.5 rounded-full text-xs font-bold shadow-lg">
                                        ⭐ Featured
                                    </div>
                                )}
                                <div>
                                    <p className="font-semibold text-sm text-white">{reel.menuItem.name}</p>
                                    <p className="text-xs text-zinc-500">{reel.restaurant?.name}</p>
                                    <p className="text-sm font-bold text-orange-500">${reel.menuItem.price}</p>
                                </div>
                                <button
                                    onClick={handleAddToCart}
                                    className="bg-orange-600 text-white p-2 rounded-full hover:bg-orange-700 transition"
                                >
                                    <ShoppingCart size={18} />
                                </button>
                            </div>
                        )}

                        <div className="flex space-x-8 text-zinc-400 mb-2">
                            <button onClick={() => setLiked(!liked)} className="flex items-center space-x-1.5 hover:text-[#ff007f] transition group/btn relative">
                                {liked && <Sparkles className="absolute -top-8 left-1/2 -translate-x-1/2 text-[#ff007f] animate-ping opacity-50" size={24} />}
                                <div className={`p-2 rounded-full ${liked ? 'bg-[#ff007f]/10' : 'group-hover/btn:bg-white/5'} transition`}>
                                    <Heart size={26} fill={liked ? '#ff007f' : 'none'} color={liked ? '#ff007f' : 'currentColor'} strokeWidth={2.5} />
                                </div>
                                <span className={`text-xs font-black ${liked ? 'text-[#ff007f]' : ''}`}>{reel.likesCount || 0}</span>
                            </button>
                            <button onClick={toggleComments} className="flex items-center space-x-1.5 hover:text-white transition group/btn">
                                <div className={`p-2 rounded-full ${showComments ? 'bg-white/10' : 'group-hover/btn:bg-white/5'} transition`}>
                                    <MessageCircle size={26} color={showComments ? '#fff' : 'currentColor'} strokeWidth={2.5} />
                                </div>
                                <span className="text-xs font-black">{comments.length > 0 ? comments.length : (reel.commentsCount || 0)}</span>
                            </button>
                            <button onClick={handleToggleSave} className="flex items-center space-x-1.5 hover:text-white transition group/btn">
                                <div className={`p-2 rounded-full ${saved ? 'bg-white/10' : 'group-hover/btn:bg-white/5'} transition`}>
                                    <Bookmark size={26} fill={saved ? '#fff' : 'none'} color={saved ? '#fff' : 'currentColor'} strokeWidth={2.5} />
                                </div>
                            </button>
                            <button onClick={handleShare} className="flex items-center space-x-1.5 hover:text-[#00f2ff] transition group/btn">
                                <div className="p-2 rounded-full group-hover/btn:bg-white/5 transition">
                                    <Share2 size={26} strokeWidth={2.5} />
                                </div>
                            </button>
                        </div>

                        {/* Comments Section */}
                        {showComments && (
                            <div className="mt-4 pt-4 border-t border-zinc-800 animate-in slide-in-from-top-2">
                                <form onSubmit={handlePostComment} className="flex gap-2 mb-4">
                                    <input
                                        type="text"
                                        value={commentText}
                                        onChange={(e) => setCommentText(e.target.value)}
                                        placeholder="Add a comment..."
                                        className="flex-1 bg-zinc-800 border border-zinc-700 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-orange-500"
                                    />
                                    <button
                                        type="submit"
                                        disabled={!commentText.trim()}
                                        className="text-orange-500 font-bold text-sm disabled:text-zinc-600"
                                    >
                                        Post
                                    </button>
                                </form>

                                <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                                    {loadingComments ? (
                                        <p className="text-center text-zinc-500 text-sm">Loading comments...</p>
                                    ) : comments.length === 0 ? (
                                        <p className="text-center text-zinc-500 text-sm">No comments yet.</p>
                                    ) : (
                                        comments.map((comment, idx) => (
                                            <div key={idx} className="flex gap-3">
                                                <div className="w-8 h-8 bg-zinc-700 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold text-white">
                                                    {comment.user?.name?.[0] || 'U'}
                                                </div>
                                                <div>
                                                    <p className="text-xs font-bold text-white">{comment.user?.name || 'User'}</p>
                                                    <p className="text-sm text-zinc-300">{comment.text}</p>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div >
    );
}
