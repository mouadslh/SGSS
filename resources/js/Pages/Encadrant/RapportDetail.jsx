// /Users/mac/Documents/SGSS/resources/js/Pages/Encadrant/RapportDetail.jsx
import Badge from '@/Components/Badge';
import Button from '@/Components/Button';
import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, useForm } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function RapportDetail({ rapport }) {
    const [showReject, setShowReject] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [rapportData, setRapportData] = useState(rapport);
    const form = useForm({ comment: '' });

    useEffect(() => {
        let active = true;

        const fetchRapport = async () => {
            try {
                setLoading(true);
                const response = await fetch(route('api.encadrant.rapports.show', rapport.id), {
                    headers: { Accept: 'application/json' },
                });

                if (!response.ok) {
                    throw new Error('Impossible de charger le detail du rapport.');
                }

                const payload = await response.json();
                if (active) {
                    console.log('Rapport payload', payload.data);
                    setRapportData(payload.data ?? rapport);
                    setError('');
                }
            } catch (err) {
                if (active) {
                    setError(err.message || 'Erreur serveur.');
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        fetchRapport();

        return () => {
            active = false;
        };
    }, [rapport.id]);

    const approve = () => form.patch(route('encadrant.rapports.approve', rapportData.id));
    const reject = (event) => {
        event.preventDefault();
        form.patch(route('encadrant.rapports.reject', rapportData.id));
    };

    const profile = rapportData?.etudiant;
    const fallbackProfile = rapportData?.etudiant?.etudiant;
    const status = rapportData?.encadrant_status;

    return (
        <AuthenticatedLayout title="Détail du rapport">
            <div className="space-y-6">
                {loading && (
                    <Card title="Chargement">
                        <p className="text-sm text-slate-600">Chargement des informations du rapport...</p>
                    </Card>
                )}
                {!loading && error && (
                    <Card title="Erreur">
                        <p className="text-sm text-rose-700">{error}</p>
                    </Card>
                )}

                <Card title="Profil étudiant" subtitle="Synthese rapide du candidat.">
                    <div className="grid gap-2 text-sm text-slate-700 md:grid-cols-2">
                        <p><span className="font-semibold">Nom:</span> {profile?.name || 'N/A'}</p>
                        <p><span className="font-semibold">Email:</span> {profile?.email || 'N/A'}</p>
                        <p><span className="font-semibold">Téléphone:</span> {profile?.phone || fallbackProfile?.phone || 'N/A'}</p>
                        <p><span className="font-semibold">Formation:</span> {profile?.formation || fallbackProfile?.field_of_study || 'N/A'}</p>
                    </div>
                    <div className="mt-4 flex items-center gap-3">
                        <Link href={route('encadrant.rapports.index')} className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
                            Retour liste rapports
                        </Link>
                        <span className="text-sm font-medium text-slate-500">Voir profil complet dans la fiche rapport</span>
                    </div>
                </Card>

                <Card title="Lecture du rapport" subtitle="Previsualisation PDF et telechargement.">
                    <iframe
                        src={route('encadrant.rapports.preview', rapportData.id)}
                        title="Apercu rapport"
                        className="h-[600px] w-full rounded-lg border border-slate-200"
                    />
                    <div className="mt-3">
                        <a href={route('encadrant.rapports.download', rapportData.id)} className="inline-flex rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-900">
                            Télécharger le rapport
                        </a>
                    </div>
                </Card>

                <Card title="Décision encadrant" subtitle="Validez ou rejetez le stage.">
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
                            <p className="text-sm text-rose-700">{rapportData.encadrant_comment}</p>
                        </div>
                    )}
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
