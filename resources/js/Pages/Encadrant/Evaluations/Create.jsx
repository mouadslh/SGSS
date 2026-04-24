import Button from '@/Components/Button';
import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useForm } from '@inertiajs/react';

export default function Create({ convention }) {
    const { data, setData, post, processing } = useForm({ note: convention.rapport?.note ?? '', commentaire_encadrant: convention.rapport?.commentaire_encadrant ?? '' });

    return (
        <AuthenticatedLayout title="Évaluation du rapport">
            <Card title={convention.candidature.etudiant.user.name} subtitle={convention.sujet}>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); post(route('encadrant.evaluations.store', convention.id)); }}>
                    <input type="number" min="0" max="20" step="0.5" className="w-full rounded-lg border-slate-300" value={data.note} onChange={(e) => setData('note', e.target.value)} placeholder="Note /20" />
                    <textarea className="min-h-28 w-full rounded-lg border-slate-300" value={data.commentaire_encadrant} onChange={(e) => setData('commentaire_encadrant', e.target.value)} placeholder="Commentaire" />
                    <Button disabled={processing}>Soumettre l'évaluation</Button>
                </form>
            </Card>
        </AuthenticatedLayout>
    );
}
