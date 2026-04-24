import Card from '@/Components/Card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Index({ stats, charts }) {
    return (
        <AuthenticatedLayout title="Statistiques globales">
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {Object.entries(stats).map(([key, value]) => (
                    <Card key={key} title={key.replaceAll('_', ' ')}><p className="text-3xl font-bold">{value}</p></Card>
                ))}
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
                {charts.map((item) => (
                    <Card key={item.label} title={item.label}>
                        <div className="space-y-2">
                            <div className="h-3 rounded-full bg-slate-100">
                                <div className="h-3 rounded-full bg-indigo-600" style={{ width: `${Math.min(item.value * 8, 100)}%` }} />
                            </div>
                            <p className="text-sm text-slate-600">{item.value} enregistrements</p>
                        </div>
                    </Card>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
