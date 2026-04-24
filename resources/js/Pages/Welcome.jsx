import React, { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Briefcase,
    Search,
    Users,
    FileCheck,
    ArrowRight,
    CheckCircle2,
    Building2,
    GraduationCap,
    Shield,
    BarChart3,
    ChevronDown,
    Menu,
    X
} from 'lucide-react';

// Animation variants
const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5 } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
};

const scaleIn = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

const slideInLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const slideInRight = {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const Navbar = ({ auth }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <motion.div
                        className="flex items-center gap-2"
                        whileHover={{ scale: 1.02 }}
                    >
                        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                            <Briefcase className="w-5 h-5 text-black" />
                        </div>
                        <span className="text-white font-bold text-xl tracking-tight">StagePro</span>
                    </motion.div>

                    <div className="hidden md:flex items-center gap-8">
                        {['Fonctionnalités', 'Comment ça marche', 'Témoignages', 'Tarifs'].map((item) => (
                            <motion.a
                                key={item}
                                href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                                className="text-gray-400 hover:text-white text-sm font-medium transition-colors"
                                whileHover={{ y: -2 }}
                            >
                                {item}
                            </motion.a>
                        ))}
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        {auth?.user ? (
                            <Link
                                href={route('dashboard')}
                                className="bg-white text-black px-5 py-2 rounded-full text-sm font-bold hover:bg-gray-200 transition-colors inline-block"
                            >
                                Tableau de bord
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="text-white text-sm font-medium hover:text-gray-300 transition-colors"
                                >
                                    Connexion
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="bg-white text-black px-5 py-2 rounded-full text-sm font-bold hover:bg-gray-200 transition-colors inline-block"
                                >
                                    Commencer
                                </Link>
                            </>
                        )}
                    </div>

                    <button
                        className="md:hidden text-white"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/10"
                    >
                        <div className="px-4 py-6 space-y-4">
                            {['Fonctionnalités', 'Comment ça marche', 'Témoignages', 'Tarifs'].map((item) => (
                                <a
                                    key={item}
                                    href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                                    className="block text-gray-400 hover:text-white text-base font-medium"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {item}
                                </a>
                            ))}
                            <div className="pt-4 flex flex-col gap-3">
                                {auth?.user ? (
                                    <Link href={route('dashboard')} className="bg-white text-center text-black px-5 py-3 rounded-full font-bold">Tableau de bord</Link>
                                ) : (
                                    <>
                                        <Link href={route('login')} className="text-white text-center font-medium py-2">Connexion</Link>
                                        <Link href={route('register')} className="bg-white text-center text-black px-5 py-3 rounded-full font-bold">Commencer</Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
            {/* Background gradient effects */}
            <div className="absolute inset-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px]" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    className="space-y-8"
                >
                    <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        <span className="text-gray-300 text-sm font-medium">Nouveau : Suivi des stages en temps réel</span>
                    </motion.div>

                    <motion.h1
                        variants={fadeInUp}
                        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-tight"
                    >
                        Gérez vos stages<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                            comme un pro
                        </span>
                    </motion.h1>

                    <motion.p
                        variants={fadeInUp}
                        className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed"
                    >
                        La plateforme tout-en-un pour les écoles, entreprises et étudiants.
                        Simplifiez la gestion des stages avec des outils modernes et intuitifs.
                    </motion.p>

                    <motion.div
                        variants={fadeInUp}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
                    >
                        <Link
                            href={route('register')}
                            className="group bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors flex items-center gap-2"
                        >
                            Essayer gratuitement
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <button
                            className="px-8 py-4 rounded-full font-bold text-lg border border-white/20 text-white hover:bg-white/5 transition-colors"
                        >
                            Voir la démo
                        </button>
                    </motion.div>

                    <motion.div
                        variants={fadeInUp}
                        className="pt-12 flex items-center justify-center gap-8 text-gray-500"
                    >
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border-2 border-black flex items-center justify-center text-xs text-white font-bold">
                                    {String.fromCharCode(64 + i)}
                                </div>
                            ))}
                        </div>
                        <div className="text-left">
                            <div className="text-white font-bold">+2,500</div>
                            <div className="text-sm">stages gérés ce mois</div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                >
                    <ChevronDown className="w-6 h-6 text-gray-500" />
                </motion.div>
            </motion.div>
        </section>
    );
};

