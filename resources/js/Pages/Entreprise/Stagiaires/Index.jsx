import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Index({ conventions }) {
    return (
        <AuthenticatedLayout title="Suivi des stagiaires">
            <div className="space-y-4">
                {conventions.map((convention) => (
                    <Card key={convention.id} title={convention.candidature.etudiant.user.name} subtitle={convention.sujet}>
                        <div className="space-y-3 text-sm text-slate-600">
                            {(convention.journaux_de_bord ?? convention.journauxDeBord ?? []).slice(0, 3).map((journal) => (
                                <div key={journal.id} className="rounded-xl bg-slate-50 p-3">
                                    <p className="font-semibold text-slate-900">{journal.date_entree}</p>
                                    <p className="mt-1">{journal.contenu}</p>
                                </div>
                            ))}
                        </div>
                    </Card>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
