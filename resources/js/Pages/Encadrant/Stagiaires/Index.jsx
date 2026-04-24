import Badge from '@/Components/Badge';
import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function Index({ conventions = [], alertesOnly = false }) {
    const [items, setItems] = useState(conventions);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;

        const fetchStagiaires = async () => {
            try {
                setLoading(true);
                const response = await fetch(route('api.encadrant.stagiaires.index'), {
                    headers: { Accept: 'application/json' },
                });

                if (!response.ok) {
                    throw new Error('Impossible de charger la liste des stagiaires.');
                }

                const payload = await response.json();
                if (active) {
                    setItems(payload.data ?? []);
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

        fetchStagiaires();

        return () => {
            active = false;
        };
    }, []);

    return (
        <AuthenticatedLayout title={alertesOnly ? 'Alertes journaux' : 'Étudiants affectés'}>
            <div className="space-y-4">
                {loading && (
                    <Card title="Chargement">
                        <p className="text-sm text-slate-600">Chargement des stagiaires...</p>
                    </Card>
                )}
                {!loading && error && (
                    <Card title="Erreur">
                        <p className="text-sm text-rose-700">{error}</p>
                    </Card>
                )}
                {!loading && !error && items.length === 0 && (
                    <Card title="Aucun stagiaire">
                        <p className="text-sm text-slate-600">Aucun stagiaire n'est actuellement affecte a votre profil.</p>
                    </Card>
                )}
                {!loading && !error && items.map((convention) => (
                    <Card key={convention.id} title={convention.etudiant ?? convention.candidature?.etudiant?.user?.name} subtitle={convention.sujet}>
                        <div className="flex items-center justify-between">
                            <div className="flex flex-wrap gap-2">
                                <Badge variant={convention.retard ? 'danger' : 'success'}>{convention.retard ? 'Journal en retard' : 'À jour'}</Badge>
                                <Badge variant="info">{convention.statut}</Badge>
                            </div>
                            <div className="flex gap-3 text-sm font-semibold text-indigo-600">
                                <Link href={route('encadrant.journaux.show', convention.id)}>Journaux</Link>
                                <Link href={route('encadrant.conventions.validate', convention.id)}>Convention</Link>
                                <Link href={route('encadrant.evaluations.create', convention.id)}>Évaluer</Link>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