const Stats = () => {
    const stats = [
        { number: "50K+", label: "Étudiants", icon: GraduationCap },
        { number: "1,200+", label: "Entreprises", icon: Building2 },
        { number: "98%", label: "Satisfaction", icon: CheckCircle2 },
        { number: "24/7", label: "Support", icon: Shield },
    ];

    return (
        <section className="bg-black border-y border-white/10 py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-8"
                >
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            variants={fadeInUp}
                            className="text-center group"
                        >
                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/10 mb-4 group-hover:bg-white/10 transition-colors">
                                <stat.icon className="w-6 h-6 text-white" />
                            </div>
                            <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.number}</div>
                            <div className="text-gray-500 text-sm font-medium">{stat.label}</div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

const Features = () => {
    const features = [
        {
            icon: Search,
            title: "Recherche intelligente",
            description: "Trouvez les meilleures offres de stage grâce à notre algorithme de matching avancé basé sur vos compétences et préférences."
        },
        {
            icon: FileCheck,
            title: "Gestion documentaire",
            description: "Centralisez toutes les conventions, rapports et attestations dans un espace sécurisé avec signature électronique."
        },
        {
            icon: Users,
            title: "Collaboration multi-acteurs",
            description: "Connectez écoles, entreprises et étudiants sur une même plateforme avec des rôles et permissions définis."
        },
        {
            icon: BarChart3,
            title: "Analytics avancés",
            description: "Suivez les performances des stages en temps réel avec des tableaux de bord détaillés et des rapports automatisés."
        },
        {
            icon: Shield,
            title: "Conformité RGPD",
            description: "Vos données sont protégées avec un chiffrement de bout en bout et une conformité totale aux normes européennes."
        },
        {
            icon: Briefcase,
            title: "Suivi des objectifs",
            description: "Définissez et suivez les objectifs pédagogiques et professionnels tout au long du stage."
        }
    ];

    return (
        <section id="fonctionnalités" className="bg-black py-24 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Fonctionnalités puissantes</h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Tout ce dont vous avez besoin pour gérer efficacement les stages, du début à la fin.
                    </p>
                </motion.div>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={fadeInUp}
                            whileHover={{ y: -5, transition: { duration: 0.2 } }}
                            className="group relative p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="relative">
                                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6 group-hover:bg-white/15 transition-colors">
                                    <feature.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

const HowItWorks = () => {
    const steps = [
        { number: "01", title: "Inscription", description: "Créez votre compte en tant qu'étudiant, entreprise ou établissement." },
        { number: "02", title: "Matching", description: "Notre algorithme trouve les opportunités parfaites pour vous." },
        { number: "03", title: "Convention", description: "Générez et signez électroniquement les conventions de stage." },
        { number: "04", title: "Suivi", description: "Suivez la progression et validez les objectifs en temps réel." }
    ];

    return (
        <section id="comment-ça-marche" className="bg-black py-24 md:py-32 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Comment ça marche</h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Un processus simplifié en 4 étapes pour une gestion sans friction.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative"
                        >
                            <div className="text-6xl font-bold text-white/10 mb-4">{step.number}</div>
                            <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{step.description}</p>
                            {index < 3 && (
                                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-white/20 to-transparent" />
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Testimonials = () => {
    const testimonials = [
        {
            name: "Marie L.",
            role: "Responsable RH, TechCorp",
            content: "StagePro a révolutionné notre processus de recrutement de stagiaires. Nous gagnons un temps précieux à chaque étape."
        },
        {
            name: "Thomas D.",
            role: "Étudiant en Master",
            content: "J'ai trouvé mon stage de fin d'études en 2 semaines grâce au matching intelligent. L'interface est incroyablement fluide."
        },
        {
            name: "Sophie B.",
            role: "Directrice des stages, Université Paris-Saclay",
            content: "La gestion des conventions et le suivi des objectifs sont devenus un jeu d'enfant. Nos taux de satisfaction ont augmenté de 40%."
        }
    ];

    return (
        <section id="témoignages" className="bg-black py-24 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Ils nous font confiance</h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Découvrez ce que nos utilisateurs disent de leur expérience.
                    </p>
                </motion.div>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-3 gap-6"
                >
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            variants={fadeInUp}
                            whileHover={{ y: -5 }}
                            className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all"
                        >
                            <div className="flex gap-1 mb-6">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <svg key={star} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                            <p className="text-gray-300 leading-relaxed mb-6">"{testimonial.content}"</p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                                    {testimonial.name.charAt(0)}
                                </div>
                                <div>
                                    <div className="text-white font-medium">{testimonial.name}</div>
                                    <div className="text-gray-500 text-sm">{testimonial.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

const Pricing = () => {
    const plans = [
        {
            name: "Starter",
            price: "Gratuit",
            description: "Pour les étudiants et petites structures",
            features: ["5 offres actives", "Messagerie basique", "Rapports mensuels", "Support email"]
        },
        {
            name: "Pro",
            price: "49€",
            period: "/mois",
            description: "Pour les écoles et PME",
            features: ["Offres illimitées", "Matching avancé", "Signatures électroniques", "Analytics temps réel", "Support prioritaire"],
            popular: true
        },
        {
            name: "Enterprise",
            price: "Sur mesure",
            description: "Pour les grands groupes et universités",
            features: ["API dédiée", "SSO & LDAP", "Personnalisation complète", "Account manager dédié", "SLA garanti"]
        }
    ];

    return (
        <section id="tarifs" className="bg-black py-24 md:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Tarifs transparents</h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Choisissez le plan qui correspond à vos besoins. Sans engagement.
                    </p>
                </motion.div>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto"
                >
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            variants={fadeInUp}
                            whileHover={{ y: -5 }}
                            className={`relative p-8 rounded-2xl border ${plan.popular
                                    ? 'border-white/30 bg-white/10'
                                    : 'border-white/10 bg-white/5'
                                } transition-all`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-black text-xs font-bold rounded-full">
                                    PLUS POPULAIRE
                                </div>
                            )}
                            <div className="mb-6">
                                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                                <p className="text-gray-400 text-sm">{plan.description}</p>
                            </div>
                            <div className="mb-6">
                                <span className="text-4xl font-bold text-white">{plan.price}</span>
                                {plan.period && <span className="text-gray-400">{plan.period}</span>}
                            </div>
                            <ul className="space-y-3 mb-8">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-300">
                                        <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                                        <span className="text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <motion.button
                                className={`w-full py-3 rounded-full font-bold text-sm transition-colors ${plan.popular
                                        ? 'bg-white text-black hover:bg-gray-100'
                                        : 'border border-white/20 text-white hover:bg-white/5'
                                    }`}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                {plan.price === "Sur mesure" ? "Contacter l'équipe" : "Commencer"}
                            </motion.button>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

const CTA = () => {
    return (
        <section className="bg-black py-24 md:py-32 relative overflow-hidden">
            <div className="absolute inset-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px]" />
            </div>

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    <h2 className="text-4xl md:text-6xl font-bold text-white">
                        Prêt à transformer<br />votre gestion des stages ?
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Rejoignez plus de 2,500 utilisateurs qui ont déjà fait le choix de la simplicité.
                    </p>
                    <motion.button
                        className="bg-white text-black px-10 py-5 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Créer un compte gratuit
                        <ArrowRight className="w-5 h-5" />
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="bg-black border-t border-white/10 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                                <Briefcase className="w-5 h-5 text-black" />
                            </div>
                            <span className="text-white font-bold text-xl">StagePro</span>
                        </div>
                        <p className="text-gray-500 max-w-sm">
                            La plateforme de référence pour la gestion moderne des stages. Connectons l'avenir professionnel.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Produit</h4>
                        <ul className="space-y-2 text-gray-500 text-sm">
                            <li><a href="#" className="hover:text-white transition-colors">Fonctionnalités</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Tarifs</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Sécurité</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Entreprise</h4>
                        <ul className="space-y-2 text-gray-500 text-sm">
                            <li><a href="#" className="hover:text-white transition-colors">À propos</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Carrières</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-600 text-sm">© 2026 StagePro. Tous droits réservés.</p>
                    <div className="flex gap-6 text-gray-600 text-sm">
                        <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
                        <a href="#" className="hover:text-white transition-colors">CGU</a>
                        <a href="#" className="hover:text-white transition-colors">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const Welcome = ({ auth }) => {
    return (
        <div className="bg-black min-h-screen text-white overflow-x-hidden">
            <Head title="Accueil" />
            <Navbar auth={auth} />
            <Hero />
            <Stats />
            <Features />
            <HowItWorks />
            <Testimonials />
            <Pricing />
            <CTA />
            <Footer />
        </div>
    );
};

export default Welcome;