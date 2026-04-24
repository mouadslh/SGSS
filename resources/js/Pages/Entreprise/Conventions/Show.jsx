import Badge from '@/Components/Badge';
import Button from '@/Components/Button';
import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useForm } from '@inertiajs/react';

export default function Show({ convention }) {
    const { post, processing } = useForm({ signature_entreprise: true });

    return (
        <AuthenticatedLayout title="Convention de stage">
            <Card title={convention.sujet} subtitle={convention.candidature.etudiant.user.name}>
                <div className="mb-4 flex flex-wrap gap-2">
                    <Badge variant="info">{convention.statut}</Badge>
                    <Badge variant={convention.signature_entreprise ? 'success' : 'warning'}>Entreprise</Badge>
                    <Badge variant={convention.signature_admin ? 'success' : 'warning'}>Administration</Badge>
                </div>
                <p className="text-sm text-slate-600">Je confirme avoir lu et approuvé la convention de stage.</p>
                <form className="mt-4" onSubmit={(e) => { e.preventDefault(); post(route('entreprise.conventions.sign', convention.id)); }}>
                    <label className="flex items-center gap-3 text-sm text-slate-700"><input type="checkbox" checked readOnly /> Signature entreprise</label>
                    <Button className="mt-4" disabled={processing}>Signer la convention</Button>
                </form>
            </Card>
        </AuthenticatedLayout>
    );
}
