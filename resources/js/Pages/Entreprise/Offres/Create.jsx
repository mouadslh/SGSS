import Button from '@/Components/Button';
import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useForm } from '@inertiajs/react';

function OffreForm({ data, setData }) {
    return <>
        <input className="rounded-lg border-slate-300" value={data.titre} onChange={(e) => setData('titre', e.target.value)} placeholder="Titre" />
        <textarea className="min-h-28 rounded-lg border-slate-300" value={data.description} onChange={(e) => setData('description', e.target.value)} placeholder="Description" />
        <input className="rounded-lg border-slate-300" value={data.competences_requises.join(', ')} onChange={(e) => setData('competences_requises', e.target.value.split(',').map((item) => item.trim()).filter(Boolean))} placeholder="Compétences" />
        <div className="grid gap-4 md:grid-cols-4">
            <input className="rounded-lg border-slate-300" value={data.lieu} onChange={(e) => setData('lieu', e.target.value)} placeholder="Lieu" />
            <input type="number" className="rounded-lg border-slate-300" value={data.duree_mois} onChange={(e) => setData('duree_mois', e.target.value)} placeholder="Durée" />
            <input type="date" className="rounded-lg border-slate-300" value={data.date_debut} onChange={(e) => setData('date_debut', e.target.value)} />
            <input type="date" className="rounded-lg border-slate-300" min={data.date_debut || undefined} value={data.date_fin_candidature} onChange={(e) => setData('date_fin_candidature', e.target.value)} />
        </div>
        <select className="rounded-lg border-slate-300" value={data.statut} onChange={(e) => setData('statut', e.target.value)}>
            <option value="active">Active</option>
            <option value="fermee">Fermée</option>
            <option value="archivee">Archivée</option>
        </select>
    </>;
}

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({ titre: '', description: '', competences_requises: [], lieu: '', duree_mois: 3, date_debut: '', date_fin_candidature: '', statut: 'active' });

    return (
        <AuthenticatedLayout title="Créer une offre">
            <Card title="Nouvelle offre de stage">
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); post(route('entreprise.offres.store')); }}>
                    <OffreForm data={data} setData={setData} />
                    {Object.keys(errors).length > 0 && (
                        <div className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700">
                            {Object.values(errors)[0]}
                        </div>
                    )}
                    <Button disabled={processing}>Créer l'offre</Button>
                </form>
            </Card>
        </AuthenticatedLayout>
    );
}
