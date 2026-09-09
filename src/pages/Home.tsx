import { motion } from 'framer-motion';
import {
    ArrowRight, BrainCircuit, Cloud, Code2, Database, Network, Workflow, ShieldCheck,
    Rocket, TrendingUp, Send, Layers, CheckCircle2, Award, Boxes, Sparkles, Briefcase
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { experienceData, btpCapabilities, sapSolutions, sapProjects, stats } from '../data/content';
import NeuralNetwork from '../components/NeuralNetwork';
import TechMarquee from '../components/TechMarquee';
import WorkflowInfographic from '../components/WorkflowInfographic';
import { useThemeMode } from '../theme/ThemeContext';
import {
    Card, CardContent, Chip, Box, Typography, Avatar, Button,
    useTheme, alpha, Paper, Divider
} from '@mui/material';

const pillarIcons: Record<string, React.ReactNode> = {
    'application-development': <Code2 size={20} />,
    'integration': <Network size={20} />,
    'data-analytics': <Database size={20} />,
    'artificial-intelligence': <BrainCircuit size={20} />,
    'automation': <Workflow size={20} />,
    'identity-security': <ShieldCheck size={20} />,
};

const Home = () => {
    const theme = useTheme();
    const { resolved: themeMode } = useThemeMode();
    const isLight = themeMode === 'light';
    const cardBg = isLight ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.04)';
    const cardBorder = isLight ? 'rgba(10,110,209,0.12)' : 'rgba(255,255,255,0.1)';
    const terminalBg = isLight ? 'rgba(248,250,252,0.95)' : 'rgba(4,18,43,0.88)';
    const terminalBorder = isLight ? 'rgba(10,110,209,0.3)' : 'rgba(47,139,224,0.25)';
    const softText = isLight ? '#334155' : '#cbd5e1';
    const monoAccent = isLight ? '#0A6ED1' : '#4FC3F7';
    const monoGreen = isLight ? '#00857A' : '#00B0A0';
    const monoAmber = isLight ? '#b45309' : '#F0AB00';

    // Consulting impact metrics
    const impactSkills = [
        { label: 'SAP BTP Expertise', value: 95 },
        { label: 'Integration & APIs', value: 92 },
        { label: 'Process Automation', value: 90 },
        { label: 'Data & Analytics', value: 88 },
        { label: 'Client Delivery', value: 94 },
    ];

    return (
        <Box sx={{ position: 'relative', overflow: 'hidden', bgcolor: 'background.default', minHeight: '100vh' }}>
            {/* Neural network animated background */}
            <Box sx={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                <NeuralNetwork opacity={0.5} color="#0A6ED1" />
            </Box>

            {/* Gradient orbs */}
            <Box sx={{ position: 'absolute', top: '-10%', left: '-10%', width: '40%', height: '40%', background: 'radial-gradient(circle, rgba(10,110,209,0.18), transparent 70%)', borderRadius: '50%', filter: 'blur(80px)', zIndex: 0, pointerEvents: 'none' }} />
            <Box sx={{ position: 'absolute', bottom: '10%', right: '-5%', width: '30%', height: '30%', background: 'radial-gradient(circle, rgba(0,176,160,0.14), transparent 70%)', borderRadius: '50%', filter: 'blur(80px)', zIndex: 0, pointerEvents: 'none' }} />

            {/* ===== HERO ===== */}
            <Box component="section" sx={{ position: 'relative', zIndex: 1, minHeight: '94vh', display: 'flex', alignItems: 'center', justifyContent: 'center', pt: '96px' }}>
                <Box sx={{ position: 'relative', zIndex: 2, textAlign: 'center', px: 2, maxWidth: 1000, mx: 'auto' }}>
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}>
                        {/* Avatar with SAP ring */}
                        <Box sx={{ position: 'relative', display: 'inline-block', mb: 3 }}>
                            <Box sx={{ position: 'absolute', inset: -8, borderRadius: '50%', background: 'conic-gradient(from 0deg, #0A6ED1, #00B0A0, #00A8E0, #0A6ED1)', animation: 'spin 6s linear infinite', '@keyframes spin': { to: { transform: 'rotate(360deg)' } } }} />
                            <Avatar src="/mudassir-image.jpeg" alt="Mudassir Shaik — SAP Consultant" sx={{ width: 140, height: 140, border: '4px solid #04122B', position: 'relative' }} />
                            <Box sx={{ position: 'absolute', bottom: 6, right: 6, width: 22, height: 22, borderRadius: '50%', bgcolor: '#00B0A0', border: '3px solid #04122B' }} />
                        </Box>

                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center', mb: 2 }}>
                            <Chip icon={<Layers size={14} />} label="SAP CONSULTANT" sx={{ bgcolor: alpha(theme.palette.primary.main, 0.16), color: 'primary.main', fontWeight: 800, letterSpacing: '0.15em', fontSize: '0.7rem', border: `1px solid ${alpha(theme.palette.primary.main, 0.35)}` }} />
                            <Chip icon={<Cloud size={14} />} label="SAP BTP SPECIALIST" sx={{ bgcolor: alpha(theme.palette.secondary.main, 0.16), color: 'secondary.main', fontWeight: 800, letterSpacing: '0.15em', fontSize: '0.7rem', border: `1px solid ${alpha(theme.palette.secondary.main, 0.35)}` }} />
                            <Chip icon={<Boxes size={14} />} label="S/4HANA & INTEGRATION" sx={{ bgcolor: alpha('#00A8E0', 0.16), color: '#00A8E0', fontWeight: 800, letterSpacing: '0.15em', fontSize: '0.7rem', border: '1px solid rgba(0,168,224,0.35)' }} />
                        </Box>

                        <Typography variant="h1" sx={{ fontWeight: 900, fontSize: { xs: '2.8rem', md: '4.2rem' }, letterSpacing: '-0.02em', lineHeight: 1.15, background: 'linear-gradient(135deg, #4FC3F7 0%, #00B0A0 50%, #0A6ED1 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', mb: 1 }}>
                            Mudassir Shaik
                        </Typography>

                        <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary', mb: 2, fontSize: { xs: '1.3rem', md: '1.8rem' } }}>
                            SAP Consultant — Delivering Intelligent Enterprise Solutions on SAP BTP
                        </Typography>

                        <Typography sx={{ color: 'text.secondary', fontSize: { xs: '1rem', md: '1.15rem' }, maxWidth: 720, mx: 'auto', mb: 4, lineHeight: 1.7 }}>
                            I help enterprises integrate, automate and modernize with SAP Business Technology Platform — S/4HANA,
                            Integration Suite, Fiori and Analytics Cloud — turning complex business processes into intelligent,
                            connected operations.
                        </Typography>

                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'center', mb: 5 }}>
                            <Button component={Link} to="/projects" variant="contained" size="large" endIcon={<ArrowRight />}
                                sx={{ background: 'linear-gradient(135deg, #0A6ED1, #00B0A0, #00A8E0)', fontWeight: 800, px: 4, py: 1.5, borderRadius: 3, color: '#fff', '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 8px 30px rgba(10,110,209,0.45)' } }}>
                                Explore SAP Projects
                            </Button>
                            <Button component={Link} to="/contact" variant="outlined" size="large" startIcon={<Send />}
                                sx={{ fontWeight: 800, px: 4, py: 1.5, borderRadius: 3, borderColor: alpha(theme.palette.primary.main, 0.4) }}>
                                Start a Conversation
                            </Button>
                        </Box>

                        {/* Terminal-style card */}
                        <Paper elevation={0} sx={{ maxWidth: 560, mx: 'auto', mb: 5, textAlign: 'left', overflow: 'hidden', bgcolor: terminalBg, border: `1px solid ${terminalBorder}`, borderRadius: 3, backdropFilter: 'blur(12px)', fontFamily: 'monospace', fontSize: '0.8rem' }}>
                            <Box sx={{ px: 2, py: 1, borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#f87171' }} />
                                <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#fbbf24' }} />
                                <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#34d399' }} />
                                <Typography sx={{ ml: 1, color: '#64748b', fontSize: '0.7rem', fontFamily: 'monospace' }}>mudassir@sap-consultant ~ %</Typography>
                            </Box>
                            <Box sx={{ p: 2, color: softText, lineHeight: 1.9 }}>
                                <Box><span style={{ color: monoAccent }}>$ whoami</span></Box>
                                <Box sx={{ color: softText === '#334155' ? '#1e293b' : '#e2e8f0' }}>SAP Consultant · SAP BTP · S/4HANA</Box>
                                <Box sx={{ mt: 1 }}><span style={{ color: monoAccent }}>$ cat capabilities.txt</span></Box>
                                <Box sx={{ color: monoGreen }}>
                                    - SAP Integration Suite (CPI) &amp; API Management<br />
                                    - SAP Fiori / SAPUI5 Application Development<br />
                                    - SAP Analytics Cloud &amp; Datasphere<br />
                                    - SAP Build Process Automation<br />
                                    - S/4HANA Migration &amp; Clean Core
                                </Box>
                                <Box sx={{ mt: 1 }}><span style={{ color: monoAccent }}>$ status</span></Box>
                                <Box sx={{ color: monoAmber }}>● Available for new SAP engagements</Box>
                            </Box>
                        </Paper>

                        {/* Stats */}
                        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 2, maxWidth: 800, mx: 'auto' }}>
                            {stats.map((s, i) => (
                                <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }}>
                                    <Card variant="outlined" sx={{ borderRadius: 3, bgcolor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)', textAlign: 'center', py: 2, '&:hover': { borderColor: 'primary.main', bgcolor: 'rgba(10,110,209,0.08)' } }}>
                                        <Typography sx={{ fontWeight: 900, fontSize: '1.6rem', background: 'linear-gradient(135deg, #0A6ED1, #00B0A0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.value}</Typography>
                                        <Typography sx={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'text.secondary', mt: 0.5 }}>{s.label}</Typography>
                                    </Card>
                                </motion.div>
                            ))}
                        </Box>
                    </motion.div>
                </Box>
            </Box>

            {/* ===== TECH MARQUEE ===== */}
            <TechMarquee />

            {/* ===== ABOUT PREVIEW ===== */}
            <Box component="section" sx={{ position: 'relative', zIndex: 1, py: 10, px: 2 }}>
                <Box sx={{ maxWidth: 1200, mx: 'auto', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 6, alignItems: 'center' }}>
                    <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                        <Box sx={{ position: 'relative' }}>
                            <Box component="img" src="/images/about.jpg" alt="SAP consultant workspace" sx={{ width: '100%', borderRadius: 4, border: `1px solid ${cardBorder}`, boxShadow: '0 20px 60px rgba(2,10,26,0.4)' }} />
                            <Box sx={{ position: 'absolute', bottom: -16, right: -8, px: 3, py: 2, borderRadius: 2, background: 'linear-gradient(135deg,#0A6ED1,#00A8E0)', color: '#fff', fontWeight: 800, fontSize: '0.8rem', boxShadow: '0 8px 30px rgba(10,110,209,0.4)' }}>
                                SAP BTP Focused
                            </Box>
                        </Box>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                        <Typography sx={{ color: 'primary.main', fontWeight: 900, letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '0.75rem', mb: 1 }}>About Me</Typography>
                        <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>A consultant who <Box component="span" sx={{ background: 'linear-gradient(135deg,#0A6ED1,#00B0A0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>ships intelligent enterprises</Box></Typography>
                        <Typography sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.8 }}>
                            I embed with organizations to design, build and deploy SAP solutions that connect systems, automate
                            processes and surface real-time insights. My focus is SAP Business Technology Platform — the integration
                            and extension layer that makes S/4HANA ecosystems intelligent.
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 4 }}>
                            {['S/4HANA', 'Integration Suite', 'Fiori/UI5', 'Analytics Cloud', 'SAP Build', 'SuccessFactors'].map(t => (
                                <Chip key={t} label={t} size="small" sx={{ fontWeight: 700, bgcolor: 'rgba(10,110,209,0.1)', color: 'primary.main', border: '1px solid rgba(10,110,209,0.25)' }} />
                            ))}
                        </Box>
                        <Button component={Link} to="/about" variant="contained" endIcon={<ArrowRight />} sx={{ borderRadius: 3, fontWeight: 800, background: 'linear-gradient(135deg,#0A6ED1,#00A8E0)', color: '#fff' }}>
                            Learn More About Me
                        </Button>
                    </motion.div>
                </Box>
            </Box>

            {/* ===== SAP BTP CAPABILITIES ===== */}
            <Box component="section" sx={{ position: 'relative', zIndex: 1, py: 10, px: 2 }}>
                <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
                    <Box sx={{ textAlign: 'center', mb: 5 }}>
                        <Typography sx={{ color: 'primary.main', fontWeight: 900, letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '0.75rem', mb: 1 }}>SAP Business Technology Platform</Typography>
                        <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>Six pillars of <Box component="span" sx={{ background: 'linear-gradient(135deg,#0A6ED1,#00B0A0,#00A8E0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>intelligent enterprise</Box></Typography>
                        <Typography sx={{ color: 'text.secondary', maxWidth: 620, mx: 'auto' }}>BTP is the unified platform that connects and extends SAP — and it's where I deliver the most value.</Typography>
                    </Box>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 3 }}>
                        {btpCapabilities.map((cap, idx) => (
                            <motion.div key={cap.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.07 }}>
                                <Link to={`/sap-btp/${cap.slug}`} style={{ textDecoration: 'none' }}>
                                    <Card variant="outlined" sx={{ borderRadius: 4, height: '100%', overflow: 'hidden', bgcolor: cardBg, borderColor: cardBorder, backdropFilter: 'blur(8px)', transition: 'all 0.3s', '&:hover': { transform: 'translateY(-6px)', borderColor: 'primary.main', boxShadow: '0 12px 40px rgba(10,110,209,0.25)' } }}>
                                        <Box sx={{ height: 160, position: 'relative', overflow: 'hidden' }}>
                                            <Box component="img" src={cap.image} alt={cap.title} loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s', '&:hover': { transform: 'scale(1.06)' } }} />
                                            <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 30%, rgba(4,18,43,0.9))' }} />
                                            <Box sx={{ position: 'absolute', bottom: 10, left: 14, width: 40, height: 40, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', background: cap.gradient, color: '#04122B' }}>{pillarIcons[cap.slug]}</Box>
                                        </Box>
                                        <Box sx={{ p: 2.5 }}>
                                            <Typography variant="h6" sx={{ fontWeight: 800, fontSize: '1.05rem', mb: 0.5 }}>{cap.title}</Typography>
                                            <Typography sx={{ color: cap.color, fontWeight: 700, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', mb: 1.5 }}>{cap.tagline}</Typography>
                                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.6 }}>
                                                {cap.services.slice(0, 3).map(s => (
                                                    <Chip key={s} label={s} size="small" sx={{ fontSize: '0.62rem', fontWeight: 600, bgcolor: 'rgba(255,255,255,0.06)', color: 'text.secondary', height: 22 }} />
                                                ))}
                                            </Box>
                                        </Box>
                                    </Card>
                                </Link>
                            </motion.div>
                        ))}
                    </Box>
                </Box>
            </Box>

            {/* ===== SAP SOLUTIONS ===== */}
            <Box component="section" sx={{ position: 'relative', zIndex: 1, py: 10, px: 2 }}>
                <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
                    <Box sx={{ textAlign: 'center', mb: 5 }}>
                        <Typography sx={{ color: 'secondary.main', fontWeight: 900, letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '0.75rem', mb: 1 }}>SAP Solutions</Typography>
                        <Typography variant="h3" sx={{ fontWeight: 800 }}>Across the <Box component="span" sx={{ background: 'linear-gradient(135deg,#00B0A0,#00A8E0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>SAP ecosystem</Box></Typography>
                    </Box>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 3 }}>
                        {sapSolutions.map((sol, idx) => (
                            <motion.div key={sol.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.06 }}>
                                <Card variant="outlined" sx={{ borderRadius: 4, height: '100%', overflow: 'hidden', bgcolor: cardBg, borderColor: cardBorder, transition: 'all 0.3s', '&:hover': { transform: 'translateY(-6px)', borderColor: 'secondary.main', boxShadow: '0 12px 40px rgba(0,176,160,0.22)' } }}>
                                    <Box sx={{ height: 130, overflow: 'hidden' }}>
                                        <Box component="img" src={sol.image} alt={sol.name} loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s', '&:hover': { transform: 'scale(1.06)' } }} />
                                    </Box>
                                    <Box sx={{ p: 2.5 }}>
                                        <Typography variant="h6" sx={{ fontWeight: 800, fontSize: '1rem', mb: 0.75 }}>{sol.name}</Typography>
                                        <Typography sx={{ color: 'text.secondary', fontSize: '0.82rem', lineHeight: 1.5, mb: 1.5 }}>{sol.desc}</Typography>
                                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.6 }}>
                                            {sol.tags.map(t => <Chip key={t} label={t} size="small" sx={{ fontSize: '0.6rem', height: 20, bgcolor: 'rgba(0,176,160,0.1)', color: 'secondary.main' }} />)}
                                        </Box>
                                    </Box>
                                </Card>
                            </motion.div>
                        ))}
                    </Box>
                </Box>
            </Box>

            {/* ===== SAP ACTIVATE WORKFLOW ===== */}
            <Box component="section" sx={{ position: 'relative', zIndex: 1, py: 10, px: 2 }}>
                <Box sx={{ maxWidth: 1000, mx: 'auto' }}>
                    <Box sx={{ textAlign: 'center', mb: 4 }}>
                        <Typography sx={{ color: 'secondary.main', fontWeight: 900, letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '0.75rem', mb: 1 }}>Delivery Methodology</Typography>
                        <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>Powered by <Box component="span" sx={{ background: 'linear-gradient(135deg,#00B0A0,#00A8E0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>SAP Activate</Box></Typography>
                        <Typography sx={{ color: 'text.secondary', maxWidth: 620, mx: 'auto' }}>A proven, repeatable implementation methodology — from discovery to go-live and continuous improvement.</Typography>
                    </Box>
                    <WorkflowInfographic />
                </Box>
            </Box>

            {/* ===== CONSULTING IMPACT ===== */}
            <Box component="section" sx={{ position: 'relative', zIndex: 1, py: 10, px: 2 }}>
                <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
                    <Box sx={{ textAlign: 'center', mb: 5 }}>
                        <Typography sx={{ color: 'primary.main', fontWeight: 900, letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '0.75rem', mb: 1 }}>Consulting Impact</Typography>
                        <Typography variant="h3" sx={{ fontWeight: 800 }}>Engineered for <Box component="span" sx={{ background: 'linear-gradient(135deg,#0A6ED1,#00B0A0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>business outcomes</Box></Typography>
                    </Box>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 2.5, maxWidth: 1000, mx: 'auto', mb: 6 }}>
                        {[
                            { value: '80%', label: 'Manual Effort Removed', icon: <Workflow size={20} />, grad: 'linear-gradient(135deg, #0A6ED1, #00A8E0)' },
                            { value: '70%', label: 'Faster Integration', icon: <Network size={20} />, grad: 'linear-gradient(135deg, #00B0A0, #00A8E0)' },
                            { value: '99.9%', label: 'Uptime & Reliability', icon: <ShieldCheck size={20} />, grad: 'linear-gradient(135deg, #00A8E0, #0A6ED1)' },
                            { value: '5×', label: 'Faster Decisions', icon: <TrendingUp size={20} />, grad: 'linear-gradient(135deg, #F0AB00, #00B0A0)' },
                        ].map((m, i) => (
                            <motion.div key={m.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.08 }}>
                                <Card variant="outlined" sx={{ borderRadius: 3, textAlign: 'center', py: 2.5, px: 1.5, height: '100%', bgcolor: cardBg, borderColor: cardBorder, transition: 'all 0.3s', '&:hover': { transform: 'translateY(-4px)', borderColor: 'primary.main', boxShadow: '0 10px 30px rgba(10,110,209,0.22)' } }}>
                                    <Box sx={{ width: 40, height: 40, borderRadius: 2, mx: 'auto', mb: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'center', background: m.grad, color: '#04122B' }}>{m.icon}</Box>
                                    <Typography sx={{ fontWeight: 900, fontSize: '1.6rem', background: m.grad, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{m.value}</Typography>
                                    <Typography sx={{ fontSize: '0.62rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'text.secondary', fontWeight: 700, mt: 0.5 }}>{m.label}</Typography>
                                </Card>
                            </motion.div>
                        ))}
                    </Box>

                    <Box sx={{ maxWidth: 800, mx: 'auto' }}>
                        <Card variant="outlined" sx={{ borderRadius: 4, bgcolor: cardBg, borderColor: cardBorder, backdropFilter: 'blur(10px)', p: { xs: 3, md: 4 } }}>
                            <Typography sx={{ textAlign: 'center', color: 'text.secondary', mb: 2, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', fontSize: '0.7rem' }}>Core Competencies</Typography>
                            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
                                {impactSkills.map(s => (
                                    <Box key={s.label} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                        <CheckCircle2 size={18} style={{ color: '#00B0A0', flexShrink: 0 }} />
                                        <Box sx={{ flex: 1 }}>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                                <Typography sx={{ fontSize: '0.82rem', fontWeight: 700 }}>{s.label}</Typography>
                                                <Typography sx={{ fontSize: '0.75rem', fontWeight: 800, color: 'primary.main' }}>{s.value}%</Typography>
                                            </Box>
                                            <Box sx={{ height: 6, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                                                <Box sx={{ height: '100%', borderRadius: 3, width: `${s.value}%`, background: 'linear-gradient(90deg,#0A6ED1,#00B0A0)' }} />
                                            </Box>
                                        </Box>
                                    </Box>
                                ))}
                            </Box>
                        </Card>
                    </Box>
                </Box>
            </Box>

            {/* ===== EXPERIENCE PREVIEW ===== */}
            <Box component="section" sx={{ position: 'relative', zIndex: 1, py: 10, px: 2 }}>
                <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { md: 'flex-end' }, mb: 5, gap: 2 }}>
                        <Box>
                            <Typography sx={{ color: 'primary.main', fontWeight: 900, letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '0.75rem', mb: 1 }}>My Journey</Typography>
                            <Typography variant="h3" sx={{ fontWeight: 800 }}>SAP Experience <Box component="span" sx={{ background: 'linear-gradient(135deg,#0A6ED1,#00B0A0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>& Growth</Box></Typography>
                        </Box>
                        <Button component={Link} to="/experience" variant="outlined" endIcon={<ArrowRight />} sx={{ borderRadius: 3, fontWeight: 700 }}>Full Experience</Button>
                    </Box>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
                        {experienceData.slice(0, 3).map((exp, idx) => (
                            <motion.div key={exp.slug} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}>
                                <Link to={`/experience/${exp.slug}`} style={{ textDecoration: 'none' }}>
                                    <Card variant="outlined" sx={{ borderRadius: 4, height: '100%', overflow: 'hidden', bgcolor: cardBg, borderColor: cardBorder, borderTop: `4px solid ${idx % 2 === 0 ? '#0A6ED1' : '#00B0A0'}`, backdropFilter: 'blur(8px)', transition: 'all 0.3s', '&:hover': { transform: 'translateY(-6px)', borderTopColor: '#00A8E0', boxShadow: '0 12px 40px rgba(0,168,224,0.22)' } }}>
                                        <Box sx={{ height: 130, overflow: 'hidden' }}>
                                            <Box component="img" src={exp.image} alt={exp.role} loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        </Box>
                                        <Box sx={{ p: 2.5, textAlign: 'center' }}>
                                            <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5, fontSize: '1rem' }}>{exp.role}</Typography>
                                            <Typography sx={{ color: 'text.secondary', fontWeight: 600, mb: 1, fontSize: '0.85rem' }}>{exp.company}</Typography>
                                            <Chip label={exp.period} size="small" sx={{ fontWeight: 700, color: 'primary.main', bgcolor: 'rgba(10,110,209,0.12)' }} />
                                        </Box>
                                    </Card>
                                </Link>
                            </motion.div>
                        ))}
                    </Box>
                </Box>
            </Box>

            {/* ===== FEATURED PROJECTS ===== */}
            <Box component="section" sx={{ position: 'relative', zIndex: 1, py: 10, px: 2 }}>
                <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { md: 'flex-end' }, mb: 5, gap: 2 }}>
                        <Box>
                            <Typography sx={{ color: 'primary.main', fontWeight: 900, letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '0.75rem', mb: 1 }}>Portfolio</Typography>
                            <Typography variant="h3" sx={{ fontWeight: 800 }}>Featured <Box component="span" sx={{ background: 'linear-gradient(135deg,#00A8E0,#0A6ED1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>SAP Projects</Box></Typography>
                        </Box>
                        <Button component={Link} to="/projects" variant="contained" endIcon={<ArrowRight />} sx={{ background: 'linear-gradient(135deg, #0A6ED1, #00A8E0)', color: '#fff', fontWeight: 800, borderRadius: 3, px: 3 }}>
                            View All Projects
                        </Button>
                    </Box>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
                        {sapProjects.slice(0, 3).map((project, idx) => (
                            <motion.div key={project.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}>
                                <Card variant="outlined" sx={{ borderRadius: 4, overflow: 'hidden', height: '100%', bgcolor: cardBg, borderColor: cardBorder, backdropFilter: 'blur(8px)', transition: 'all 0.3s', '&:hover': { transform: 'translateY(-6px)', borderColor: 'secondary.main', boxShadow: '0 12px 40px rgba(0,176,160,0.25)' } }}>
                                    <Box sx={{ position: 'relative', height: 190, overflow: 'hidden' }}>
                                        <Box component="img" src={project.image} alt={project.name} loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s', '&:hover': { transform: 'scale(1.08)' } }} />
                                    </Box>
                                    <CardContent sx={{ p: 2.5 }}>
                                        <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5, fontSize: '1rem' }}>{project.name}</Typography>
                                        <Typography sx={{ color: 'secondary.main', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{project.platform}</Typography>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </Box>
                </Box>
            </Box>

            {/* ===== QUOTE ===== */}
            <Box component="section" sx={{ position: 'relative', zIndex: 1, py: 10, px: 2, textAlign: 'center' }}>
                <Box sx={{ maxWidth: 800, mx: 'auto' }}>
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}>
                        <BrainCircuit size={44} style={{ color: '#0A6ED1', marginBottom: 16 }} />
                        <Typography variant="h4" sx={{ fontWeight: 700, fontStyle: 'italic', lineHeight: 1.4, mb: 3 }}>
                            "The best SAP landscape is one the business forgets is there — it just works, connected end-to-end, at enterprise scale."
                        </Typography>
                        <Divider sx={{ width: 100, mx: 'auto', borderColor: 'primary.main', borderWidth: 2, borderRadius: 2 }} />
                    </motion.div>
                </Box>
            </Box>

            {/* ===== CTA ===== */}
            <Box component="section" sx={{ position: 'relative', zIndex: 1, py: 10, px: 2 }}>
                <Card variant="outlined" sx={{ maxWidth: 950, mx: 'auto', borderRadius: 5, textAlign: 'center', p: { xs: 4, md: 7 }, bgcolor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(10,110,209,0.3)', backdropFilter: 'blur(10px)', position: 'relative', overflow: 'hidden' }}>
                    <Box sx={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                        <Box component="img" src="/images/cta.jpg" alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.28 }} />
                        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(4,18,43,0.92), rgba(10,110,209,0.55))' }} />
                    </Box>
                    <Box sx={{ position: 'relative', zIndex: 1 }}>
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
                            <Send size={40} style={{ color: '#00B0A0', marginBottom: 16 }} />
                            <Typography variant="h3" sx={{ fontWeight: 900, mb: 2, color: '#fff' }}>Ready to modernize your <Box component="span" sx={{ background: 'linear-gradient(135deg,#4FC3F7,#00B0A0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>SAP landscape?</Box></Typography>
                            <Typography sx={{ color: '#cbd5e1', mb: 4, fontSize: '1.05rem' }}>
                                Let's collaborate on your next S/4HANA migration, BTP integration or process automation initiative — I'm just a click away.
                            </Typography>
                            <Button component={Link} to="/contact" variant="contained" size="large" endIcon={<Send />}
                                sx={{ background: 'linear-gradient(135deg, #0A6ED1, #00B0A0, #00A8E0)', color: '#fff', fontWeight: 800, px: 5, py: 1.6, borderRadius: 3 }}>
                                Get In Touch
                            </Button>
                        </motion.div>
                    </Box>
                </Card>
            </Box>
        </Box>
    );
};

export default Home;
