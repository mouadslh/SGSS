// /Users/mac/Documents/SGSS/resources/js/Pages/Entreprise/EtudiantProfil.jsx
import Badge from '@/Components/Badge';
import Button from '@/Components/Button';
import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, useForm } from '@inertiajs/react';

function formatDateRange(startDate, endDate) {
    const start = startDate ? new Date(startDate).toLocaleDateString('fr-FR') : 'N/A';
    const end = endDate ? new Date(endDate).toLocaleDateString('fr-FR') : 'Present';

    return `${start} - ${end}`;
}

export default function EtudiantProfil({ etudiant, candidature }) {
    const { patch, processing } = useForm();

    const updateStatus = (status) => {
        if (!candidature?.id) return;

        patch(route('entreprise.candidatures.update', candidature.id), {
            data: {
                statut: status,
                encadrant_id: null,
            },
        });
    };

    return (
        <AuthenticatedLayout title="Profil étudiant">
            <div className="space-y-6">
                <Card title="Infos personnelles" subtitle="Fiche de consultation en lecture seule.">
                    <div className="grid gap-3 md:grid-cols-2">
                        <p className="text-sm text-slate-700"><span className="font-semibold">Nom:</span> {etudiant.name}</p>
                        <p className="text-sm text-slate-700"><span className="font-semibold">Email:</span> {etudiant.email}</p>
                        <p className="text-sm text-slate-700"><span className="font-semibold">Téléphone:</span> {etudiant.phone || 'Non renseigné'}</p>
                        <p className="text-sm text-slate-700"><span className="font-semibold">Adresse:</span> {etudiant.address || 'Non renseignée'}</p>
                    </div>
                    <p className="mt-3 text-sm text-slate-700">
                        <span className="font-semibold">LinkedIn:</span>{' '}
                        {etudiant.linkedin_url ? (
                            <a href={etudiant.linkedin_url} className="text-indigo-600 hover:text-indigo-700" target="_blank" rel="noreferrer">
                                {etudiant.linkedin_url}
                            </a>
                        ) : (
                            'Non renseigné'
                        )}
                    </p>
                </Card>

                <Card title="Formation & compétences" subtitle="Parcours académique et compétences déclarées.">
                    <div className="grid gap-3 md:grid-cols-2">
                        <p className="text-sm text-slate-700"><span className="font-semibold">Diplôme:</span> {etudiant.degree || 'N/A'}</p>
                        <p className="text-sm text-slate-700"><span className="font-semibold">Etablissement:</span> {etudiant.institution_name || 'N/A'}</p>
                        <p className="text-sm text-slate-700"><span className="font-semibold">Filiere:</span> {etudiant.field_of_study || 'N/A'}</p>
                        <p className="text-sm text-slate-700"><span className="font-semibold">Année d'obtention:</span> {etudiant.graduation_year || 'N/A'}</p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                        {(etudiant.skills ?? []).length ? etudiant.skills.map((skill, index) => (
                            <Badge key={`skill-${index}`} variant="neutral">{skill}</Badge>
                        )) : <p className="text-sm text-slate-500">Aucune compétence renseignée.</p>}
                    </div>
                </Card>

                <Card title="Expériences & projets" subtitle="Historique des expériences du candidat.">
                    <div className="space-y-3">
                        {(etudiant.experiences ?? []).length ? etudiant.experiences.map((experience, index) => (
                            <div key={`exp-${index}`} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                                <p className="text-sm font-semibold text-slate-900">{experience.title || 'Sans titre'}</p>
                                <p className="mt-1 text-sm text-slate-600">{experience.description || 'Aucune description.'}</p>
                                <p className="mt-1 text-xs text-slate-500">{formatDateRange(experience.start_date, experience.end_date)}</p>
                            </div>
                        )) : <p className="text-sm text-slate-500">Aucune expérience renseignée.</p>}
                    </div>
                </Card>

                <Card title="Actions" subtitle="Téléchargement du CV et décision de candidature.">
                    <div className="flex flex-wrap items-center gap-3">
                        <a
                            href={route('entreprise.etudiants.cv.download', etudiant.id)}
                            className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold ${etudiant.has_cv ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'cursor-not-allowed bg-slate-200 text-slate-500'}`}
                            title={etudiant.has_cv ? 'Télécharger le CV' : 'Aucun CV disponible'}
                            onClick={(event) => {
                                if (!etudiant.has_cv) {
                                    event.preventDefault();
                                }
                            }}
                        >
                            Télécharger le CV
                        </a>
                        {candidature?.statut === 'en_attente' && (
                            <>
                                <Button type="button" disabled={processing} onClick={() => updateStatus('acceptee')}>Accepter la candidature</Button>
                                <button type="button" disabled={processing} onClick={() => updateStatus('refusee')} className="inline-flex items-center justify-center rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60">
                                    Refuser
                                </button>
                            </>
                        )}
                        <Link href={route('entreprise.candidatures.index')} className="text-sm font-medium text-slate-600 hover:text-slate-700">
                            Retour aux candidatures
                        </Link>
                    </div>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
