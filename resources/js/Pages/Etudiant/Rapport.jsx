// /Users/mac/Documents/SGSS/resources/js/Pages/Etudiant/Rapport.jsx
import Button from '@/Components/Button';
import Card from '@/Components/Card';
import ConventionStepper from '@/Components/ConventionStepper';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useForm } from '@inertiajs/react';

export default function Rapport({ convention, rapport }) {
    const form = useForm({ file: null });

    const canUpload = !rapport || rapport.encadrant_status === 'rejected' || rapport.entreprise_status === 'rejected';
    const fullyApproved = rapport?.encadrant_status === 'approved' && rapport?.entreprise_status === 'approved';
    const rejectionComment = rapport?.encadrant_comment || rapport?.entreprise_comment;

    const submit = (event) => {
        event.preventDefault();
        form.post(route('etudiant.rapport.store'), { forceFormData: true });
    };

    return (
        <AuthenticatedLayout title="Rapport final">
            <div className="space-y-6">
                <Card title="Etat du workflow" subtitle="Suivez les validations encadrant/entreprise avant generation de convention.">
                    <ConventionStepper rapport={rapport} />
                </Card>

                {!convention && (
                    <Card title="Aucune convention active" subtitle="Votre convention doit etre creee avant de soumettre un rapport." />
                )}

                {convention && canUpload && (
                    <Card title="Soumettre votre rapport final" subtitle="PDF uniquement, 10MB max.">
                        {rejectionComment && (
                            <div className="mb-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-700">
                                Rapport rejete: {rejectionComment}
                            </div>
                        )}
                        <form onSubmit={submit} className="space-y-4">
                            <input
                                type="file"
                                accept="application/pdf"
                                onChange={(event) => form.setData('file', event.target.files?.[0] ?? null)}
                                className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm"
                            />
                            <Button disabled={form.processing}>Envoyer le rapport</Button>
                        </form>
                    </Card>
                )}

                {convention && !canUpload && !fullyApproved && (
                    <Card title="Validation en cours" subtitle="Votre rapport a ete soumis.">
                        <p className="text-sm text-slate-600">En attente de validation encadrant / entreprise.</p>
                    </Card>
                )}

                {fullyApproved && convention && (
                    <Card title="Convention disponible" subtitle="Les deux parties ont valide votre stage.">
                        <a
                            href={route('etudiant.conventions.download', convention.id)}
                            className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                        >
                            Telecharger votre convention (.docx)
                        </a>
                    </Card>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
