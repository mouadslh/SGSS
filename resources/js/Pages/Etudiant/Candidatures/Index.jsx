import Badge from '@/Components/Badge';
import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

const variants = { en_attente: 'warning', acceptee: 'success', refusee: 'danger' };

export default function Index({ candidatures }) {
    return (
        <AuthenticatedLayout title="Mes candidatures">
            <div className="space-y-4">
                {candidatures.length === 0 && (
                    <Card title="Aucune candidature" subtitle="Vous n'avez encore postule a aucune offre de stage." />
                )}
                {candidatures.map((candidature) => (
                    <Card key={candidature.id} title={candidature.offre.titre} subtitle={candidature.offre.entreprise?.raison_sociale}>
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-slate-500">{candidature.lettre_motivation}</p>
                            <Badge variant={variants[candidature.statut]}>{candidature.statut}</Badge>
                        </div>
                    </Card>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
