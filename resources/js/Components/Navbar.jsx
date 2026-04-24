import Badge from '@/Components/Badge';
import { Link, usePage } from '@inertiajs/react';

const linksByRole = {
    etudiant: [
        { label: 'Dashboard', route: 'etudiant.dashboard' },
        { label: 'Profil', route: 'etudiant.profil.show' },
        { label: 'Rapport final', route: 'etudiant.rapport.index' },
        { label: 'Offres', route: 'etudiant.offres.index' },
        { label: 'Matching', route: 'etudiant.offres.matching' },
        { label: 'Candidatures', route: 'etudiant.candidatures.index' },
        { label: 'Suivi', route: 'etudiant.suivi.index' },
    ],
    entreprise: [
        { label: 'Dashboard', route: 'entreprise.dashboard' },
        { label: 'Offres', route: 'entreprise.offres.index' },
        { label: 'Candidatures', route: 'entreprise.candidatures.index' },
        { label: 'Rapports', route: 'entreprise.rapports.index' },
        { label: 'Stagiaires', route: 'entreprise.stagiaires.index' },
    ],
    encadrant: [
        { label: 'Dashboard', route: 'encadrant.dashboard' },
        { label: 'Rapports', route: 'encadrant.rapports.index' },
        { label: 'Stagiaires', route: 'encadrant.stagiaires.index' },
        { label: 'Alertes', route: 'encadrant.alertes.index' },
    ],
    admin: [
        { label: 'Dashboard', route: 'admin.dashboard' },
        { label: 'Comptes', route: 'admin.comptes.index' },
        { label: 'Conventions', route: 'admin.conventions.index' },
        { label: 'Statistiques', route: 'admin.statistiques.index' },
    ],
};

export default function Navbar() {
    const { auth, notifications } = usePage().props;
    const role = auth.user?.role;
    const items = linksByRole[role] ?? [];

    return (
        <aside className="flex w-full flex-col border-r border-slate-200 bg-slate-950 text-white lg:w-72">
            <div className="border-b border-slate-800 px-6 py-6">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">SGSS</p>
                <h1 className="mt-2 text-2xl font-semibold">Gestion des stages</h1>
            </div>

            <nav className="flex-1 space-y-2 px-4 py-6">
                {items.map((item) => (
                    <Link
                        key={item.route}
                        href={route(item.route)}
                        className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${route().current(item.route) ? 'bg-white text-slate-950' : 'text-slate-300 hover:bg-slate-900 hover:text-white'}`}
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>

            <div className="space-y-4 border-t border-slate-800 px-6 py-6">
                <div className="flex items-center justify-between rounded-xl bg-slate-900 px-4 py-3">
                    <span className="text-sm text-slate-300">Notifications</span>
                    <Badge variant={notifications.count ? 'warning' : 'neutral'}>{notifications.count}</Badge>
                </div>
                <div>
                    <p className="text-sm font-semibold">{auth.user?.name}</p>
                    <p className="text-xs text-slate-400">{auth.user?.email}</p>
                    <p className="mt-1 text-xs uppercase tracking-wide text-slate-500">{role}</p>
                </div>
            </div>
        </aside>
    );
}
