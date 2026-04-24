// /Users/mac/Documents/SGSS/resources/js/Pages/Entreprise/RapportDetail.jsx
import Badge from '@/Components/Badge';
import Button from '@/Components/Button';
import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function RapportDetail({ rapport }) {
    const [showReject, setShowReject] = useState(false);
    const [status, setStatus] = useState(rapport?.entreprise_status ?? 'pending');
    const [actionError, setActionError] = useState('');
    const [actionSuccess, setActionSuccess] = useState('');
    const form = useForm({ comment: '' });

    const approve = () => {
        const approveUrl = rapport?.id ? route('entreprise.rapports.approve', rapport.id) : null;
        console.log('Entreprise approve URL:', approveUrl, 'rapport.id:', rapport?.id);

        if (!approveUrl) {
            setActionError("Impossible d'approuver: identifiant de rapport introuvable.");
            return;
        }

        setActionError('');
        setActionSuccess('');
        form.patch(approveUrl, {
            preserveScroll: true,
            onSuccess: () => {
                setStatus('approved');
                setShowReject(false);
                setActionSuccess('Rapport approuve avec succes.');
            },
            onError: () => {
                setActionError("Echec de l'approbation. Verifiez la connexion et reessayez.");
            },
        });
    };
    const reject = (event) => {
        event.preventDefault();
        const rejectUrl = rapport?.id ? route('entreprise.rapports.reject', rapport.id) : null;

        if (!rejectUrl) {
            setActionError("Impossible de rejeter: identifiant de rapport introuvable.");
            return;
        }

        setActionError('');
        setActionSuccess('');
        form.patch(rejectUrl, {
            preserveScroll: true,
            onSuccess: () => {
                setStatus('rejected');
                setActionSuccess('Rapport rejete avec succes.');
            },
            onError: () => {
                setActionError('Le rejet a echoue. Merci de reessayer.');
            },
        });
    };

    const studentUser = rapport?.etudiant ?? rapport?.convention?.candidature?.etudiant?.user ?? null;
    const profile = studentUser?.etudiant ?? rapport?.convention?.candidature?.etudiant ?? null;
    const studentUserId = studentUser?.id;
    return (
        <AuthenticatedLayout title="Détail du rapport">
            <div className="space-y-6">
                <Card title="Profil étudiant" subtitle="Informations principales + CV.">
                    <div className="grid gap-2 text-sm text-slate-700 md:grid-cols-2">
                        <p><span className="font-semibold">Nom:</span> {studentUser?.name || 'N/A'}</p>
                        <p><span className="font-semibold">Email:</span> {studentUser?.email || 'N/A'}</p>
                        <p><span className="font-semibold">Téléphone:</span> {profile?.phone || 'N/A'}</p>
                        <p><span className="font-semibold">Formation:</span> {profile?.field_of_study || 'N/A'}</p>
                    </div>
                    <div className="mt-4 flex gap-3">
                        {studentUserId ? (
                            <>
                                <Link
                                    href={route('entreprise.etudiants.show', studentUserId)}
                                    className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                                >
                                    Voir profil complet
                                </Link>
                                <a
                                    href={route('entreprise.etudiants.cv.download', studentUserId)}
                                    className={`text-sm font-medium ${profile?.cv_path ? 'text-indigo-600 hover:text-indigo-700' : 'cursor-not-allowed text-slate-400'}`}
                                >
                                    Télécharger le CV
                                </a>
                            </>
                        ) : (
                            <span className="text-sm text-slate-500">Profil étudiant indisponible</span>
                        )}
                    </div>
                </Card>

                <Card title="Lecture du rapport" subtitle="Previsualisation PDF et telechargement.">
                    <iframe
                        src={route('entreprise.rapports.preview', rapport.id)}
                        title="Apercu rapport entreprise"
                        className="h-[600px] w-full rounded-lg border border-slate-200"
                    />
                    <div className="mt-3">
                        <a href={route('entreprise.rapports.download', rapport.id)} className="inline-flex rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-900">
                            Télécharger le rapport
                        </a>
                    </div>
                </Card>

                <Card title="Décision entreprise" subtitle="Validez ou rejetez le stage.">
                    {actionError && <p className="mb-3 text-sm text-rose-700">{actionError}</p>}
                    {actionSuccess && <p className="mb-3 text-sm text-emerald-700">{actionSuccess}</p>}
                    {status === 'pending' && (
                        <div className="space-y-3">
                            <div className="flex gap-3">
                                <Button type="button" className="bg-emerald-600 hover:bg-emerald-700" onClick={approve} disabled={form.processing}>
                                    Approuver le stage
                                </Button>
                                <button type="button" onClick={() => setShowReject((s) => !s)} className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700">
                                    Rejeter
                                </button>
                            </div>
                            {showReject && (
                                <form onSubmit={reject} className="space-y-3">
                                    <textarea
                                        value={form.data.comment}
                                        onChange={(event) => form.setData('comment', event.target.value)}
                                        className="min-h-24 w-full rounded-lg border-slate-300"
                                        placeholder="Commentaire obligatoire"
                                    />
                                    <Button disabled={form.processing}>Confirmer le rejet</Button>
                                </form>
                            )}
                        </div>
                    )}
                    {status === 'approved' && <Badge variant="success">Vous avez approuvé ce stage</Badge>}
                    {status === 'rejected' && (
                        <div className="space-y-2">
                            <Badge variant="danger">Vous avez rejeté ce stage</Badge>
                            <p className="text-sm text-rose-700">{rapport.entreprise_comment}</p>
                        </div>
                    )}
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
