import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Show({ convention }) {
    const journaux = convention.journaux_de_bord ?? convention.journauxDeBord ?? [];

    return (
        <AuthenticatedLayout title="Journal de bord étudiant">
            <div className="space-y-4">
                {journaux.map((journal) => (
                    <Card key={journal.id} title={journal.date_entree} subtitle={convention.candidature.etudiant.user.name}>
                        <p className="text-sm text-slate-600">{journal.contenu}</p>
                    </Card>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
