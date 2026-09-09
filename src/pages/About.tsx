import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Box, Typography, Chip, Card, Button, alpha, useTheme } from '@mui/material';
import { ArrowRight, Layers, Network, Database, BrainCircuit, Workflow, ShieldCheck, CheckCircle2, Target, Compass, HeartHandshake, Send } from 'lucide-react';
import { btpCapabilities } from '../data/content';

const pillarIcons: Record<string, React.ReactNode> = {
    'application-development': <Layers size={20} />,
    'integration': <Network size={20} />,
    'data-analytics': <Database size={20} />,
    'artificial-intelligence': <BrainCircuit size={20} />,
    'automation': <Workflow size={20} />,
    'identity-security': <ShieldCheck size={20} />,
};

const About = () => {
    const theme = useTheme();

    const values = [
        { icon: <Target size={22} />, title: 'Outcome-First', desc: 'I measure success in business outcomes — process efficiency, integration speed and ROI — not deliverables in a vacuum.' },
        { icon: <Compass size={22} />, title: 'Clean-Core Mindset', desc: 'Extensions on BTP, not customizations in the core — so every S/4HANA upgrade stays fast, safe and predictable.' },
        { icon: <HeartHandshake size={22} />, title: 'Trust & Transparency', desc: 'Clear communication, honest timelines and documentation that lets clients run confidently after handoff.' },
    ];

    return (
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
            {/* Banner */}
            <Box sx={{ position: 'relative', pt: 24, pb: 16, px: 2, overflow: 'hidden' }}>
                <Box sx={{ position: 'absolute', inset: 0 }}>
                    <Box component="img" src="/images/about.jpg" alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(4,18,43,0.92), rgba(10,110,209,0.55))' }} />
                </Box>
                <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 800, mx: 'auto', textAlign: 'center' }}>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <Typography variant="h1" sx={{ fontWeight: 900, fontSize: { xs: '2.6rem', md: '4rem' }, color: '#fff', mb: 3, letterSpacing: '-0.02em' }}>About <span style={{ background: 'linear-gradient(135deg,#4FC3F7,#00B0A0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Mudassir</span></Typography>
                        <Typography sx={{ color: '#cbd5e1', fontSize: { xs: '1.05rem', md: '1.25rem' }, lineHeight: 1.7 }}>
                            SAP Consultant focused on SAP Business Technology Platform — helping enterprises connect,
                            automate and modernize their SAP landscape with intelligent, cloud-native solutions.
                        </Typography>
                    </motion.div>
                </Box>
            </Box>

            {/* Bio */}
            <Box component="section" sx={{ py: 10, px: 2 }}>
                <Box sx={{ maxWidth: 1100, mx: 'auto', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1.2fr' }, gap: 6, alignItems: 'center' }}>
                    <Box sx={{ textAlign: 'center' }}>
                        <Box component="img" src="/mudassir-image.jpeg" alt="Mudassir Shaik" sx={{ width: '100%', maxWidth: 360, borderRadius: 4, border: `1px solid ${alpha(theme.palette.primary.main, 0.3)}`, boxShadow: '0 20px 60px rgba(2,10,26,0.4)' }} />
                    </Box>
                    <Box>
                        <Typography sx={{ color: 'primary.main', fontWeight: 900, letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '0.75rem', mb: 1 }}>Who I Am</Typography>
                        <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>A consultant who speaks both <Box component="span" sx={{ background: 'linear-gradient(135deg,#0A6ED1,#00B0A0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>business & technology</Box></Typography>
                        <Typography sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 2 }}>
                            With 10+ years across enterprise systems, integration and analytics, I help organizations unlock the full
                            value of their SAP investment. My work centers on SAP Business Technology Platform — the layer that turns
                            a standard S/4HANA system into an intelligent, connected enterprise.
                        </Typography>
                        <Typography sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 3 }}>
                            I embed directly with clients to design, build and ship solutions: integration flows that sync systems,
                            Fiori apps that empower users, analytics that surface insight, and automation that removes routine work.
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                            {['S/4HANA', 'Integration Suite', 'Fiori/UI5', 'Analytics Cloud', 'SAP Build', 'SuccessFactors', 'Ariba'].map(t => (
                                <Chip key={t} label={t} size="small" sx={{ fontWeight: 700, bgcolor: 'rgba(10,110,209,0.1)', color: 'primary.main', border: '1px solid rgba(10,110,209,0.25)' }} />
                            ))}
                        </Box>
                    </Box>
                </Box>
            </Box>

            {/* BTP Specialization */}
            <Box component="section" sx={{ py: 10, px: 2 }}>
                <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
                    <Box sx={{ textAlign: 'center', mb: 5 }}>
                        <Typography sx={{ color: 'secondary.main', fontWeight: 900, letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '0.75rem', mb: 1 }}>My Specialization</Typography>
                        <Typography variant="h3" sx={{ fontWeight: 800 }}>SAP <Box component="span" sx={{ background: 'linear-gradient(135deg,#0A6ED1,#00B0A0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Business Technology Platform</Box></Typography>
                    </Box>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 3 }}>
                        {btpCapabilities.map((cap, idx) => (
                            <motion.div key={cap.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.07 }}>
                                <Card variant="outlined" sx={{ borderRadius: 4, height: '100%', p: 3, bgcolor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', transition: 'all 0.3s', '&:hover': { transform: 'translateY(-4px)', borderColor: 'primary.main' } }}>
                                    <Box sx={{ width: 46, height: 46, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', background: cap.gradient, color: '#04122B', mb: 2 }}>{pillarIcons[cap.slug]}</Box>
                                    <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>{cap.title}</Typography>
                                    <Typography sx={{ color: 'text.secondary', fontSize: '0.88rem', lineHeight: 1.6 }}>{cap.description}</Typography>
                                </Card>
                            </motion.div>
                        ))}
                    </Box>
                </Box>
            </Box>

            {/* Values */}
            <Box component="section" sx={{ py: 10, px: 2 }}>
                <Box sx={{ maxWidth: 1100, mx: 'auto' }}>
                    <Box sx={{ textAlign: 'center', mb: 5 }}>
                        <Typography sx={{ color: 'primary.main', fontWeight: 900, letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '0.75rem', mb: 1 }}>How I Work</Typography>
                        <Typography variant="h3" sx={{ fontWeight: 800 }}>Values that <Box component="span" sx={{ background: 'linear-gradient(135deg,#0A6ED1,#00A8E0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>guide my delivery</Box></Typography>
                    </Box>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
                        {values.map((v, i) => (
                            <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                                <Card variant="outlined" sx={{ borderRadius: 4, height: '100%', p: 3.5, textAlign: 'center', bgcolor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', transition: 'all 0.3s', '&:hover': { transform: 'translateY(-4px)', borderColor: 'secondary.main', boxShadow: '0 12px 36px rgba(0,176,160,0.18)' } }}>
                                    <Box sx={{ width: 48, height: 48, borderRadius: 2, mx: 'auto', mb: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg,#0A6ED1,#00A8E0)', color: '#fff' }}>{v.icon}</Box>
                                    <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>{v.title}</Typography>
                                    <Typography sx={{ color: 'text.secondary', fontSize: '0.88rem', lineHeight: 1.6 }}>{v.desc}</Typography>
                                </Card>
                            </motion.div>
                        ))}
                    </Box>
                </Box>
            </Box>

            {/* CTA */}
            <Box component="section" sx={{ py: 10, px: 2, textAlign: 'center' }}>
                <Box sx={{ maxWidth: 700, mx: 'auto' }}>
                    <Typography variant="h4" sx={{ fontWeight: 900, mb: 2 }}>Let's build your <Box component="span" sx={{ background: 'linear-gradient(135deg,#0A6ED1,#00B0A0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>intelligent enterprise</Box></Typography>
                    <Typography sx={{ color: 'text.secondary', mb: 4 }}>Explore my work or start a conversation about your SAP initiative.</Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button component={Link} to="/projects" variant="contained" endIcon={<ArrowRight />} sx={{ background: 'linear-gradient(135deg,#0A6ED1,#00A8E0)', color: '#fff', fontWeight: 800, px: 4, py: 1.4, borderRadius: 3 }}>View Projects</Button>
                        <Button component={Link} to="/contact" variant="outlined" startIcon={<Send />} sx={{ fontWeight: 800, px: 4, py: 1.4, borderRadius: 3 }}>Contact Me</Button>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};

export default About;
