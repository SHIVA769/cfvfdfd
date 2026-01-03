'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import useAuthStore from '@/lib/store';
import Link from 'next/link';
import { ChevronLeft, Package, Clock, Bookmark, Heart, Eye, MessageSquare, ShoppingBag, History } from 'lucide-react';
import ReelCard from '@/components/ReelCard';

export default function OrdersPage() {
    const [orders, setOrders] = useState([]);
    const [savedReels, setSavedReels] = useState([]);
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('orders'); // 'orders' or 'saved'
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                if (activeTab === 'orders') {
                    const { data } = await api.get('/orders');
                    setOrders(data);
                } else if (activeTab === 'saved') {
                    const { data } = await api.get('/reels/saved');
                    setSavedReels(data);
                } else {
                    const { data } = await api.get('/users/activities');
                    setActivities(data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        if (isAuthenticated) {
            fetchData();
        }
    }, [isAuthenticated, activeTab]);

    if (!isAuthenticated) return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center">
            <p>Please login to view orders.</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-black text-white pb-20">
            <header className="fixed top-0 w-full bg-black/90 backdrop-blur border-b border-zinc-800 p-4 z-50">
                <div className="flex items-center gap-4 mb-4">
                    <Link href="/feed" className="p-2 bg-zinc-900 rounded-full hover:bg-zinc-800">
                        <ChevronLeft size={24} />
                    </Link>
                    <h1 className="text-xl font-bold">Profile & Activity</h1>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-zinc-800">
                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`flex-1 pb-2 text-center text-sm font-bold border-b-2 transition ${activeTab === 'orders' ? 'border-orange-500 text-orange-500' : 'border-transparent text-zinc-500'}`}
                    >
                        My Orders
                    </button>
                    <button
                        onClick={() => setActiveTab('saved')}
                        className={`flex-1 pb-2 text-center text-sm font-bold border-b-2 transition ${activeTab === 'saved' ? 'border-orange-500 text-orange-500' : 'border-transparent text-zinc-500'}`}
                    >
                        Saved Food
                    </button>
                    <button
                        onClick={() => setActiveTab('activity')}
                        className={`flex-1 pb-2 text-center text-sm font-bold border-b-2 transition ${activeTab === 'activity' ? 'border-orange-500 text-orange-500' : 'border-transparent text-zinc-500'}`}
                    >
                        Activity Feed
                    </button>
                </div>
            </header>

            <main className="container mx-auto px-4 pt-36 max-w-md">
                {loading ? (
                    <div className="flex justify-center mt-20">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
                    </div>
                ) : activeTab === 'orders' ? (
                    // Orders List
                    orders.length === 0 ? (
                        <div className="text-center mt-20 text-zinc-500">
                            <Package size={48} className="mx-auto mb-4 opacity-50" />
                            <p>No orders yet.</p>
                            <Link href="/feed" className="text-orange-500 font-bold mt-2 block">Start Ordering</Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {orders.map((order) => (
                                <div key={order._id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                                    <div className="flex justify-between items-start mb-3 border-b border-zinc-800 pb-3">
                                        <div>
                                            <p className="font-bold text-white text-lg">Order #{order._id.slice(-6)}</p>
                                            <div className="flex items-center gap-1 text-xs text-zinc-500">
                                                <Clock size={12} />
                                                <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                                            </div>
                                        </div>
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold capitalize ${order.status === 'placed' ? 'bg-blue-900 text-blue-400' :
                                            order.status === 'completed' ? 'bg-green-900 text-green-400' :
                                                'bg-zinc-800 text-zinc-400'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </div>

                                    <div className="space-y-2 mb-3">
                                        {order.items.map((item, idx) => (
                                            <div key={idx} className="flex justify-between text-sm">
                                                <span className="text-zinc-300">
                                                    <span className="text-orange-500 font-bold">{item.quantity}x</span> {item.name}
                                                </span>
                                                <span className="text-zinc-400">${item.price}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex justify-between items-center pt-3 border-t border-zinc-800 font-bold">
                                        <span className="text-zinc-400">Total</span>
                                        <span className="text-white">${order.totalAmount}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )
                ) : activeTab === 'saved' ? (
                    // Saved Reels List
                    savedReels.length === 0 ? (
                        <div className="text-center mt-20 text-zinc-500">
                            <Bookmark size={48} className="mx-auto mb-4 opacity-50" />
                            <p>No saved reels.</p>
                            <p className="text-xs">Bookmark reels to see them here.</p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {savedReels.map((reel) => (
                                <ReelCard key={reel._id} reel={reel} />
                            ))}
                        </div>
                    )
                ) : (
                    // Activity List
                    activities.length === 0 ? (
                        <div className="text-center mt-20 text-zinc-500">
                            <History size={48} className="mx-auto mb-4 opacity-50" />
                            <p>No recent activity.</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {activities.map((activity) => (
                                <div key={activity._id} className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-3 flex items-center gap-4">
                                    <div className={`p-2 rounded-full ${activity.action === 'like' ? 'bg-red-900/20 text-red-500' :
                                        activity.action === 'view' ? 'bg-blue-900/20 text-blue-500' :
                                            activity.action === 'comment' ? 'bg-purple-900/20 text-purple-500' :
                                                'bg-green-900/20 text-green-500'
                                        }`}>
                                        {activity.action === 'like' && <Heart size={18} fill={activity.action === 'like' ? 'currentColor' : 'none'} />}
                                        {activity.action === 'view' && <Eye size={18} />}
                                        {activity.action === 'comment' && <MessageSquare size={18} />}
                                        {activity.action === 'order' && <ShoppingBag size={18} />}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm text-zinc-200">
                                            {activity.action === 'like' && <span>Liked a reel by <span className="text-white font-bold">{activity.reelId?.creator?.name || 'Creator'}</span></span>}
                                            {activity.action === 'view' && <span>Watched a reel by <span className="text-white font-bold">{activity.reelId?.creator?.name || 'Creator'}</span></span>}
                                            {activity.action === 'comment' && <span>Commented on a reel by <span className="text-white font-bold">{activity.reelId?.creator?.name || 'Creator'}</span></span>}
                                            {activity.action === 'order' && <span>Placed an order {activity.orderId && <span className="text-zinc-400 font-mono">#{activity.orderId._id.slice(-6)}</span>}</span>}
                                        </p>
                                        <p className="text-xs text-zinc-500">{new Date(activity.createdAt).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</p>
                                    </div>

                                    {activity.reelId?.videoUrl && (
                                        <div className="w-12 h-16 bg-zinc-800 rounded overflow-hidden flex-shrink-0">
                                            <video src={api.defaults.baseURL.replace('/api', '') + activity.reelId.videoUrl} className="w-full h-full object-cover" muted />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )
                )}
            </main>
        </div>
    );
}
