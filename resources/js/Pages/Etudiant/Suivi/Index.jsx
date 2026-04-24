import Badge from '@/Components/Badge';
import Button from '@/Components/Button';
import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useForm } from '@inertiajs/react';

export default function Index({ convention, journaux, rapport }) {
    const conventionForm = useForm({
        _method: 'patch',
        sujet: convention?.sujet ?? '',
        date_debut: convention?.date_debut ? convention.date_debut.slice(0, 10) : '',
        date_fin: convention?.date_fin ? convention.date_fin.slice(0, 10) : '',
    });
    const journalForm = useForm({ contenu: '', date_entree: '' });
    const rapportForm = useForm({ rapport: null });

    return (
        <AuthenticatedLayout title="Suivi de stage">
            {!convention ? <Card title="Dossier" subtitle="Aucune convention active pour le moment." /> : <div className="space-y-6">
                <Card title="Convention" subtitle="Suivez l'avancement administratif de votre stage.">
                    <div className="mb-4 flex flex-wrap gap-2">
                        <Badge variant="info">{convention.statut}</Badge>
                        <Badge variant={convention.signature_entreprise ? 'success' : 'warning'}>Signature entreprise</Badge>
                        <Badge variant={convention.signature_admin ? 'success' : 'warning'}>Signature admin</Badge>
                    </div>
                    <form className="grid gap-4 md:grid-cols-3" onSubmit={(e) => { e.preventDefault(); conventionForm.post(route('etudiant.suivi.convention.update', convention.id)); }}>
                        <input className="rounded-lg border-slate-300" value={conventionForm.data.sujet} onChange={(e) => conventionForm.setData('sujet', e.target.value)} placeholder="Sujet" />
                        <input type="date" className="rounded-lg border-slate-300" value={conventionForm.data.date_debut} onChange={(e) => conventionForm.setData('date_debut', e.target.value)} />
                        <input type="date" className="rounded-lg border-slate-300" value={conventionForm.data.date_fin} onChange={(e) => conventionForm.setData('date_fin', e.target.value)} />
                        <Button className="md:col-span-3">Mettre à jour la convention</Button>
                    </form>
                </Card>
                <Card title="Journal de bord" subtitle="Déposez une nouvelle entrée hebdomadaire.">
                    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); journalForm.post(route('etudiant.suivi.journal.store', convention.id)); }}>
                        <input type="date" className="rounded-lg border-slate-300" value={journalForm.data.date_entree} onChange={(e) => journalForm.setData('date_entree', e.target.value)} />
                        <textarea className="min-h-28 w-full rounded-lg border-slate-300" value={journalForm.data.contenu} onChange={(e) => journalForm.setData('contenu', e.target.value)} placeholder="Décrivez vos activités" />
                        <Button>Ajouter l'entrée</Button>
                    </form>
                    <div className="mt-6 space-y-3">
                        {journaux.map((journal) => (
                            <div key={journal.id} className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                                <p className="font-semibold text-slate-900">{journal.date_entree}</p>
                                <p className="mt-2">{journal.contenu}</p>
                            </div>
                        ))}
                    </div>
                </Card>
                <Card title="Rapport final" subtitle="Déposez votre version finale pour évaluation.">
                    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); rapportForm.post(route('etudiant.suivi.rapport.store', convention.id)); }}>
                        <input type="file" className="rounded-lg border border-slate-300 bg-white p-3 text-sm" onChange={(e) => rapportForm.setData('rapport', e.target.files[0])} />
                        <Button>Envoyer le rapport</Button>
                    </form>
                    {rapport && <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">Note: {rapport.note ?? 'En attente'} | Commentaire: {rapport.commentaire_encadrant ?? 'Pas encore évalué'}</div>}
                </Card>
            </div>}
        </AuthenticatedLayout>
    );
}
