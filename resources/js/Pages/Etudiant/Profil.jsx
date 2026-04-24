// /Users/mac/Documents/SGSS/resources/js/Pages/Etudiant/Profil.jsx
import Button from '@/Components/Button';
import Card from '@/Components/Card';
import TextInput from '@/Components/TextInput';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, useForm } from '@inertiajs/react';

function SectionTitle({ children }) {
    return <h3 className="text-lg font-semibold text-slate-900">{children}</h3>;
}

export default function Profil({ profil }) {
    const profileForm = useForm({
        phone: profil?.phone ?? '',
        address: profil?.address ?? '',
        linkedin_url: profil?.linkedin_url ?? '',
        institution_name: profil?.institution_name ?? '',
        degree: profil?.degree ?? '',
        field_of_study: profil?.field_of_study ?? '',
        graduation_year: profil?.graduation_year ?? '',
        skills_text: (profil?.skills ?? []).join(', '),
        experiences: profil?.experiences?.length ? profil.experiences : [{ title: '', description: '', start_date: '', end_date: '' }],
    });

    const cvForm = useForm({
        cv: null,
    });

    const submitProfile = (event) => {
        event.preventDefault();

        profileForm.transform((data) => ({
            // Ignore completely empty experience rows to avoid backend validation failures.
            // This allows saving personal/academic sections even if experience inputs are blank.
            phone: data.phone || null,
            address: data.address || null,
            linkedin_url: data.linkedin_url || null,
            institution_name: data.institution_name || null,
            degree: data.degree || null,
            field_of_study: data.field_of_study || null,
            graduation_year: data.graduation_year ? Number(data.graduation_year) : null,
            skills: data.skills_text.split(',').map((item) => item.trim()).filter(Boolean),
            experiences: data.experiences
                .map((experience) => ({
                    title: experience.title || '',
                    description: experience.description || '',
                    start_date: experience.start_date || null,
                    end_date: experience.end_date || null,
                }))
                .filter((experience) => (
                    experience.title.trim() !== '' ||
                    (experience.description ?? '').trim() !== '' ||
                    experience.start_date !== null ||
                    experience.end_date !== null
                )),
        }));

        profileForm.put(route('etudiant.profil.update'));
    };

    const submitCv = (event) => {
        event.preventDefault();

        cvForm.post(route('etudiant.profil.cv.upload'), {
            forceFormData: true,
        });
    };

    const updateExperience = (index, field, value) => {
        const next = [...profileForm.data.experiences];
        next[index] = { ...next[index], [field]: value };
        profileForm.setData('experiences', next);
    };

    const addExperience = () => {
        profileForm.setData('experiences', [...profileForm.data.experiences, { title: '', description: '', start_date: '', end_date: '' }]);
    };

    const removeExperience = (index) => {
        if (profileForm.data.experiences.length === 1) {
            profileForm.setData('experiences', [{ title: '', description: '', start_date: '', end_date: '' }]);
            return;
        }

        profileForm.setData('experiences', profileForm.data.experiences.filter((_, itemIndex) => itemIndex !== index));
    };

    return (
        <AuthenticatedLayout title="Mon profil étudiant">
            <div className="space-y-6">
                <Card title="Infos personnelles" subtitle="Ces informations permettent a l'entreprise de vous contacter rapidement.">
                    <form onSubmit={submitProfile} className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-3">
                            <TextInput value={profil?.first_name ?? ''} readOnly className="w-full bg-slate-100" />
                            <TextInput value={profil?.last_name ?? ''} readOnly className="w-full bg-slate-100" />
                            <TextInput value={profil?.email ?? ''} readOnly className="w-full bg-slate-100" />
                        </div>
                        <div className="grid gap-4 md:grid-cols-2">
                            <TextInput value={profileForm.data.phone} onChange={(e) => profileForm.setData('phone', e.target.value)} placeholder="Téléphone" className="w-full" />
                            <TextInput value={profileForm.data.linkedin_url} onChange={(e) => profileForm.setData('linkedin_url', e.target.value)} placeholder="Lien LinkedIn" className="w-full" />
                        </div>
                        <TextInput value={profileForm.data.address} onChange={(e) => profileForm.setData('address', e.target.value)} placeholder="Adresse" className="w-full" />
                        <Button disabled={profileForm.processing}>Enregistrer</Button>
                    </form>
                </Card>

                <Card title="Formation & compétences" subtitle="Mettez en avant votre parcours académique et vos compétences techniques.">
                    <form onSubmit={submitProfile} className="space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">
                            <TextInput value={profileForm.data.institution_name} onChange={(e) => profileForm.setData('institution_name', e.target.value)} placeholder="Etablissement" className="w-full" />
                            <TextInput value={profileForm.data.degree} onChange={(e) => profileForm.setData('degree', e.target.value)} placeholder="Diplome" className="w-full" />
                        </div>
                        <div className="grid gap-4 md:grid-cols-2">
                            <TextInput value={profileForm.data.field_of_study} onChange={(e) => profileForm.setData('field_of_study', e.target.value)} placeholder="Filiere" className="w-full" />
                            <TextInput type="number" value={profileForm.data.graduation_year} onChange={(e) => profileForm.setData('graduation_year', e.target.value)} placeholder="Annee d'obtention" className="w-full" />
                        </div>
                        <textarea
                            className="min-h-24 w-full rounded-lg border-slate-300 text-sm"
                            value={profileForm.data.skills_text}
                            onChange={(e) => profileForm.setData('skills_text', e.target.value)}
                            placeholder="Competences separees par des virgules"
                        />
                        <Button disabled={profileForm.processing}>Enregistrer</Button>
                    </form>
                </Card>

                <Card title="Expériences & projets" subtitle="Ajoutez vos experiences significatives pour enrichir votre candidature.">
                    <form onSubmit={submitProfile} className="space-y-4">
                        {profileForm.data.experiences.map((experience, index) => (
                            <div key={`experience-${index}`} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                                <div className="mb-3 flex items-center justify-between">
                                    <SectionTitle>Expérience #{index + 1}</SectionTitle>
                                    <button type="button" onClick={() => removeExperience(index)} className="text-sm font-medium text-rose-600 hover:text-rose-700">- Retirer</button>
                                </div>
                                <div className="space-y-3">
                                    <TextInput value={experience.title} onChange={(e) => updateExperience(index, 'title', e.target.value)} placeholder="Titre" className="w-full" />
                                    <textarea
                                        className="min-h-20 w-full rounded-lg border-slate-300 text-sm"
                                        value={experience.description}
                                        onChange={(e) => updateExperience(index, 'description', e.target.value)}
                                        placeholder="Description"
                                    />
                                    <div className="grid gap-3 md:grid-cols-2">
                                        <TextInput type="date" value={experience.start_date ?? ''} onChange={(e) => updateExperience(index, 'start_date', e.target.value)} className="w-full" />
                                        <TextInput type="date" value={experience.end_date ?? ''} onChange={(e) => updateExperience(index, 'end_date', e.target.value)} className="w-full" />
                                    </div>
                                </div>
                            </div>
                        ))}
                        <button type="button" onClick={addExperience} className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">+ Ajouter une expérience</button>
                        <div>
                            <Button disabled={profileForm.processing}>Enregistrer</Button>
                        </div>
                    </form>
                </Card>

                <Card title="CV" subtitle="Televersez un CV PDF unique (5 MB max).">
                    <form onSubmit={submitCv} className="space-y-4">
                        {profil?.has_cv ? (
                            <p className="text-sm text-slate-600">
                                CV uploadé le {profil?.cv_uploaded_at ? new Date(profil.cv_uploaded_at).toLocaleString('fr-FR') : 'date inconnue'}
                            </p>
                        ) : (
                            <p className="text-sm text-slate-600">Aucun CV enregistre pour le moment.</p>
                        )}
                        <input
                            type="file"
                            accept="application/pdf"
                            onChange={(e) => cvForm.setData('cv', e.target.files?.[0] ?? null)}
                            className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm"
                        />
                        <Button disabled={cvForm.processing}>{profil?.has_cv ? 'Remplacer le CV' : 'Uploader le CV'}</Button>
                    </form>
                </Card>

                <Card title="Rapport final" subtitle="Soumettez votre rapport et suivez la generation de convention.">
                    <Link href={route('etudiant.rapport.index')} className="inline-flex rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
                        Ouvrir l'espace rapport
                    </Link>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
