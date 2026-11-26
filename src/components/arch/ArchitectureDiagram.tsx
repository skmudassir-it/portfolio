import { Box, Typography } from '@mui/material';
import { useThemeMode } from '../../theme/ThemeContext';
import type { ArchTier, NodeKind } from '../../data/flagship';
import { ArchIcon } from './icons';

const KIND: Record<NodeKind, { color: string; label: string; dashed?: boolean }> = {
    client: { color: '#818cf8', label: 'Client' },
    service: { color: '#22d3ee', label: 'Service' },
    external: { color: '#f59e0b', label: 'External', dashed: true },
    data: { color: '#34d399', label: 'Data store' },
    infra: { color: '#94a3b8', label: 'Infrastructure' },
};

/** Vertical connector between tiers, with a travelling "packet" and a protocol label. */
const Connector = ({ label, isLight }: { label?: string; isLight: boolean }) => (
    <Box sx={{ position: 'relative', height: 56, display: 'flex', justifyContent: 'center' }} aria-hidden>
        <Box sx={{
            width: 2, height: '100%',
            background: `repeating-linear-gradient(to bottom, ${isLight ? 'rgba(79,70,229,0.45)' : 'rgba(129,140,248,0.55)'} 0 6px, transparent 6px 11px)`,
        }} />
        <Box sx={{
            position: 'absolute', left: '50%', top: 0, width: 8, height: 8, ml: '-4px', borderRadius: '50%',
            bgcolor: '#22d3ee', boxShadow: '0 0 10px #22d3ee',
            animation: 'archPacket 2.2s ease-in-out infinite',
            '@keyframes archPacket': { '0%': { top: 0, opacity: 0 }, '15%': { opacity: 1 }, '85%': { opacity: 1 }, '100%': { top: 48, opacity: 0 } },
            '@media (prefers-reduced-motion: reduce)': { animation: 'none', display: 'none' },
        }} />
        <Box sx={{ position: 'absolute', bottom: -2, left: '50%', transform: 'translateX(-50%)', color: isLight ? '#4f46e5' : '#818cf8', lineHeight: 0 }}>
            <svg width="14" height="9" viewBox="0 0 14 9"><path d="M1 1 L7 8 L13 1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Box>
        {label && (
            <Typography component="span" sx={{
                position: 'absolute', top: '50%', left: 'calc(50% + 14px)', transform: 'translateY(-50%)',
                fontFamily: 'monospace', fontSize: '0.68rem', fontWeight: 700, whiteSpace: 'nowrap',
                color: 'text.secondary', px: 1, py: 0.25, borderRadius: 1,
                bgcolor: isLight ? 'rgba(241,245,249,0.95)' : 'rgba(15,23,42,0.9)',
                border: `1px solid ${isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.08)'}`,
            }}>
                {label}
            </Typography>
        )}
    </Box>
);

const ArchitectureDiagram = ({ tiers }: { tiers: ArchTier[] }) => {
    const { resolved } = useThemeMode();
    const isLight = resolved === 'light';
    const tierBorder = isLight ? 'rgba(15,23,42,0.12)' : 'rgba(255,255,255,0.12)';
    const nodeBg = isLight ? '#ffffff' : 'rgba(15,23,42,0.75)';

    return (
        <Box>
            {tiers.map((tier, ti) => {
                const cols = tier.nodes.length >= 6 ? 3 : Math.min(tier.nodes.length, 4);
                return (
                    <Box key={tier.label}>
                        <Box sx={{
                            position: 'relative', borderRadius: 3, p: { xs: 1.5, md: 2.5 }, pt: { xs: 3.5, md: 4 },
                            border: `1px dashed ${tierBorder}`,
                            bgcolor: isLight ? 'rgba(248,250,252,0.7)' : 'rgba(255,255,255,0.02)',
                        }}>
                            <Typography sx={{
                                position: 'absolute', top: -11, left: 16, px: 1.25, py: 0.25, borderRadius: 1,
                                fontSize: '0.65rem', fontWeight: 900, letterSpacing: '0.16em', textTransform: 'uppercase',
                                color: isLight ? '#4f46e5' : '#a5b4fc',
                                bgcolor: isLight ? '#eef2ff' : '#1e1b4b',
                                border: `1px solid ${isLight ? 'rgba(79,70,229,0.25)' : 'rgba(129,140,248,0.35)'}`,
                            }}>
                                {String(ti + 1).padStart(2, '0')} · {tier.label}
                            </Typography>
                            <Box sx={{
                                display: 'grid', gap: { xs: 1.25, md: 1.5 },
                                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: `repeat(${cols}, 1fr)` },
                            }}>
                                {tier.nodes.map((node) => {
                                    const k = KIND[node.kind];
                                    return (
                                        <Box key={node.title} sx={{
                                            display: 'flex', alignItems: 'flex-start', gap: 1.25, p: 1.5, borderRadius: 2,
                                            bgcolor: nodeBg,
                                            border: `1px ${k.dashed ? 'dashed' : 'solid'} ${k.color}55`,
                                            borderLeft: `3px solid ${k.color}`,
                                            transition: 'transform 0.2s, box-shadow 0.2s',
                                            '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 24px -10px ${k.color}` },
                                        }}>
                                            <Box sx={{
                                                width: 34, height: 34, borderRadius: 1.5, flexShrink: 0,
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                color: k.color, bgcolor: `${k.color}1f`,
                                            }}>
                                                <ArchIcon name={node.icon} size={17} />
                                            </Box>
                                            <Box sx={{ minWidth: 0 }}>
                                                <Typography sx={{ fontWeight: 800, fontSize: '0.86rem', lineHeight: 1.3 }}>{node.title}</Typography>
                                                {node.sub && (
                                                    <Typography sx={{ color: 'text.secondary', fontSize: '0.72rem', lineHeight: 1.4, mt: 0.25 }}>{node.sub}</Typography>
                                                )}
                                            </Box>
                                        </Box>
                                    );
                                })}
                            </Box>
                        </Box>
                        {ti < tiers.length - 1 && <Connector label={tier.link} isLight={isLight} />}
                    </Box>
                );
            })}

            {/* Legend */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 3, justifyContent: 'center' }}>
                {(Object.keys(KIND) as NodeKind[])
                    .filter((kind) => tiers.some((t) => t.nodes.some((n) => n.kind === kind)))
                    .map((kind) => (
                        <Box key={kind} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                            <Box sx={{ width: 12, height: 12, borderRadius: 0.75, border: `2px ${KIND[kind].dashed ? 'dashed' : 'solid'} ${KIND[kind].color}` }} />
                            <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: 'text.secondary' }}>{KIND[kind].label}</Typography>
                        </Box>
                    ))}
            </Box>
        </Box>
    );
};

export default ArchitectureDiagram;
