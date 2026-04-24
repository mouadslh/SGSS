import Badge from '@/Components/Badge';
import Button from '@/Components/Button';
import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useForm } from '@inertiajs/react';

export default function Show({ offre }) {
    const { data, setData, post, processing, errors } = useForm({ lettre_motivation: '' });

    const submit = (e) => {
        e.preventDefault();
        post(route('etudiant.candidatures.store', offre.id));
    };

    return (
        <AuthenticatedLayout title={offre.titre}>
            <Card title={offre.titre} subtitle={offre.entreprise?.raison_sociale}>
                <p className="text-sm text-slate-600">{offre.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                    {(offre.competences_requises ?? []).map((skill) => <Badge key={skill} variant="info">{skill}</Badge>)}
                </div>
                <form className="mt-6 space-y-4" onSubmit={submit}>
                    <textarea className="min-h-32 w-full rounded-lg border-slate-300" value={data.lettre_motivation} onChange={(e) => setData('lettre_motivation', e.target.value)} placeholder="Lettre de motivation" />
                    {errors.lettre_motivation && <p className="text-sm text-rose-600">{errors.lettre_motivation}</p>}
                    <Button disabled={processing}>Postuler</Button>
                </form>
            </Card>
        </AuthenticatedLayout>
    );
}
