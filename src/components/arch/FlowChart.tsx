import { Box, Typography } from '@mui/material';
import { Flag, PlayCircle } from 'lucide-react';
import { useThemeMode } from '../../theme/ThemeContext';
import type { FlowStep } from '../../data/flagship';

const C = {
    start: '#34d399',
    process: '#818cf8',
    decision: '#f59e0b',
    end: '#34d399',
    no: '#f87171',
};

const GRID = { xs: '1fr', md: '130px minmax(0, 320px) minmax(0, 1fr)' };

const DownArrow = ({ label, isLight }: { label?: string; isLight: boolean }) => (
    <Box sx={{ display: 'grid', gridTemplateColumns: GRID, columnGap: 3 }}>
        <Box sx={{ display: { xs: 'none', md: 'block' } }} />
        <Box sx={{ position: 'relative', height: 40, display: 'flex', justifyContent: 'center' }}>
            <svg width="16" height="40" viewBox="0 0 16 40" aria-hidden>
                <line x1="8" y1="0" x2="8" y2="33" stroke={isLight ? '#94a3b8' : '#64748b'} strokeWidth="2" />
                <path d="M2 30 L8 38 L14 30" fill="none" stroke={isLight ? '#94a3b8' : '#64748b'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {label && (
                <Typography component="span" sx={{
                    position: 'absolute', left: 'calc(50% + 14px)', top: '50%', transform: 'translateY(-50%)',
                    fontSize: '0.66rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.start,
                }}>
                    {label}
                </Typography>
            )}
        </Box>
    </Box>
);

const FlowChart = ({ steps }: { steps: FlowStep[] }) => {
    const { resolved } = useThemeMode();
    const isLight = resolved === 'light';
    const bg = isLight ? '#ffffff' : 'rgba(15,23,42,0.85)';

    return (
        <Box sx={{ maxWidth: 980, mx: 'auto' }}>
            {steps.map((step, i) => {
                const prev = steps[i - 1];
                const color = C[step.kind];
                return (
                    <Box key={step.title}>
                        {i > 0 && <DownArrow label={prev?.kind === 'decision' ? prev.yesLabel : undefined} isLight={isLight} />}
                        <Box sx={{ display: 'grid', gridTemplateColumns: GRID, columnGap: 3, rowGap: 1, alignItems: 'center' }}>
                            {/* Actor / swimlane label */}
                            <Typography sx={{
                                display: { xs: 'none', md: 'block' }, textAlign: 'right',
                                fontFamily: 'monospace', fontSize: '0.7rem', fontWeight: 700, color: 'text.secondary',
                            }}>
                                {step.actor}
                            </Typography>

                            {/* Main node */}
                            {step.kind === 'decision' ? (
                                <Box sx={{ position: 'relative', height: 108, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} aria-hidden>
                                        <polygon points="50,2 98,50 50,98 2,50" fill={isLight ? '#fffbeb' : 'rgba(245,158,11,0.08)'} stroke={color} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                                    </svg>
                                    <Box sx={{ position: 'relative', textAlign: 'center', px: 9 }}>
                                        <Typography sx={{ fontWeight: 800, fontSize: '0.84rem', lineHeight: 1.25 }}>{step.title}</Typography>
                                        <Typography sx={{ display: { md: 'none' }, fontFamily: 'monospace', fontSize: '0.62rem', color: 'text.secondary', mt: 0.25 }}>{step.actor}</Typography>
                                    </Box>
                                </Box>
                            ) : (
                                <Box sx={{
                                    display: 'flex', alignItems: 'flex-start', gap: 1.25, p: 1.75,
                                    borderRadius: step.kind === 'process' ? 2 : 6,
                                    bgcolor: bg, border: `1.5px solid ${color}`,
                                    boxShadow: `0 6px 20px -12px ${color}`,
                                }}>
                                    {step.kind !== 'process' && (
                                        <Box sx={{ color, mt: 0.1, flexShrink: 0 }}>
                                            {step.kind === 'start' ? <PlayCircle size={18} /> : <Flag size={18} />}
                                        </Box>
                                    )}
                                    <Box sx={{ minWidth: 0 }}>
                                        <Typography sx={{ fontWeight: 800, fontSize: '0.88rem', lineHeight: 1.3 }}>{step.title}</Typography>
                                        {step.detail && <Typography sx={{ color: 'text.secondary', fontSize: '0.75rem', lineHeight: 1.45, mt: 0.4 }}>{step.detail}</Typography>}
                                        <Typography sx={{ display: { md: 'none' }, fontFamily: 'monospace', fontSize: '0.62rem', color: 'text.secondary', mt: 0.5 }}>{step.actor}</Typography>
                                    </Box>
                                </Box>
                            )}

                            {/* "No" branch */}
                            {step.kind === 'decision' && step.no ? (
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, pl: { xs: 2, md: 0 } }}>
                                    <Box sx={{ position: 'relative', width: { xs: 28, md: 70 }, flexShrink: 0, height: 20 }}>
                                        <svg width="100%" height="20" viewBox="0 0 70 20" preserveAspectRatio="none" aria-hidden>
                                            <line x1="0" y1="10" x2="62" y2="10" stroke={C.no} strokeWidth="2" strokeDasharray="5 4" vectorEffect="non-scaling-stroke" />
                                        </svg>
                                        <Box sx={{ position: 'absolute', right: -2, top: 3, color: C.no, lineHeight: 0 }}>
                                            <svg width="9" height="14" viewBox="0 0 9 14" aria-hidden><path d="M1 1 L8 7 L1 13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        </Box>
                                    </Box>
                                    <Box sx={{
                                        flexGrow: 1, p: 1.25, borderRadius: 2,
                                        border: `1px dashed ${C.no}99`, bgcolor: isLight ? '#fef2f2' : 'rgba(248,113,113,0.07)',
                                    }}>
                                        <Typography sx={{ fontSize: '0.62rem', fontWeight: 900, letterSpacing: '0.1em', textTransform: 'uppercase', color: C.no }}>
                                            {step.noLabel ?? 'No'}
                                        </Typography>
                                        <Typography sx={{ fontSize: '0.76rem', color: 'text.secondary', lineHeight: 1.4 }}>{step.no}</Typography>
                                    </Box>
                                </Box>
                            ) : (
                                <Box sx={{ display: { xs: 'none', md: 'block' } }} />
                            )}
                        </Box>
                    </Box>
                );
            })}

            {/* Legend */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, mt: 4, justifyContent: 'center' }}>
                {[
                    { label: 'Start / end', el: <Box sx={{ width: 18, height: 11, borderRadius: 6, border: `2px solid ${C.start}` }} /> },
                    { label: 'Process', el: <Box sx={{ width: 18, height: 11, borderRadius: 0.5, border: `2px solid ${C.process}` }} /> },
                    { label: 'Decision', el: <Box sx={{ width: 11, height: 11, transform: 'rotate(45deg)', border: `2px solid ${C.decision}` }} /> },
                    { label: 'Rejected path', el: <Box sx={{ width: 18, borderTop: `2px dashed ${C.no}` }} /> },
                ].map((l) => (
                    <Box key={l.label} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                        {l.el}
                        <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: 'text.secondary' }}>{l.label}</Typography>
                    </Box>
                ))}
            </Box>
        </Box>
    );
};

export default FlowChart;
