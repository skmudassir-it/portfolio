import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { Box, Typography, Card, Chip, Button } from '@mui/material';
import { ExternalLink, Layers, GitBranch, Database, Lightbulb, Boxes, ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { flagshipSystems, getFlagship } from '../data/flagship';
import ArchitectureDiagram from '../components/arch/ArchitectureDiagram';
import FlowChart from '../components/arch/FlowChart';
import ERDiagram from '../components/arch/ERDiagram';
import { ArchIcon } from '../components/arch/icons';
import { useThemeMode } from '../theme/ThemeContext';

const gradientText = (g: string) => ({ background: g, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' });

const Panel = ({ icon, eyebrow, title, caption, children, aside }: {
    icon: ReactNode; eyebrow: string; title: string; caption: string; children: ReactNode; aside?: ReactNode;
}) => {
    const { resolved } = useThemeMode();
    const isLight = resolved === 'light';
    return (
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }}>
            <Card variant="outlined" sx={{
                borderRadius: 4, p: { xs: 2, sm: 3, md: 4 }, mb: 4,
                bgcolor: isLight ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.03)',
                borderColor: isLight ? 'rgba(15,23,42,0.1)' : 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
            }}>
                <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', gap: 2, mb: { xs: 3, md: 4 } }}>
                    <Box sx={{ display: 'flex', gap: 2, maxWidth: 760 }}>
                        <Box sx={{
                            width: 44, height: 44, borderRadius: 2, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: 'primary.main', bgcolor: isLight ? '#eef2ff' : 'rgba(129,140,248,0.12)',
                        }}>
                            {icon}
                        </Box>
                        <Box>
                            <Typography sx={{ color: 'primary.main', fontWeight: 900, letterSpacing: '0.22em', textTransform: 'uppercase', fontSize: '0.68rem' }}>{eyebrow}</Typography>
                            <Typography variant="h5" sx={{ fontWeight: 800, mt: 0.5 }}>{title}</Typography>
                            <Typography sx={{ color: 'text.secondary', mt: 1, fontSize: '0.92rem', lineHeight: 1.65 }}>{caption}</Typography>
                        </Box>
                    </Box>
                    {aside}
                </Box>
                {children}
            </Card>
        </motion.div>
    );
};

