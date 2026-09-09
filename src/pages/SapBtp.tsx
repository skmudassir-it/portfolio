import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { Box, Typography, Card, Chip, Button, useTheme } from '@mui/material';
import { ArrowLeft, CheckCircle2, TrendingUp, Clock, Zap, Lightbulb, Target, Layers, Network, Database, BrainCircuit, Workflow, ShieldCheck, ArrowRight } from 'lucide-react';
import { btpCapabilities } from '../data/content';
import { useThemeMode } from '../theme/ThemeContext';

const pillarIcons: Record<string, React.ReactNode> = {
    'application-development': <Layers size={20} />,
    'integration': <Network size={20} />,
    'data-analytics': <Database size={20} />,
    'artificial-intelligence': <BrainCircuit size={20} />,
    'automation': <Workflow size={20} />,
    'identity-security': <ShieldCheck size={20} />,
};

// ─────────────────────────────────────────────────────────────
// SAP BTP overview (grid of six pillars)
// ─────────────────────────────────────────────────────────────
export const SapBtp = () => (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        {/* Banner */}
        <Box sx={{ position: 'relative', pt: 24, pb: 16, px: 2, overflow: 'hidden' }}>
            <Box sx={{ position: 'absolute', inset: 0 }}>
                <Box component="img" src="/images/hero-btp.jpg" alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(4,18,43,0.92), rgba(10,110,209,0.5))' }} />
            </Box>
            <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 800, mx: 'auto', textAlign: 'center' }}>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <Typography variant="h1" sx={{ fontWeight: 900, fontSize: { xs: '2.6rem', md: '4rem' }, color: '#fff', mb: 3 }}>SAP <span style={{ background: 'linear-gradient(135deg,#4FC3F7,#00B0A0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Business Technology Platform</span></Typography>
                    <Typography sx={{ color: '#cbd5e1', fontSize: { xs: '1.05rem', md: '1.25rem' }, lineHeight: 1.7 }}>
                        Six pillars that turn a standard SAP system into an intelligent, connected enterprise.
                        This is the platform I build on.
                    </Typography>
                </motion.div>
            </Box>
        </Box>

        <Box component="section" sx={{ py: 10, px: 2 }}>
            <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 3 }}>
                    {btpCapabilities.map((cap, idx) => (
                        <motion.div key={cap.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.07 }}>
                            <Link to={`/sap-btp/${cap.slug}`} style={{ textDecoration: 'none' }}>
                                <Card variant="outlined" sx={{ borderRadius: 4, height: '100%', overflow: 'hidden', bgcolor: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', transition: 'all 0.3s', '&:hover': { transform: 'translateY(-6px)', borderColor: 'primary.main', boxShadow: '0 12px 40px rgba(10,110,209,0.25)' } }}>
                                    <Box sx={{ height: 170, position: 'relative', overflow: 'hidden' }}>
                                        <Box component="img" src={cap.image} alt={cap.title} loading="lazy" sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s', '&:hover': { transform: 'scale(1.06)' } }} />
                                        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 30%, rgba(4,18,43,0.9))' }} />
                                        <Box sx={{ position: 'absolute', bottom: 10, left: 14, width: 42, height: 42, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', background: cap.gradient, color: '#04122B' }}>{pillarIcons[cap.slug]}</Box>
                                    </Box>
                                    <Box sx={{ p: 2.5 }}>
                                        <Typography variant="h6" sx={{ fontWeight: 800, mb: 0.5 }}>{cap.title}</Typography>
                                        <Typography sx={{ color: cap.color, fontWeight: 700, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', mb: 1.5 }}>{cap.tagline}</Typography>
                                        <Typography sx={{ color: 'text.secondary', fontSize: '0.84rem', lineHeight: 1.55, mb: 2 }}>{cap.description}</Typography>
                                        <Typography sx={{ color: 'primary.main', fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            Explore Capability <ArrowRight size={13} />
                                        </Typography>
                                    </Box>
                                </Card>
                            </Link>
                        </motion.div>
                    ))}
                </Box>
            </Box>
        </Box>
    </Box>
);

// ─────────────────────────────────────────────────────────────
// SAP BTP capability detail
// ─────────────────────────────────────────────────────────────
const metricIcons = [<Clock size={18} />, <Zap size={18} />, <Target size={18} />, <TrendingUp size={18} />];

export const SapBtpDetail = () => {
    const { slug } = useParams();
    const theme = useTheme();
    const { resolved } = useThemeMode();
    const isLight = resolved === 'light';
    const cap = btpCapabilities.find(c => c.slug === slug);

    if (!cap) {
        return (
            <Box sx={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', pt: 12 }}>
                <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>Capability Not Found</Typography>
                    <Link to="/sap-btp" style={{ color: theme.palette.primary.main, fontWeight: 700 }}>Back to SAP BTP</Link>
                </Box>
            </Box>
        );
    }

    const cardBg = isLight ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.04)';
    const cardBorder = isLight ? 'rgba(10,110,209,0.12)' : 'rgba(255,255,255,0.1)';

    return (
        <Box sx={{ minHeight: '100vh', pt: '96px', pb: 8, px: 2, position: 'relative', bgcolor: 'background.default' }}>
            <Box sx={{ position: 'absolute', top: 0, right: 0, width: '35%', height: '35%', background: `radial-gradient(circle, ${cap.color}33, transparent 70%)`, borderRadius: '50%', filter: 'blur(80px)', pointerEvents: 'none' }} />

            <Box sx={{ maxWidth: 1000, mx: 'auto', position: 'relative' }}>
                <Link to="/sap-btp" style={{ textDecoration: 'none' }}>
                    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, color: 'text.secondary', fontWeight: 700, mb: 4, transition: 'color 0.3s', '&:hover': { color: theme.palette.primary.main } }}>
                        <ArrowLeft size={18} /> Back to SAP BTP
                    </Box>
                </Link>

                {/* Header */}
                <Card variant="outlined" sx={{ borderRadius: 4, bgcolor: cardBg, borderColor: cardBorder, borderTop: `5px solid ${cap.color}`, p: 4, mb: 4, overflow: 'hidden' }}>
                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3, alignItems: 'center' }}>
                        <Box component="img" src={cap.image} alt={cap.title} sx={{ width: { xs: '100%', md: 300 }, height: 180, objectFit: 'cover', borderRadius: 3, flexShrink: 0 }} />
                        <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5, flexWrap: 'wrap' }}>
                                <Chip label="SAP BTP CAPABILITY" size="small" sx={{ fontWeight: 900, letterSpacing: '0.15em', fontSize: '0.6rem', color: cap.color, bgcolor: `${cap.color}22`, border: `1px solid ${cap.color}55` }} />
                                <Chip label="INTELLIGENT ENTERPRISE" size="small" sx={{ fontWeight: 900, letterSpacing: '0.15em', fontSize: '0.6rem', color: isLight ? '#00857A' : '#00B0A0', bgcolor: 'rgba(0,176,160,0.12)', border: '1px solid rgba(0,176,160,0.3)' }} />
                            </Box>
                            <Typography variant="h3" sx={{ fontWeight: 900, mb: 0.5 }}>{cap.title}</Typography>
                            <Typography sx={{ color: cap.color, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.8rem', mb: 2 }}>{cap.tagline}</Typography>
                            <Typography sx={{ color: 'text.secondary', fontSize: '1.02rem', lineHeight: 1.7 }}>{cap.description}</Typography>
                        </Box>
                    </Box>
                </Card>

                {/* Services */}
                <Card variant="outlined" sx={{ borderRadius: 4, bgcolor: cardBg, borderColor: cardBorder, p: 4, mb: 4 }}>
                    <Typography variant="h5" sx={{ fontWeight: 800, mb: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Layers style={{ color: cap.color }} /> Key SAP Services
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                        {cap.services.map((s, i) => (
                            <Chip key={s} label={s} sx={{ fontWeight: 700, fontSize: '0.82rem', py: 0.5, px: 1, bgcolor: `${cap.color}18`, color: 'text.primary', border: `1px solid ${cap.color}44` }} />
                        ))}
                    </Box>
                </Card>

                {/* Metrics */}
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <TrendingUp style={{ color: cap.color }} /> Delivered Outcomes
                </Typography>
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 2, mb: 5 }}>
                    {cap.metrics.map((m, i) => (
                        <motion.div key={m.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                            <Card variant="outlined" sx={{ borderRadius: 3, height: '100%', textAlign: 'center', p: 2.5, bgcolor: cardBg, borderColor: cardBorder, transition: 'all 0.3s', '&:hover': { transform: 'translateY(-4px)', borderColor: cap.color, boxShadow: `0 10px 30px ${cap.color}44` } }}>
                                <Box sx={{ color: cap.color, display: 'flex', justifyContent: 'center', mb: 1 }}>{metricIcons[i % metricIcons.length]}</Box>
                                <Typography sx={{ fontWeight: 900, fontSize: '1.7rem', color: cap.color }}>{m.value}</Typography>
                                <Typography sx={{ fontWeight: 800, fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.06em', mb: 0.5 }}>{m.label}</Typography>
                                <Typography sx={{ fontSize: '0.68rem', color: 'text.secondary', lineHeight: 1.4 }}>{m.desc}</Typography>
                            </Card>
                        </motion.div>
                    ))}
                </Box>

                {/* How it works */}
                <Card variant="outlined" sx={{ borderRadius: 4, bgcolor: cardBg, borderColor: cardBorder, p: 4, mb: 4 }}>
                    <Typography variant="h5" sx={{ fontWeight: 800, mb: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Zap style={{ color: cap.color }} /> How I Apply It
                    </Typography>
                    <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                        {cap.howItWorks.map((item, i) => (
                            <Box component="li" key={i} sx={{ display: 'flex', gap: 1.5, mb: 2 }}>
                                <CheckCircle2 size={20} style={{ color: cap.color, flexShrink: 0, marginTop: 2 }} />
                                <Typography sx={{ color: 'text.secondary', lineHeight: 1.6 }}>{item}</Typography>
                            </Box>
                        ))}
                    </Box>
                </Card>

                {/* Business value */}
                <Card variant="outlined" sx={{ borderRadius: 4, bgcolor: cardBg, borderColor: `${cap.color}55`, p: 4 }}>
                    <Typography variant="h5" sx={{ fontWeight: 800, mb: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Lightbulb style={{ color: cap.color }} /> Business Value
                    </Typography>
                    <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>{cap.businessValue}</Typography>
                </Card>

                <Box sx={{ mt: 4, textAlign: 'center' }}>
                    <Button component={Link} to="/contact" variant="contained" endIcon={<ArrowRight />} sx={{ background: cap.gradient, color: '#04122B', fontWeight: 800, px: 5, py: 1.4, borderRadius: 3 }}>
                        Discuss Your {cap.title} Initiative
                    </Button>
                </Box>
            </Box>
        </Box>
    );
};
