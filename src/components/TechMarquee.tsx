import { Box, Typography, useTheme } from '@mui/material';
import { Layers, Network, Cloud, Database, Code2, BarChart3, Workflow, Sparkles, Users, ShoppingCart, ShieldCheck, GitBranch } from 'lucide-react';

// SAP technology marquee — icon + name pills (no external brand requests)
const techs = [
    { name: 'SAP S/4HANA', icon: <Layers size={16} /> },
    { name: 'SAP BTP', icon: <Cloud size={16} /> },
    { name: 'Integration Suite', icon: <Network size={16} /> },
    { name: 'SAP Fiori', icon: <Code2 size={16} /> },
    { name: 'SAP CAP', icon: <Code2 size={16} /> },
    { name: 'Analytics Cloud', icon: <BarChart3 size={16} /> },
    { name: 'Datasphere', icon: <Database size={16} /> },
    { name: 'HANA Cloud', icon: <Database size={16} /> },
    { name: 'SAP Build', icon: <Workflow size={16} /> },
    { name: 'SuccessFactors', icon: <Users size={16} /> },
    { name: 'SAP Ariba', icon: <ShoppingCart size={16} /> },
    { name: 'SAP AI / Joule', icon: <Sparkles size={16} /> },
    { name: 'Cloud Identity', icon: <ShieldCheck size={16} /> },
    { name: 'Event Mesh', icon: <GitBranch size={16} /> },
];

// Duplicate for seamless loop
const doubled = [...techs, ...techs];

const TechMarquee = () => {
    const theme = useTheme();
    return (
        <Box component="section" sx={{
            position: 'relative', zIndex: 1, py: 6, px: 2,
            overflow: 'hidden', width: '100%',
            bgcolor: 'rgba(255,255,255,0.02)',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            borderBottom: '1px solid rgba(255,255,255,0.06)'
        }}>
            <Typography sx={{
                textAlign: 'center', color: 'text.secondary', fontWeight: 800,
                letterSpacing: '0.3em', textTransform: 'uppercase', fontSize: '0.7rem', mb: 3
            }}>
                SAP Technologies I Work With
            </Typography>
            <Box sx={{
                overflow: 'hidden', position: 'relative',
                maskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)',
                WebkitMaskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)'
            }}>
                <Box sx={{
                    display: 'flex', gap: 3, width: 'max-content',
                    animation: 'marquee 38s linear infinite',
                    '@keyframes marquee': {
                        '0%': { transform: 'translateX(0)' },
                        '100%': { transform: 'translateX(-50%)' }
                    },
                    '&:hover': { animationPlayState: 'paused' }
                }}>
                    {doubled.map((tech, i) => (
                        <Box key={i} sx={{
                            display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 'max-content',
                            px: 3, py: 1.75, borderRadius: 3,
                            bgcolor: 'rgba(10,110,209,0.08)', border: '1px solid rgba(10,110,209,0.18)',
                            transition: 'all 0.3s',
                            '&:hover': { bgcolor: 'rgba(10,110,209,0.16)', borderColor: 'rgba(10,110,209,0.4)' }
                        }}>
                            <Box sx={{ color: theme.palette.primary.main, display: 'flex' }}>{tech.icon}</Box>
                            <Typography className="marquee-label" sx={{ fontSize: '0.82rem', fontWeight: 700, color: 'text.primary', letterSpacing: '0.03em', whiteSpace: 'nowrap' }}>
                                {tech.name}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    );
};

export default TechMarquee;