const Architecture = () => {
    const [params, setParams] = useSearchParams();
    const sys = getFlagship(params.get('system'));
    const other = flagshipSystems.find((s) => s.slug !== sys.slug)!;
    const { resolved } = useThemeMode();
    const isLight = resolved === 'light';
    const cardBg = isLight ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.04)';
    const cardBorder = isLight ? 'rgba(15,23,42,0.1)' : 'rgba(255,255,255,0.1)';

    const select = (slug: string) => {
        setParams({ system: slug }, { replace: true });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <Box sx={{ position: 'relative', minHeight: '100vh', bgcolor: 'background.default', overflow: 'hidden' }}>
            {/* blueprint grid background */}
            <Box aria-hidden sx={{
                position: 'absolute', inset: 0, pointerEvents: 'none', opacity: isLight ? 0.6 : 1,
                backgroundImage: `linear-gradient(${isLight ? 'rgba(79,70,229,0.06)' : 'rgba(129,140,248,0.06)'} 1px, transparent 1px), linear-gradient(90deg, ${isLight ? 'rgba(79,70,229,0.06)' : 'rgba(129,140,248,0.06)'} 1px, transparent 1px)`,
                backgroundSize: '40px 40px',
                maskImage: 'linear-gradient(to bottom, #000 0%, transparent 900px)',
                WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, transparent 900px)',
            }} />

            <Box sx={{ position: 'relative', maxWidth: 1200, mx: 'auto', px: 2, pt: { xs: 14, md: 18 }, pb: 10 }}>
                {/* ===== HEADER ===== */}
                <Box sx={{ textAlign: 'center', maxWidth: 820, mx: 'auto', mb: 6 }}>
                    <Typography sx={{ color: 'primary.main', fontWeight: 900, letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '0.75rem', mb: 2 }}>
                        Systems &amp; Architecture
                    </Typography>
                    <Typography variant="h2" sx={{ fontWeight: 900, fontSize: { xs: '2.3rem', md: '3.6rem' }, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                        Products I designed <Box component="span" sx={gradientText('linear-gradient(135deg,#818cf8,#22d3ee)')}>end to end</Box>
                    </Typography>
                    <Typography sx={{ color: 'text.secondary', mt: 2.5, fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.7 }}>
                        Architecture, core workflows and data models for the two products I built and run in production.
                    </Typography>
                </Box>

                {/* ===== SYSTEM SWITCHER ===== */}
                <Box role="tablist" aria-label="Choose a system" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, maxWidth: 760, mx: 'auto', mb: 8 }}>
                    {flagshipSystems.map((s) => {
                        const active = s.slug === sys.slug;
                        return (
                            <Box key={s.slug} component="button" role="tab" aria-selected={active} onClick={() => select(s.slug)}
                                sx={{
                                    display: 'flex', alignItems: 'center', gap: 1.75, p: 2, borderRadius: 3, cursor: 'pointer', textAlign: 'left',
                                    font: 'inherit', color: 'text.primary',
                                    bgcolor: active ? (isLight ? '#ffffff' : 'rgba(129,140,248,0.1)') : cardBg,
                                    border: '1.5px solid', borderColor: active ? s.accent : cardBorder,
                                    boxShadow: active ? `0 10px 30px -12px ${s.accent}` : 'none',
                                    transition: 'all 0.25s', '&:hover': { borderColor: s.accent },
                                }}>
                                <Box component="img" src={s.logo} alt="" sx={{ width: 44, height: 44, borderRadius: 2, objectFit: 'contain', bgcolor: '#fff', p: s.logo.endsWith('.svg') ? 0 : 0.5 }} />
                                <Box>
                                    <Typography sx={{ fontWeight: 800 }}>{s.name}</Typography>
                                    <Typography sx={{ color: 'text.secondary', fontSize: '0.78rem' }}>{s.tagline}</Typography>
                                </Box>
                            </Box>
                        );
                    })}
                </Box>

                <motion.div key={sys.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                    {/* ===== OVERVIEW ===== */}
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.05fr 1fr' }, gap: { xs: 4, md: 6 }, alignItems: 'center', mb: 6 }}>
                        <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                                <Box component="img" src={sys.logo} alt={`${sys.name} logo`} sx={{ width: 52, height: 52, borderRadius: 2.5, objectFit: 'contain', bgcolor: '#fff', p: sys.logo.endsWith('.svg') ? 0 : 0.5 }} />
                                <Box>
                                    <Typography variant="h4" sx={{ fontWeight: 900, lineHeight: 1.1 }}>{sys.name}</Typography>
                                    <Typography sx={{ color: 'text.secondary', fontSize: '0.85rem', fontWeight: 600 }}>{sys.tagline}</Typography>
                                </Box>
                            </Box>
                            <Typography variant="h5" sx={{ fontWeight: 800, mb: 2, lineHeight: 1.3, ...gradientText(sys.gradient) }}>{sys.headline}</Typography>
                            <Typography sx={{ color: 'text.secondary', lineHeight: 1.75, mb: 3 }}>{sys.summary}</Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 3 }}>
                                <Chip label={sys.role} size="small" sx={{ fontWeight: 800, color: sys.accent, bgcolor: `${sys.accent}1f`, border: `1px solid ${sys.accent}55` }} />
                                {sys.stack.map((t) => (
                                    <Chip key={t} label={t} size="small" variant="outlined" sx={{ fontWeight: 600, fontSize: '0.72rem', color: 'text.secondary', borderColor: cardBorder }} />
                                ))}
                            </Box>
                            <Button href={sys.url} target="_blank" rel="noopener noreferrer" variant="contained" endIcon={<ExternalLink size={16} />}
                                sx={{ background: sys.gradient, color: '#0f172a', fontWeight: 800, borderRadius: 3, px: 3, py: 1.2 }}>
                                Visit {sys.url.replace('https://', '')}
                            </Button>
                        </Box>
                        <Box sx={{
                            borderRadius: 4, overflow: 'hidden', border: `1px solid ${cardBorder}`,
                            boxShadow: `0 30px 60px -30px ${sys.accent}`, aspectRatio: '16 / 10',
                        }}>
                            <Box component="img" src={sys.image} alt={sys.imageAlt} sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top left', display: 'block' }} />
                        </Box>
                    </Box>

                    {/* ===== STATS ===== */}
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 2, mb: 6 }}>
                        {sys.stats.map((s) => (
                            <Card key={s.label} variant="outlined" sx={{ borderRadius: 3, textAlign: 'center', py: 2.5, px: 1.5, bgcolor: cardBg, borderColor: cardBorder }}>
                                <Typography sx={{ fontWeight: 900, fontSize: '1.9rem', lineHeight: 1, ...gradientText(sys.gradient) }}>{s.value}</Typography>
                                <Typography sx={{ fontSize: '0.66rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'text.secondary', fontWeight: 700, mt: 1 }}>{s.label}</Typography>
                            </Card>
                        ))}
                    </Box>

                    {/* ===== ARCHITECTURE ===== */}
                    <Panel icon={<Layers size={22} />} eyebrow="01 · Architecture" title={sys.architecture.title} caption={sys.architecture.caption}>
                        <ArchitectureDiagram tiers={sys.architecture.tiers} />
                    </Panel>

                    {/* ===== MODULES (ERP) ===== */}
                    {sys.modules && (
                        <Panel icon={<Boxes size={22} />} eyebrow="Modules" title="Twelve modules, one set of books"
                            caption="Each module is a full process, not a form. Modules share master data and post to the same ledger, so nothing is keyed twice.">
                            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(3, 1fr)', md: 'repeat(4, 1fr)', lg: 'repeat(6, 1fr)' }, gap: 1.5 }}>
                                {sys.modules.map((m) => (
                                    <Box key={m.code} sx={{
                                        p: 1.75, borderRadius: 2.5, border: `1px solid ${cardBorder}`, bgcolor: isLight ? '#fff' : 'rgba(15,23,42,0.6)',
                                        transition: 'all 0.2s', '&:hover': { borderColor: sys.accent, transform: 'translateY(-2px)' },
                                    }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.25 }}>
                                            <Box sx={{ color: sys.accent }}><ArchIcon name={m.icon} size={18} /></Box>
                                            <Typography sx={{ fontFamily: 'monospace', fontSize: '0.68rem', fontWeight: 800, color: 'text.secondary' }}>{m.code}</Typography>
                                        </Box>
                                        <Typography sx={{ fontWeight: 700, fontSize: '0.8rem', lineHeight: 1.3 }}>{m.name}</Typography>
                                    </Box>
                                ))}
                            </Box>
                        </Panel>
                    )}

                    {/* ===== FLOW ===== */}
                    <Panel icon={<GitBranch size={22} />} eyebrow="02 · Workflow" title={sys.flow.title} caption={sys.flow.caption}>
                        <FlowChart steps={sys.flow.steps} />
                    </Panel>

                    {/* ===== DATA MODEL ===== */}
                    <Panel icon={<Database size={22} />} eyebrow="03 · Database" title={sys.dataModel.title} caption={sys.dataModel.caption}
                        aside={
                            <Chip icon={<Database size={14} />} label={sys.dataModel.engine} sx={{
                                alignSelf: 'flex-start', fontWeight: 800, color: '#34d399', bgcolor: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.35)',
                                '& .MuiChip-icon': { color: '#34d399' },
                            }} />
                        }>
                        <ERDiagram tables={sys.dataModel.tables} relations={sys.dataModel.relations} />
                    </Panel>

                    {/* ===== DECISIONS ===== */}
                    <Panel icon={<Lightbulb size={22} />} eyebrow="04 · Engineering decisions" title="Why it is built this way"
                        caption="The trade-offs and invariants that keep the system correct under real-world pressure.">
                        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(3, 1fr)' }, gap: 2 }}>
                            {sys.decisions.map((d, i) => (
                                <Box key={d.title} sx={{ p: 2.5, borderRadius: 3, border: `1px solid ${cardBorder}`, bgcolor: isLight ? '#fff' : 'rgba(15,23,42,0.6)', height: '100%' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
                                        <Box sx={{ width: 38, height: 38, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', background: sys.gradient, color: '#0f172a' }}>
                                            <ArchIcon name={d.icon} size={18} />
                                        </Box>
                                        <Typography sx={{ fontFamily: 'monospace', fontSize: '0.7rem', fontWeight: 800, color: 'text.secondary' }}>ADR-{String(i + 1).padStart(2, '0')}</Typography>
                                    </Box>
                                    <Typography sx={{ fontWeight: 800, mb: 0.75 }}>{d.title}</Typography>
                                    <Typography sx={{ color: 'text.secondary', fontSize: '0.86rem', lineHeight: 1.6 }}>{d.text}</Typography>
                                </Box>
                            ))}
                        </Box>
                    </Panel>

                    {/* ===== NEXT SYSTEM ===== */}
                    <Box sx={{ textAlign: 'center', mt: 6 }}>
                        <Button onClick={() => select(other.slug)} variant="outlined" size="large" endIcon={<ArrowRight />}
                            sx={{ borderRadius: 3, fontWeight: 800, px: 4, py: 1.4 }}>
                            Next: {other.name} architecture
                        </Button>
                    </Box>
                </motion.div>
            </Box>
        </Box>
    );
};

export default Architecture;
