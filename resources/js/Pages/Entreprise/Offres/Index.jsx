import Badge from '@/Components/Badge';
import Button from '@/Components/Button';
import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, router } from '@inertiajs/react';

export default function Index({ offres }) {
    return (
        <AuthenticatedLayout title="Offres entreprise">
            <div className="mb-6 flex justify-end"><Link href={route('entreprise.offres.create')}><Button>Nouvelle offre</Button></Link></div>
            <div className="space-y-4">
                {offres.map((offre) => (
                    <Card key={offre.id} title={offre.titre} subtitle={offre.lieu}>
                        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                            <div className="flex flex-wrap gap-2">
                                <Badge variant="info">{offre.statut}</Badge>
                                <Badge variant="neutral">{offre.duree_mois} mois</Badge>
                            </div>
                            <div className="flex gap-3">
                                <Link className="text-sm font-semibold text-indigo-600" href={route('entreprise.offres.edit', offre.id)}>Modifier</Link>
                                <button className="text-sm font-semibold text-rose-600" onClick={() => router.delete(route('entreprise.offres.destroy', offre.id))}>Supprimer</button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
