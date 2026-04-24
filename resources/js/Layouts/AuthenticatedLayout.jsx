// /Users/mac/Documents/SGSS/resources/js/Layouts/AuthenticatedLayout.jsx
import Navbar from '@/Components/Navbar';
import { getEcho } from '@/echo';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { Bell } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

function timeAgo(dateString) {
    if (!dateString) return '';

    const delta = Math.floor((Date.now() - new Date(dateString).getTime()) / 1000);
    if (delta < 60) return `il y a ${delta}s`;
    if (delta < 3600) return `il y a ${Math.floor(delta / 60)} min`;
    if (delta < 86400) return `il y a ${Math.floor(delta / 3600)} h`;
    return `il y a ${Math.floor(delta / 86400)} j`;
}

function iconForType(type) {
    if (type === 'candidature_status_changed') return '🎯';
    if (type === 'general') return '🔔';
    return '📢';
}

export default function AuthenticatedLayout({ title, children }) {
    const { flash, auth, notifications } = usePage().props;
    const [isOpen, setIsOpen] = useState(false);
    const [items, setItems] = useState([]);
    const [unreadCount, setUnreadCount] = useState(notifications?.count ?? 0);

    const authUserId = auth?.user?.id;
    const sortedItems = useMemo(() => [...items].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 20), [items]);

    useEffect(() => {
        let mounted = true;

        window.axios.get(route('notifications.index')).then((response) => {
            if (!mounted) return;

            const payload = response.data?.data ?? [];
            setItems(payload);
            setUnreadCount(payload.filter((notification) => !notification.read_at).length);
        }).catch(() => {
            // Keep existing state if loading fails.
        });

        return () => {
            mounted = false;
        };
    }, []);

    useEffect(() => {
        if (!authUserId) return undefined;

        const echo = getEcho();
        const channelName = `App.User.${authUserId}`;
        const channel = echo.private(channelName);

        channel.listen('.candidature.status.changed', (event) => {
            const incoming = {
                id: event.id ?? `rt_${Date.now()}`,
                type: event.type ?? 'candidature_status_changed',
                message: event.message ?? 'Mise a jour de candidature.',
                url: event.url ?? null,
                read_at: null,
                created_at: event.created_at ?? new Date().toISOString(),
            };

            setItems((previous) => [incoming, ...previous].slice(0, 20));
            setUnreadCount((previous) => previous + 1);
        });

        return () => {
            echo.leave(`private-${channelName}`);
        };
    }, [authUserId]);

    const handleMarkOneAsRead = (notificationId) => {
        window.axios.patch(route('notifications.read', notificationId)).then((response) => {
            const updated = response.data?.data;
            setItems((previous) => previous.map((notification) => (
                notification.id === notificationId ? updated : notification
            )));
            setUnreadCount((previous) => Math.max(previous - 1, 0));
        }).catch(() => {
            // Ignore endpoint errors in UI.
        });
    };

    const handleMarkAllAsRead = () => {
        window.axios.patch(route('notifications.read-all')).then(() => {
            setItems((previous) => previous.map((notification) => ({ ...notification, read_at: notification.read_at ?? new Date().toISOString() })));
            setUnreadCount(0);
        }).catch(() => {
            // Ignore endpoint errors in UI.
        });
    };

    return (
        <div className="min-h-screen bg-slate-100 lg:flex">
            <Head title={title} />
            <Navbar />
            <div className="flex-1">
                <header className="border-b border-slate-200 bg-white px-6 py-5 shadow-sm">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div>
                            <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
                            <p className="text-sm text-slate-500">Système de Gestion et de Suivi des Stages</p>
                        </div>
                        <div className="relative flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setIsOpen((value) => !value)}
                                className="relative rounded-lg border border-slate-300 p-2 text-slate-700 hover:bg-slate-50"
                                aria-label="Notifications"
                            >
                                <Bell size={18} />
                                {unreadCount > 0 && (
                                    <span className="absolute -right-2 -top-2 rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">
                                        {unreadCount}
                                    </span>
                                )}
                            </button>

                            {isOpen && (
                                <div className="absolute right-0 top-12 z-20 w-96 rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
                                    <div className="mb-2 flex items-center justify-between">
                                        <h3 className="text-sm font-semibold text-slate-800">Notifications</h3>
                                        <button type="button" onClick={handleMarkAllAsRead} className="text-xs font-medium text-indigo-600 hover:text-indigo-700">
                                            Tout marquer comme lu
                                        </button>
                                    </div>
                                    <div className="max-h-96 space-y-2 overflow-auto">
                                        {sortedItems.length === 0 && <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-500">Aucune notification.</p>}
                                        {sortedItems.map((notification) => (
                                            <div
                                                key={notification.id}
                                                className={`rounded-lg border p-3 ${notification.read_at ? 'border-slate-200 bg-slate-50' : 'border-indigo-100 bg-white'}`}
                                            >
                                                <button
                                                    type="button"
                                                    className="w-full text-left"
                                                    onClick={() => {
                                                        if (!notification.read_at) {
                                                            handleMarkOneAsRead(notification.id);
                                                        }
                                                        setIsOpen(false);
                                                        if (notification.url) {
                                                            router.visit(notification.url);
                                                        }
                                                    }}
                                                >
                                                    <p className="text-sm font-medium text-slate-900">{iconForType(notification.type)} {notification.message}</p>
                                                    <p className="mt-1 text-xs text-slate-500">{timeAgo(notification.created_at)}</p>
                                                </button>
                                                {!notification.read_at && (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleMarkOneAsRead(notification.id)}
                                                        className="mt-2 text-xs font-medium text-indigo-600 hover:text-indigo-700"
                                                    >
                                                        Marquer comme lu
                                                    </button>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <Link href={route('logout')} method="post" as="button" className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                                Déconnexion
                            </Link>
                        </div>
                    </div>
                    {flash.success && <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{flash.success}</div>}
                    {flash.error && <div className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{flash.error}</div>}
                </header>
                <main className="p-6">{children}</main>
            </div>
        </div>
    );
}
