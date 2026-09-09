import { motion } from 'framer-motion';
import { Card, CardContent, Chip, Box, Typography, Button } from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Quote, Phone, Globe, Mail, ExternalLink, Award, GraduationCap, Layers, Target, Sparkles } from 'lucide-react';
import { experienceData, generalRecommendations, sapProjects } from '../data/content';

// ─────────────────────────────────────────────────────────────
// Shared page header with a full-width banner image
// ─────────────────────────────────────────────────────────────
const PageHeader = ({ title, subtitle, image }: { title: string; subtitle: string; image: string }) => (
    <div className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Banner image background */}
        <div className="absolute inset-0">
            <img src={image} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#04122B]/85 via-[#04122B]/70 to-[#04122B]/95" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-white">
                    <span className="text-gradient">{title}</span>
                </h1>
                <p className="text-lg md:text-xl text-slate-200 max-w-3xl mx-auto font-medium leading-relaxed">
                    {subtitle}
                </p>
                <div className="mt-10 flex justify-center">
                    <div className="w-20 h-1.5 bg-gradient-to-r from-primary via-secondary to-transparent rounded-full opacity-40" />
                </div>
            </motion.div>
        </div>
    </div>
);

// ─────────────────────────────────────────────────────────────
// EDUCATION
// ─────────────────────────────────────────────────────────────
export const Education = () => (
    <div className="min-h-screen bg-light">
        <PageHeader image="/images/banner-education.jpg" title="Education" subtitle="An academic foundation in information systems and engineering, now focused on SAP and enterprise technology." />
        <section className="py-24 px-4 relative">
            <div className="max-w-5xl mx-auto space-y-12">
                {[
                    {
                        degree: "Masters in Information Technology Management",
                        school: "Indiana Wesleyan University",
                        period: "Jan 2023 - Dec 2024",
                        color: "border-primary",
                        image: "/education/Indiana-Wesleyan-University.webp",
                        note: "Focus: enterprise systems, information management and technology leadership."
                    },
                    {
                        degree: "MSc Data Science",
                        school: "Chandigarh University",
                        period: "Aug 2021 - Apr 2023",
                        color: "border-secondary",
                        image: "/education/chandigarh_university.png",
                        note: "Focus: data engineering, analytics and machine learning foundations."
                    },
                    {
                        degree: "BE Mechanical Engineering",
                        school: "Muffakham Jah College of Engg and Tech",
                        period: "May 2014 - May 2017",
                        color: "border-primary",
                        image: "/education/mjcet.jpg",
                        note: "Engineering fundamentals — process design, materials and manufacturing systems."
                    },
                    {
                        degree: "Diploma in Automobile Engineering",
                        school: "Govt Polytechnic Masabtank",
                        period: "May 2009 - Apr 2012",
                        color: "border-secondary",
                        image: "/education/diploma.jpg",
                        note: "Applied engineering and production technology."
                    }
                ].map((edu, idx) => (
                    <motion.div key={idx} initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                        className={`glass-morphism p-10 rounded-[32px] border-l-[6px] ${edu.color} hover:bg-white/5 transition-all duration-500 shadow-sm flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left`}>
                        <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 bg-white/5 rounded-3xl p-4 flex items-center justify-center shadow-sm border border-white/5 overflow-hidden">
                            <img src={edu.image} alt={edu.school} className="max-w-full max-h-full object-contain hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div className="flex-grow w-full">
                            <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-4">
                                <div>
                                    <h3 className="text-2xl md:text-3xl font-black text-dark mb-3">{edu.degree}</h3>
                                    <p className="text-primary font-bold text-xl mb-2">{edu.school}</p>
                                    <p className="text-dark-light text-sm leading-relaxed">{edu.note}</p>
                                </div>
                                <span className={`px-6 py-2 rounded-full ${idx % 2 === 0 ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'} font-black text-sm whitespace-nowrap shadow-sm`}>
                                    {edu.period}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    </div>
);

// ─────────────────────────────────────────────────────────────
// EXPERIENCE
// ─────────────────────────────────────────────────────────────
const TestimonialCard = ({ quote, author, relation, title }: { quote: string; author: string; relation?: string; title?: string }) => (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-morphism p-8 rounded-3xl relative h-full flex flex-col">
        <Quote className="text-primary/20 absolute top-6 right-8" size={40} />
        <p className="text-dark-light italic leading-relaxed mb-6 text-lg">"{quote}"</p>
        <div className="mt-auto">
            <h4 className="font-bold text-lg text-dark">{author}</h4>
            <p className="text-sm text-primary font-bold uppercase tracking-wider mt-1">{relation || title}</p>
        </div>
    </motion.div>
);

export const Experience = () => (
    <div className="min-h-screen bg-light">
        <PageHeader image="/images/banner-experience.jpg" title="Experience" subtitle="A professional journey in enterprise technology — now focused on SAP Business Technology Platform and intelligent enterprise solutions." />
        <section className="py-24 px-4 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
                    {experienceData.map((exp, i) => (
                        <motion.div key={exp.slug} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                            <Link to={`/experience/${exp.slug}`} className="group block h-full">
                                <div className={`glass-morphism overflow-hidden rounded-[40px] border-l-[6px] ${exp.color} hover:bg-white/5 transition-all duration-500 h-full flex flex-col items-center text-center shadow-sm`}>
                                    <div className="w-full h-40 overflow-hidden">
                                        <img src={exp.image} alt={exp.company} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                    </div>
                                    <div className="p-8 flex flex-col items-center flex-grow w-full">
                                        <h3 className="text-2xl font-black mb-3 text-dark group-hover:text-primary transition-colors">{exp.role}</h3>
                                        <p className="text-dark/60 font-bold text-lg mb-2">{exp.company}</p>
                                        <p className="text-xs text-primary font-black uppercase tracking-[0.2em] mb-8">{exp.domain}</p>
                                        <div className="mt-auto pt-6 border-t border-white/10 w-full flex flex-col items-center gap-4">
                                            <span className="px-6 py-2 rounded-full bg-white/5 text-xs font-black uppercase tracking-widest text-dark/70">{exp.period}</span>
                                            <div className="text-primary font-black text-xs uppercase tracking-widest flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                Case Study <span className="text-lg">→</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                <div className="max-w-4xl mx-auto pt-20 border-t border-white/10">
                    <h2 className="text-4xl font-black text-center mb-16">Voices of <span className="text-gradient">Mentors & Clients</span></h2>
                    <div className="grid grid-cols-1 gap-8">
                        {generalRecommendations.map((rec, i) => (
                            <TestimonialCard key={i} quote={rec.text} author={rec.author} title={rec.title} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    </div>
);

export const ExperienceDetail = () => {
    const { slug } = useParams();
    const exp = experienceData.find(e => e.slug === slug);

    if (!exp) return <div className="pt-32 text-center text-2xl font-black text-dark">Experience not found</div>;

    return (
        <div className="min-h-screen bg-light">
            <div className="relative pt-32 pb-20 px-4 overflow-hidden">
                <div className="absolute inset-0">
                    <img src="/images/banner-experience.jpg" alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#04122B]/90 to-[#04122B]/95" />
                </div>
                <div className="relative z-10 max-w-5xl mx-auto">
                    <Link to="/experience" className="inline-flex items-center gap-3 text-slate-200 font-black mb-12 hover:text-primary transition-colors group">
                        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Journey
                    </Link>
                    <div className="flex flex-col md:flex-row gap-12 items-center md:items-start">
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-40 h-40 md:w-56 md:h-56 bg-white/5 rounded-[40px] p-6 flex items-center justify-center shadow-xl border border-white/10">
                            <img src={exp.image} alt={exp.company} className="max-w-full max-h-full object-cover rounded-3xl" />
                        </motion.div>
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="text-center md:text-left flex-grow">
                            <h1 className="text-4xl md:text-6xl font-black mb-6 text-white tracking-tight leading-tight">{exp.role}</h1>
                            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">{exp.company}</h2>
                            <div className="flex flex-wrap gap-4 justify-center md:justify-start items-center">
                                <span className="px-6 py-2 rounded-full bg-white/10 shadow-sm text-sm font-black uppercase tracking-widest text-slate-200">{exp.period}</span>
                                <span className="text-secondary font-black uppercase tracking-[0.2em] text-xs">{exp.domain}</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
                        <div className="md:col-span-2">
                            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-dark">
                                <span className="w-8 h-1 bg-primary rounded-full"></span>
                                Roles & Responsibilities
                            </h3>
                            <div className="space-y-6">
                                {exp.responsibilities.map((resp, idx) => (
                                    <motion.div key={idx} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.1 }} className="flex gap-4">
                                        <CheckCircle2 className="text-primary flex-shrink-0 mt-1" size={20} />
                                        <p className="text-dark-light text-lg leading-relaxed">{resp}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-dark">
                                <span className="w-8 h-1 bg-secondary rounded-full"></span>
                                Technologies
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {exp.tech.map((t, idx) => (
                                    <span key={idx} className="px-4 py-2 glass-morphism text-dark-light text-sm font-bold rounded-xl border border-white/10 italic transition-all hover:border-primary/50 hover:bg-primary/10">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {exp.recommendations && exp.recommendations.length > 0 && (
                        <div className="mt-20 pt-20 border-t border-white/10">
                            <h3 className="text-3xl font-bold mb-12 text-dark">Colleague Recommendations</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {exp.recommendations.map((rec, i) => (
                                    <TestimonialCard key={i} quote={rec.text} author={rec.author} relation={rec.relation} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────
// PUBLICATION
// ─────────────────────────────────────────────────────────────
export const Publication = () => {
    const publications = [
        {
            title: "Impact of Artificial Intelligence on Corporate Leadership",
            url: "https://www.scirp.org/journal/paperinformation?paperid=132403",
            description: "Scientific Research Publishing (SCIRP) journal paper exploring how AI is reshaping enterprise leadership — directly relevant to the SAP Business AI and intelligent-enterprise agenda.",
            publishedIn: "Master's",
            image: "/Publication/SRP_logo.svg",
            color: "border-secondary"
        },
        {
            title: "Design and Analysis of Disc Brake and Caliper of four wheeler",
            url: "https://ijste.org/Article.php?manuscript=IJSTEV3I8065",
            description: "International Journal of Science Technology & Engineering (ISSN 2349-784X). Peer-reviewed engineering analysis demonstrating rigorous analytical and simulation methodology.",
            publishedIn: "Bachelor's",
            image: "/Publication/ijste.png",
            color: "border-primary"
        }
    ];

    return (
        <div className="min-h-screen bg-light">
            <PageHeader image="/images/banner-publication.jpg" title="Publications" subtitle="Thought leadership and research — applying analytical rigor to enterprise technology and intelligent systems." />
            <section className="py-24 px-4">
                <div className="max-w-5xl mx-auto space-y-12">
                    {publications.map((pub, idx) => (
                        <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                            className={`glass-morphism p-10 rounded-[40px] border-l-[6px] ${pub.color} hover:bg-white/5 transition-all duration-500 group flex flex-col md:flex-row gap-10 items-center md:items-start text-center md:text-left`}>
                            <div className="w-32 h-32 md:w-48 md:h-48 flex-shrink-0 bg-white/5 rounded-3xl p-6 flex items-center justify-center shadow-md border border-white/5 overflow-hidden">
                                <img src={pub.image} alt="Journal Logo" className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="flex-grow">
                                <span className="inline-block px-4 py-1 bg-white/5 text-primary text-xs font-black uppercase tracking-widest rounded-lg mb-4">{pub.publishedIn}</span>
                                <h3 className="text-2xl md:text-3xl font-black mb-4 text-dark group-hover:text-primary transition-colors leading-tight">{pub.title}</h3>
                                <p className="text-dark/60 mb-8 leading-relaxed font-medium text-lg">{pub.description}</p>
                                <a href={pub.url} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2 px-8 py-3 text-sm">
                                    Explore Research <ExternalLink size={16} />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

// ─────────────────────────────────────────────────────────────
// PROJECTS (SAP)
// ─────────────────────────────────────────────────────────────
export const Projects = () => (
    <div className="min-h-screen bg-light">
        <PageHeader image="/images/banner-projects.jpg" title="SAP Projects" subtitle="Delivery-focused SAP engagements — S/4HANA, Integration Suite, Fiori, Analytics Cloud and process automation." />
        <section className="py-24 px-4">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {sapProjects.map((project, i) => (
                    <motion.div key={project.name} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="h-full">
                        <Card variant="outlined" sx={{
                            height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 4,
                            bgcolor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)',
                            backdropFilter: 'blur(8px)', overflow: 'hidden', transition: 'all 0.3s',
                            '&:hover': { transform: 'translateY(-6px)', borderColor: 'primary.main', boxShadow: '0 12px 40px rgba(10,110,209,0.25)' }
                        }}>
                            <Box sx={{ height: 210, position: 'relative', overflow: 'hidden' }}>
                                <Box component="img" src={project.image} alt={project.name} loading="lazy"
                                    sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s', '&:hover': { transform: 'scale(1.08)' } }} />
                                <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 40%, rgba(4,18,43,0.85))', display: 'flex', alignItems: 'flex-end', p: 2 }}>
                                    <Chip label={project.platform} size="small" sx={{ bgcolor: 'rgba(10,110,209,0.85)', color: '#fff', fontWeight: 700, fontSize: '0.62rem' }} />
                                </Box>
                            </Box>
                            <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                                <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>{project.name}</Typography>
                                <Typography sx={{ color: 'text.secondary', fontSize: '0.85rem', lineHeight: 1.6, mb: 2 }}>{project.description}</Typography>
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 2 }}>
                                    {project.tags.map((tag, idx) => (
                                        <Chip key={idx} label={tag} size="small" sx={{ fontSize: '0.62rem', fontWeight: 700, bgcolor: 'rgba(255,255,255,0.06)', color: 'text.secondary' }} />
                                    ))}
                                </Box>
                                <Box sx={{ mt: 'auto', pt: 2, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                                    <Typography sx={{ color: 'secondary.main', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                                        {project.apps}
                                    </Typography>
                                </Box>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </section>
    </div>
);

// ─────────────────────────────────────────────────────────────
// CONTACT
// ─────────────────────────────────────────────────────────────
export const Contact = () => (
    <div className="min-h-screen">
        <PageHeader image="/images/banner-contact.jpg" title="Contact" subtitle="Let's discuss your SAP transformation — integrations, migrations, or process automation." />
        <section className="py-20 px-4">
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                    <h3 className="text-3xl font-bold mb-6 text-dark">Get in Touch</h3>
                    <p className="text-dark-light mb-8 leading-relaxed">
                        Whether you have an S/4HANA migration, a BTP integration challenge, or just want to explore
                        what SAP can do for your business — my inbox is always open.
                    </p>
                    <div className="space-y-6">
                        <div className="flex flex-col items-center md:items-start gap-6">
                            <div className="w-48 h-48 rounded-2xl overflow-hidden shadow-2xl border-4 border-primary/20">
                                <img src="/mudassir-image.jpeg" alt="Mudassir Shaik — SAP Consultant" className="w-full h-full object-cover" />
                            </div>
                            <div className="space-y-4 w-full">
                                <div className="flex items-center gap-4 text-dark-light">
                                    <div className="w-12 h-12 rounded-xl glass-morphism flex items-center justify-center text-primary"><Mail size={20} /></div>
                                    <span className="font-medium">skmudassir.it@gmail.com</span>
                                </div>
                                <div className="flex items-center gap-4 text-dark-light">
                                    <div className="w-12 h-12 rounded-xl glass-morphism flex items-center justify-center text-primary"><Phone size={20} /></div>
                                    <span className="font-medium">+1-(901)-415-0779</span>
                                </div>
                                <div className="flex items-center gap-4 text-dark-light">
                                    <div className="w-12 h-12 rounded-xl glass-morphism flex items-center justify-center text-primary"><Globe size={20} /></div>
                                    <a href="https://skmudassir.in" target="_blank" rel="noopener noreferrer" className="font-medium hover:text-primary transition-colors">skmudassir.in</a>
                                </div>
                                <div className="flex items-center gap-4 text-dark-light">
                                    <div className="w-12 h-12 rounded-xl glass-morphism flex items-center justify-center text-primary"><Layers size={20} /></div>
                                    <span className="font-medium">SAP BTP · S/4HANA · Integration</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="glass-morphism p-8 rounded-3xl h-fit">
                    <form className="space-y-6" onSubmit={(e) => {
                        e.preventDefault();
                        const form = e.currentTarget as HTMLFormElement;
                        const name = (form.elements.namedItem('name') as HTMLInputElement).value;
                        const email = (form.elements.namedItem('email') as HTMLInputElement).value;
                        const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;
                        window.location.href = `mailto:skmudassir.it@gmail.com?subject=${encodeURIComponent('SAP Inquiry from ' + name)}&body=${encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')')}`;
                    }}>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-dark-light">Name</label>
                            <input name="name" type="text" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors text-dark" placeholder="Your Name" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-dark-light">Email</label>
                            <input name="email" type="email" required className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors text-dark" placeholder="your@email.com" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-dark-light">Message</label>
                            <textarea name="message" rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors text-dark" placeholder="Tell me about your SAP initiative..."></textarea>
                        </div>
                        <button type="submit" className="w-full btn-primary">Send Message</button>
                    </form>
                </div>
            </div>
        </section>
    </div>
);

// ─────────────────────────────────────────────────────────────
// CERTIFICATIONS
// ─────────────────────────────────────────────────────────────
export const Certifications = () => {
    const groups = [
        {
            category: "SAP Learning Journey",
            color: 'text-primary',
            isSap: true,
            certs: [
                { title: "SAP Business Technology Platform", note: "In Progress — SAP Learning", noBadge: true },
                { title: "SAP Integration Suite (CPI)", note: "In Progress — SAP Learning", noBadge: true },
                { title: "SAP S/4HANA Essentials", note: "In Progress — SAP Learning", noBadge: true },
                { title: "SAP Fiori / SAPUI5", note: "In Progress — SAP Learning", noBadge: true },
            ]
        },
        {
            category: "Cloud & Integration",
            certs: [
                { title: "AWS Certified Developer – Associate", type: "Associate", image: "/certificates/AWS Developer.png", link: "https://www.credly.com/badges/30bd878d-9d39-497b-9f30-ab4adb19a843/linked_in?t=sry2ws" },
                { title: "AWS Certified Machine Learning Engineer – Associate", type: "Associate", image: "/certificates/AWS_MLE.png", link: "https://www.credly.com/org/amazon-web-services/badge/aws-certified-machine-learning-engineer-associate" },
                { title: "AWS Certified Cloud Practitioner", type: "Foundational", image: "/certificates/AWS_CP.png", link: "https://www.credly.com/badges/3ceb3869-0074-4029-970d-704391c3c4b0" },
                { title: "AWS Certified AI Practitioner", type: "Foundational", image: "/certificates/AWS_AIP.png", link: "https://www.credly.com/badges/0b88cdc0-494a-4003-bf5f-8a691de38ac7" },
                { title: "Azure DevOps Engineer Expert (AZ-400)", type: "Expert", image: "/certificates/AZ-400.png", link: "https://www.credly.com/badges/a6caa3d8-8460-463c-a1f9-f4b5125480dc/public_url" },
            ]
        },
        {
            category: "AI & Data Science",
            certs: [
                { title: "Agentic AI Certified Foundations Associate", type: "Associate", image: "/certificates/Oracle_AgenticAI.png", link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=9A2564D294CE6FC962C00833FCFD7D087BFC57EA5414E8843E84F31155D2E183" },
                { title: "Data Science: Machine Learning", issuer: "HarvardX", image: "/certificates/PH125.8x.jpg", link: "https://www.credly.com/badges/e6b3d236-f5aa-40ab-83e1-1dca29057613/linked_in_profile" },
                { title: "Crash Course on Python", issuer: "Google", image: "/certificates/udmy_python.jpg", link: "https://www.coursera.org/verify/6J2LBSDD4PKN" },
                { title: "Data Science Foundations", issuer: "IBM / CC", image: "/certificates/IBM_CC.png", link: "https://cognitiveclass.ai/courses/data-science-101" },
                { title: "Data Science Methodologies", issuer: "IBM / CC", image: "/certificates/IBM_DS_Methodoligies.png", link: "https://cognitiveclass.ai/courses/data-science-methodology" },
                { title: "Python for Data Science", issuer: "IBM / CC", image: "/certificates/IBM_PythonDS.png", link: "https://cognitiveclass.ai/courses/python-for-data-science" },
            ]
        },
        {
            category: "Engineering Specializations",
            certs: [
                { title: "Linux for Data Engineers (Hands On)", date: "Jan 2025", image: "/certificates/udemy_linux.png", link: "https://www.ude.my/UC-cb404715-3a5b-4526-beb0-55408addd0ef/" },
                { title: "Python REST APIs with Flask & Docker", date: "Oct 2022", image: "/certificates/udemy REST.jpg", link: "http://ude.my/UC-2398dacc-bd0d-4968-b96d-c0ef9a1d4597" },
                { title: "Complete PySpark & Colab Primer", date: "Oct 2022", image: "/certificates/udemy_pyspark.jpg", link: "https://ude.my/UC-0a724f2f-a0f0-4a38-a9fd-a9375f8dbaa0" },
                { title: "Deploy ML Models on GCP + AWS", date: "Aug 2022", image: "/certificates/udemy_ml.jpg", link: "https://www.ude.my/UC-c403efb4-db48-4c81-ba1b-7395de0695b7/" },
                { title: "Natural Language Processing (NLP)", date: "Aug 2022", image: "/certificates/udemyNLP.jpg", link: "https://www.ude.my/UC-cb404715-3a5b-4526-beb0-55408addd0ef/" },
                { title: "Machine Learning Specialization", type: "Advanced", image: "/certificates/MLE_Early.png", link: "https://sites.google.com/view/skmudassir/certificates" },
            ]
        },
    ];

    return (
        <div className="min-h-screen bg-light">
            <PageHeader image="/images/banner-certifications.jpg" title="Certifications" subtitle="Enterprise cloud, integration and AI credentials — underpinning SAP Business Technology Platform expertise." />
            <section className="py-24 px-4 overflow-hidden">
                <div className="max-w-7xl mx-auto space-y-24">
                    {groups.map((group, idx) => (
                        <div key={idx} className="relative">
                            <h2 className="text-3xl md:text-5xl font-black mb-12 flex items-center gap-4 text-dark tracking-tight">
                                <span className={`w-12 h-2 rounded-full shadow-sm ${group.isSap ? 'bg-gradient-to-r from-primary to-secondary' : 'bg-gradient-to-r from-primary to-transparent'}`}></span>
                                {group.category}
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {(group.certs as { title: string; type?: string; date?: string; image?: string; link?: string; issuer?: string; note?: string; noBadge?: boolean }[]).map((cert, cidx) => (
                                    <motion.div key={cidx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: cidx * 0.08 }} className="group relative">
                                        {cert.link ? (
                                            <a href={cert.link} target="_blank" rel="noopener noreferrer" className="block h-full">
                                                <CertCard cert={cert} />
                                            </a>
                                        ) : (
                                            <CertCard cert={cert} />
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

const CertCard = ({ cert }: { cert: { title: string; type?: string; date?: string; image?: string; issuer?: string; note?: string; noBadge?: boolean } }) => (
    <div className="glass-morphism p-8 rounded-[32px] h-full transition-all duration-500 hover:bg-white/5 flex flex-col items-center text-center shadow-sm border border-white/5">
        <div className="relative w-32 h-32 md:w-40 md:h-40 mb-8 rounded-[32px] overflow-hidden bg-white/5 shadow-md flex items-center justify-center p-6 border border-white/5">
            {cert.image ? (
                <img src={cert.image} alt={cert.title} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-700" />
            ) : (
                <div className="w-full h-full bg-primary/10 flex items-center justify-center text-primary">
                    {cert.noBadge ? <Target size={44} /> : <Award size={44} />}
                </div>
            )}
        </div>
        <h3 className="text-xl md:text-2xl font-bold mb-4 group-hover:text-primary transition-colors line-clamp-2 leading-tight">{cert.title}</h3>
        <div className="flex flex-col items-center gap-3 mt-auto w-full pt-6 border-t border-white/10">
            {cert.type && <span className="px-5 py-1.5 bg-primary/10 text-primary text-[10px] font-black rounded-full uppercase tracking-[0.2em]">{cert.type}</span>}
            {cert.date && <span className="text-[10px] text-dark/40 font-black uppercase tracking-widest">{cert.date}</span>}
            {cert.issuer && <span className="text-xs text-secondary font-black uppercase tracking-[0.2em]">{cert.issuer}</span>}
            {cert.note && <span className="px-5 py-1.5 bg-secondary/10 text-secondary text-[10px] font-black rounded-full uppercase tracking-[0.2em] flex items-center gap-1"><Sparkles size={12} /> {cert.note}</span>}
        </div>
    </div>
);
