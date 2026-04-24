import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { usePage } from '@inertiajs/react';

const titles = {
    etudiant: 'Dashboard Étudiant',
    entreprise: 'Dashboard Entreprise',
    encadrant: 'Dashboard Encadrant',
    admin: 'Dashboard Administrateur',
};

export default function Dashboard({ role, stats }) {
    const { auth } = usePage().props;
    const entries = Object.entries(stats ?? {});

    return (
        <AuthenticatedLayout title={titles[role] ?? 'Dashboard'}>
            <div className="mb-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-sky-500 p-6 text-white">
                <h3 className="text-xl font-semibold">Bienvenue {auth.user.name}</h3>
                <p className="mt-2 text-sm text-indigo-50">Votre espace SGSS centralise les offres, candidatures, conventions, journaux et évaluations.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {entries.map(([key, value]) => (
                    <Card key={key} title={key.replaceAll('_', ' ')}>
                        <p className="text-3xl font-bold text-slate-900">{value}</p>
                    </Card>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
