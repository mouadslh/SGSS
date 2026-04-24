import Badge from '@/Components/Badge';
import Button from '@/Components/Button';
import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, router } from '@inertiajs/react';

export default function Index({ offres, filters, smartMatching = false }) {
    return (
        <AuthenticatedLayout title={smartMatching ? 'Smart matching' : 'Offres de stage'}>
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <input
                    defaultValue={filters?.competence ?? ''}
                    onBlur={(e) => router.get(route('etudiant.offres.index'), { competence: e.target.value }, { preserveState: true })}
                    placeholder="Filtrer par compétence"
                    className="rounded-xl border-slate-300"
                />
                <Link href={route('etudiant.offres.matching')}><Button type="button">Lancer le matching</Button></Link>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
                {offres.map((offre) => (
                    <Card key={offre.id} title={offre.titre} subtitle={offre.entreprise?.raison_sociale ?? offre.entreprise}>
                        <div className="space-y-3">
                            <p className="text-sm text-slate-600">{offre.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {(offre.competences_requises ?? []).map((skill) => <Badge key={skill} variant="info">{skill}</Badge>)}
                                {offre.match_score !== undefined && <Badge variant="success">{offre.match_score}% match</Badge>}
                            </div>
                            <Link href={route('etudiant.offres.show', offre.id)} className="text-sm font-semibold text-indigo-600">Voir le détail</Link>
                        </div>
                    </Card>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
