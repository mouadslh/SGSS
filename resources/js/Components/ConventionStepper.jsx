// /Users/mac/Documents/SGSS/resources/js/Components/ConventionStepper.jsx
import Badge from '@/Components/Badge';

function getVariant(status) {
    if (status === 'approved') return 'success';
    if (status === 'rejected') return 'danger';
    return 'warning';
}

export default function ConventionStepper({ rapport }) {
    const encadrantStatus = rapport?.encadrant_status ?? 'pending';
    const entrepriseStatus = rapport?.entreprise_status ?? 'pending';
    const fullyApproved = encadrantStatus === 'approved' && entrepriseStatus === 'approved';

    return (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center gap-2 text-sm">
                <Badge variant="success">Rapport soumis ✓</Badge>
                <span className="text-slate-400">→</span>
                <Badge variant={getVariant(encadrantStatus)}>Encadrant {encadrantStatus}</Badge>
                <span className="text-slate-400">→</span>
                <Badge variant={getVariant(entrepriseStatus)}>Entreprise {entrepriseStatus}</Badge>
                <span className="text-slate-400">→</span>
                <Badge variant={fullyApproved ? 'success' : 'neutral'}>Convention disponible</Badge>
            </div>
        </div>
    );
}
