import Button from '@/Components/Button';
import Card from '@/Components/Card';
import TextInput from '@/Components/TextInput';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useForm } from '@inertiajs/react';

export default function Edit({ profil }) {
    const { data, setData, post, processing } = useForm({
        _method: 'patch',
        cin: profil?.cin ?? '',
        filiere: profil?.filiere ?? '',
        niveau: profil?.niveau ?? '',
        competences: profil?.competences ?? [],
        cv: null,
        photo: null,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('etudiant.profil.update'));
    };

    return (
        <AuthenticatedLayout title="Mon profil">
            <Card title="Informations académiques" subtitle="Mettez à jour vos compétences et vos documents.">
                <form className="space-y-4" onSubmit={submit}>
                    <div className="grid gap-4 md:grid-cols-3">
                        <TextInput value={data.cin} onChange={(e) => setData('cin', e.target.value)} placeholder="CIN" />
                        <TextInput value={data.filiere} onChange={(e) => setData('filiere', e.target.value)} placeholder="Filière" />
                        <TextInput value={data.niveau} onChange={(e) => setData('niveau', e.target.value)} placeholder="Niveau" />
                    </div>
                    <textarea className="min-h-32 w-full rounded-lg border-slate-300" value={data.competences.join(', ')} onChange={(e) => setData('competences', e.target.value.split(',').map((item) => item.trim()).filter(Boolean))} placeholder="Compétences séparées par une virgule" />
                    <div className="grid gap-4 md:grid-cols-2">
                        <input type="file" onChange={(e) => setData('cv', e.target.files[0])} className="rounded-lg border border-slate-300 bg-white p-3 text-sm" />
                        <input type="file" onChange={(e) => setData('photo', e.target.files[0])} className="rounded-lg border border-slate-300 bg-white p-3 text-sm" />
                    </div>
                    <Button disabled={processing}>Enregistrer</Button>
                </form>
            </Card>
        </AuthenticatedLayout>
    );
}
