import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Box, Typography, Card, Chip, Button } from '@mui/material';
import { ArrowRight, ExternalLink, ChevronRight } from 'lucide-react';
import { flagshipSystems } from '../../data/flagship';
import { useThemeMode } from '../../theme/ThemeContext';

const FlagshipShowcase = () => {
    const { resolved } = useThemeMode();
    const isLight = resolved === 'light';
    const cardBg = isLight ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.04)';
    const cardBorder = isLight ? 'rgba(15,23,42,0.1)' : 'rgba(255,255,255,0.1)';

    return (
        <Box component="section" sx={{ position: 'relative', zIndex: 1, py: 8, px: 2 }}>
            <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { md: 'flex-end' }, mb: 5, gap: 2 }}>
                    <Box sx={{ maxWidth: 680 }}>
                        <Typography sx={{ color: 'primary.main', fontWeight: 900, letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '0.75rem', mb: 1 }}>
                            Flagship Systems
                        </Typography>
                        <Typography variant="h3" sx={{ fontWeight: 800 }}>
                            Products I <Box component="span" sx={{ background: 'linear-gradient(135deg,#818cf8,#22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Architected & Built</Box>
                        </Typography>
                        <Typography sx={{ color: 'text.secondary', mt: 1.5 }}>
                            Full-stack products designed from the data model up, with documented architecture, workflows and database design.
                        </Typography>
                    </Box>
                    <Button component={Link} to="/architecture" variant="outlined" endIcon={<ArrowRight />} sx={{ borderRadius: 3, fontWeight: 700, whiteSpace: 'nowrap' }}>
                        Explore Architecture
                    </Button>
                </Box>

                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
                    {flagshipSystems.map((s, idx) => (
                        <motion.div key={s.slug} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.12 }}>
                            <Card variant="outlined" sx={{
                                height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 4, overflow: 'hidden',
                                bgcolor: cardBg, borderColor: cardBorder, backdropFilter: 'blur(8px)', transition: 'all 0.3s',
                                '&:hover': { transform: 'translateY(-6px)', borderColor: s.accent, boxShadow: `0 20px 50px -20px ${s.accent}` },
                            }}>
                                <Box sx={{ position: 'relative', aspectRatio: '16 / 8', overflow: 'hidden' }}>
                                    <Box component="img" src={s.image} alt={s.imageAlt} loading="lazy"
                                        sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top left', display: 'block' }} />
                                    <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(2,6,23,0.85), transparent 60%)' }} />
                                    <Box sx={{ position: 'absolute', left: 20, bottom: 16, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                        <Box component="img" src={s.logo} alt="" sx={{ width: 44, height: 44, borderRadius: 2, objectFit: 'contain', bgcolor: '#fff', p: s.logo.endsWith('.svg') ? 0 : 0.5 }} />
                                        <Box>
                                            <Typography sx={{ fontWeight: 900, fontSize: '1.35rem', color: '#fff', lineHeight: 1.1 }}>{s.name}</Typography>
                                            <Typography sx={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.8rem', fontWeight: 600 }}>{s.tagline}</Typography>
                                        </Box>
                                    </Box>
                                </Box>

                                <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                                    <Typography sx={{ color: 'text.secondary', fontSize: '0.92rem', lineHeight: 1.65, mb: 2.5 }}>{s.summary}</Typography>

                                    {/* mini architecture strip */}
                                    <Box sx={{
                                        display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 0.5, p: 1.25, mb: 2.5, borderRadius: 2,
                                        fontFamily: 'monospace', border: `1px dashed ${cardBorder}`, bgcolor: isLight ? 'rgba(248,250,252,0.8)' : 'rgba(2,6,23,0.4)',
                                    }}>
                                        {s.architecture.tiers.map((t, i) => (
                                            <Box key={t.label} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                <Typography component="span" sx={{ fontFamily: 'inherit', fontSize: '0.7rem', fontWeight: 700, color: i === 0 ? s.accent : 'text.secondary' }}>
                                                    {t.label}
                                                </Typography>
                                                {i < s.architecture.tiers.length - 1 && <ChevronRight size={14} style={{ opacity: 0.5 }} />}
                                            </Box>
                                        ))}
                                    </Box>

                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 3 }}>
                                        {s.stack.slice(0, 6).map((t) => (
                                            <Chip key={t} label={t} size="small" sx={{ fontSize: '0.68rem', fontWeight: 600, color: 'text.secondary', bgcolor: isLight ? 'rgba(15,23,42,0.05)' : 'rgba(255,255,255,0.06)' }} />
                                        ))}
                                    </Box>

                                    <Box sx={{ display: 'flex', gap: 1.5, mt: 'auto', flexWrap: 'wrap' }}>
                                        <Button component={Link} to={`/architecture?system=${s.slug}`} variant="contained" endIcon={<ArrowRight size={16} />}
                                            sx={{ background: s.gradient, color: '#0f172a', fontWeight: 800, borderRadius: 3 }}>
                                            Architecture & Data Model
                                        </Button>
                                        <Button href={s.url} target="_blank" rel="noopener noreferrer" variant="outlined" endIcon={<ExternalLink size={15} />}
                                            sx={{ borderRadius: 3, fontWeight: 700 }}>
                                            {s.url.replace('https://', '')}
                                        </Button>
                                    </Box>
                                </Box>
                            </Card>
                        </motion.div>
                    ))}
                </Box>
            </Box>
        </Box>
    );
};

export default FlagshipShowcase;
