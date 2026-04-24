// /Users/mac/Documents/SGSS/resources/js/Pages/Entreprise/Rapports/Index.jsx
import Badge from '@/Components/Badge';
import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link } from '@inertiajs/react';

export default function Index({ rapports }) {
    return (
        <AuthenticatedLayout title="Rapports stagiaires">
            <div className="space-y-4">
                {rapports.map((rapport) => (
                    <Card key={rapport.id} title={rapport.etudiant?.name} subtitle={rapport.convention?.candidature?.offre?.titre}>
                        <div className="flex items-center justify-between">
                            <div className="flex gap-2">
                                <Badge variant={rapport.encadrant_status === 'approved' ? 'success' : rapport.encadrant_status === 'rejected' ? 'danger' : 'warning'}>
                                    Encadrant: {rapport.encadrant_status}
                                </Badge>
                                <Badge variant={rapport.entreprise_status === 'approved' ? 'success' : rapport.entreprise_status === 'rejected' ? 'danger' : 'warning'}>
                                    Entreprise: {rapport.entreprise_status}
                                </Badge>
                            </div>
                            <Link href={route('entreprise.rapports.show', rapport.id)} className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">
                                Ouvrir
                            </Link>
                        </div>
                    </Card>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
