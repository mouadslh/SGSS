import Button from '@/Components/Button';
import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useForm } from '@inertiajs/react';

export default function Validate({ convention }) {
    const { data, setData, post, processing } = useForm({ _method: 'patch', sujet: convention.sujet, decision: 'validee_encadrant' });

    return (
        <AuthenticatedLayout title="Validation thématique">
            <Card title={convention.candidature.etudiant.user.name} subtitle={convention.candidature.offre.entreprise.user.name}>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); post(route('encadrant.conventions.update', convention.id)); }}>
                    <input className="w-full rounded-lg border-slate-300" value={data.sujet} onChange={(e) => setData('sujet', e.target.value)} placeholder="Sujet" />
                    <select className="rounded-lg border-slate-300" value={data.decision} onChange={(e) => setData('decision', e.target.value)}>
                        <option value="validee_encadrant">Approuver</option>
                        <option value="en_attente">Demander une révision</option>
                    </select>
                    <Button disabled={processing}>Enregistrer la décision</Button>
                </form>
            </Card>
        </AuthenticatedLayout>
    );
}
