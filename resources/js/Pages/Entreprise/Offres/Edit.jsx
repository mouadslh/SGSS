import Button from '@/Components/Button';
import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useForm } from '@inertiajs/react';

export default function Edit({ offre }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        ...offre,
        competences_requises: offre.competences_requises ?? [],
        date_debut: offre.date_debut ? offre.date_debut.slice(0, 10) : '',
        date_fin_candidature: offre.date_fin_candidature ? offre.date_fin_candidature.slice(0, 10) : '',
    });

    return (
        <AuthenticatedLayout title="Modifier une offre">
            <Card title="Mise à jour de l'offre">
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); post(route('entreprise.offres.update', offre.id)); }}>
                    <input className="w-full rounded-lg border-slate-300" value={data.titre} onChange={(e) => setData('titre', e.target.value)} placeholder="Titre" />
                    <textarea className="min-h-28 w-full rounded-lg border-slate-300" value={data.description} onChange={(e) => setData('description', e.target.value)} placeholder="Description" />
                    <input className="w-full rounded-lg border-slate-300" value={data.competences_requises.join(', ')} onChange={(e) => setData('competences_requises', e.target.value.split(',').map((item) => item.trim()).filter(Boolean))} placeholder="Compétences" />
                    <div className="grid gap-4 md:grid-cols-4">
                        <input className="rounded-lg border-slate-300" value={data.lieu} onChange={(e) => setData('lieu', e.target.value)} placeholder="Lieu" />
                        <input type="number" className="rounded-lg border-slate-300" value={data.duree_mois} onChange={(e) => setData('duree_mois', e.target.value)} />
                        <input type="date" className="rounded-lg border-slate-300" value={data.date_debut} onChange={(e) => setData('date_debut', e.target.value)} />
                        <input type="date" className="rounded-lg border-slate-300" min={data.date_debut || undefined} value={data.date_fin_candidature} onChange={(e) => setData('date_fin_candidature', e.target.value)} />
                    </div>
                    <select className="rounded-lg border-slate-300" value={data.statut} onChange={(e) => setData('statut', e.target.value)}>
                        <option value="active">Active</option>
                        <option value="fermee">Fermée</option>
                        <option value="archivee">Archivée</option>
                    </select>
                    {Object.keys(errors).length > 0 && (
                        <div className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700">
                            {Object.values(errors)[0]}
                        </div>
                    )}
                    <Button disabled={processing}>Enregistrer</Button>
                </form>
            </Card>
        </AuthenticatedLayout>
    );
}
