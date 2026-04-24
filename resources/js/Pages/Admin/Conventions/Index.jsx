import Badge from '@/Components/Badge';
import Button from '@/Components/Button';
import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { router } from '@inertiajs/react';

export default function Index({ conventions }) {
    return (
        <AuthenticatedLayout title="Validation finale des conventions">
            <div className="space-y-4">
                {conventions.map((convention) => (
                    <Card key={convention.id} title={convention.sujet} subtitle={convention.candidature.etudiant.user.name}>
                        <div className="mb-4 flex flex-wrap gap-2">
                            <Badge variant="info">{convention.statut}</Badge>
                            <Badge variant={convention.signature_entreprise ? 'success' : 'warning'}>Entreprise</Badge>
                            <Badge variant={convention.signature_admin ? 'success' : 'warning'}>Admin</Badge>
                        </div>
                        <Button type="button" onClick={() => router.patch(route('admin.conventions.approve', convention.id))}>Valider définitivement</Button>
                    </Card>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
