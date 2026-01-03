'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, PlusCircle, ShoppingCart, User, Search, LayoutDashboard, Shield } from 'lucide-react';
import useAuthStore from '@/lib/store';

export default function BottomNav() {
    const pathname = usePathname();
    const { user, isAuthenticated } = useAuthStore();

    // Hide navbar on auth pages or upload page
    if (pathname.startsWith('/auth') || pathname === '/reels/upload') {
        return null;
    }

    if (!isAuthenticated) return null;

    let centerButton = { name: 'Add', href: '/reels/upload', icon: PlusCircle, highlight: true };

    if (user?.role === 'owner') {
        centerButton = { name: 'Dashboard', href: '/dashboard/owner', icon: LayoutDashboard, highlight: true };
    } else if (user?.role === 'admin') {
        centerButton = { name: 'Admin', href: '/dashboard/admin', icon: Shield, highlight: true };
    } else if (user?.role === 'creator') {
        centerButton = { name: 'Studio', href: '/creator/dashboard', icon: LayoutDashboard, highlight: true };
    }

    const navItems = [
        { name: 'Feed', href: '/feed', icon: Home },
        { name: 'Discover', href: '/restaurants', icon: Search },
        centerButton,
        { name: 'Cart', href: '/cart', icon: ShoppingCart },
        { name: 'Orders', href: '/orders', icon: User },
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur border-t border-zinc-800 pb-safe z-50">
            <div className="flex justify-around items-center h-16 max-w-md mx-auto">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    if (item.highlight) {
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="flex items-center justify-center -mt-6"
                            >
                                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-orange-500 to-red-500 flex items-center justify-center shadow-lg shadow-orange-900/40 text-white">
                                    <Icon size={28} />
                                </div>
                            </Link>
                        );
                    }

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive ? 'text-orange-500' : 'text-zinc-500 hover:text-zinc-300'
                                }`}
                        >
                            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                            <span className="text-[10px] font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
