import Badge from '@/Components/Badge';
import Button from '@/Components/Button';
import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, useForm } from '@inertiajs/react';

function ActionForm({ candidature, encadrants }) {
    const hasEncadrants = encadrants.length > 0;
    const { data, setData, patch, processing } = useForm({
        statut: 'acceptee',
        encadrant_id: encadrants[0]?.id?.toString() ?? '',
    });

    const submit = (e) => {
        e.preventDefault();
        patch(route('entreprise.candidatures.update', candidature.id), {
            data: {
                ...data,
                encadrant_id: data.statut === 'acceptee' ? (data.encadrant_id || null) : null,
            },
        });
    };

    return (
        <form className="mt-4 flex flex-col gap-3 md:flex-row" onSubmit={submit}>
            <select className="rounded-lg border-slate-300" value={data.statut} onChange={(e) => setData('statut', e.target.value)}>
                <option value="acceptee">Accepter</option>
                <option value="refusee">Refuser</option>
            </select>
            <select
                className="rounded-lg border-slate-300"
                value={data.encadrant_id}
                onChange={(e) => setData('encadrant_id', e.target.value || null)}
                disabled={data.statut !== 'acceptee' || !hasEncadrants}
            >
                <option value="" disabled>
                    {hasEncadrants ? 'Choisir un encadrant' : 'Aucun encadrant disponible'}
                </option>
                {encadrants.map((encadrant) => <option key={encadrant.id} value={encadrant.id}>{encadrant.user.name}</option>)}
            </select>
            <Button disabled={processing || (data.statut === 'acceptee' && (!hasEncadrants || !data.encadrant_id))}>Valider</Button>
        </form>
    );
}

export default function Index({ candidatures, encadrants }) {
    return (
        <AuthenticatedLayout title="Candidatures reçues">
            <div className="space-y-4">
                {candidatures.map((candidature) => (
                    <Card key={candidature.id} title={candidature.etudiant.user.name} subtitle={candidature.offre.titre}>
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-slate-600">{candidature.lettre_motivation}</p>
                            <Badge variant={candidature.statut === 'acceptee' ? 'success' : candidature.statut === 'refusee' ? 'danger' : 'warning'}>{candidature.statut}</Badge>
                        </div>
                        <div className="mt-2">
                            <Link
                                href={route('entreprise.etudiants.show', { etudiant: candidature.etudiant.user.id, candidature: candidature.id })}
                                className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                            >
                                Voir le profil
                            </Link>
                        </div>
                        <ActionForm candidature={candidature} encadrants={encadrants} />
                    </Card>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
