import { Box, Typography } from '@mui/material';
import { useThemeMode } from '../../theme/ThemeContext';
import type { Relation, Table } from '../../data/flagship';

// Layout constants (SVG user units)
const TABLE_W = 232;
const HEADER_H = 30;
const ROW_H = 21;
const BODY_PAD = 6;
const GAP_X = 92;
const GAP_Y = 44;
const MARGIN_X = 52;
const MARGIN_Y = 20;
const LANE_START = 16;
const LANE_STEP = 13;

const tableHeight = (t: Table) => HEADER_H + BODY_PAD * 2 + t.columns.length * ROW_H;

/**
 * Entity-relationship diagram in crow's-foot notation.
 * Tables sit on a 3-column grid; relations are routed orthogonally through the
 * gutters between columns (each relation gets its own lane), so lines never cross a table.
 */
const ERDiagram = ({ tables, relations }: { tables: Table[]; relations: Relation[] }) => {
    const { resolved } = useThemeMode();
    const isLight = resolved === 'light';

    const ncols = Math.max(...tables.map((t) => t.col)) + 1;
    const nrows = Math.max(...tables.map((t) => t.row)) + 1;
    const rowHeights = Array.from({ length: nrows }, (_, r) =>
        Math.max(0, ...tables.filter((t) => t.row === r).map(tableHeight)));
    const rowY = (r: number) => MARGIN_Y + rowHeights.slice(0, r).reduce((a, h) => a + h + GAP_Y, 0);
    const colX = (c: number) => MARGIN_X + c * (TABLE_W + GAP_X);

    const width = MARGIN_X * 2 + ncols * TABLE_W + (ncols - 1) * GAP_X;
    const height = rowY(nrows - 1) + rowHeights[nrows - 1] + MARGIN_Y;

    const byId = Object.fromEntries(tables.map((t) => [t.id, t]));
    const fieldY = (t: Table, name: string) => {
        const i = Math.max(0, t.columns.findIndex((c) => c.name === name));
        return rowY(t.row) + HEADER_H + BODY_PAD + i * ROW_H + ROW_H / 2;
    };

    // Lane allocation per gutter. Gutter g sits to the right of column g (g = -1 is the left margin).
    const laneCount: Record<number, number> = {};
    const takeLane = (g: number) => (laneCount[g] = (laneCount[g] ?? -1) + 1);

    const line = isLight ? '#64748b' : '#94a3b8';

    const paths = relations.map((rel, i) => {
        const child = byId[rel.from];
        const parent = byId[rel.to];
        const y1 = fieldY(child, rel.fromCol);
        const y2 = fieldY(parent, 'id');
        let x1: number, x2: number, lx: number, d1: number, d2: number;

        if (child.col !== parent.col) {
            const toLeft = parent.col < child.col;
            const g = Math.min(child.col, parent.col);
            const gutterStart = colX(g) + TABLE_W;
            lx = gutterStart + LANE_START + takeLane(g) * LANE_STEP;
            x1 = toLeft ? colX(child.col) : colX(child.col) + TABLE_W;
            x2 = toLeft ? colX(parent.col) + TABLE_W : colX(parent.col);
            d1 = toLeft ? -1 : 1; // direction leaving the child
            d2 = toLeft ? -1 : 1; // direction entering the parent
        } else {
            const side = rel.side ?? 'right';
            const g = side === 'right' ? child.col : child.col - 1;
            const edge = side === 'right' ? colX(child.col) + TABLE_W : colX(child.col);
            const offset = LANE_START + takeLane(g) * LANE_STEP;
            // lanes in a gutter are counted from its left edge; mirror for the left side of a column
            lx = side === 'right' ? edge + offset : edge - (GAP_X - offset);
            if (g === -1) lx = edge - offset;
            x1 = x2 = edge;
            d1 = side === 'right' ? 1 : -1;
            d2 = -d1;
        }

        const d = `M ${x1} ${y1} H ${lx} V ${y2} H ${x2}`;
        // crow's foot ("many") at the child, double bar ("exactly one") at the parent
        const foot = `M ${x1 + d1 * 12} ${y1} L ${x1} ${y1 - 6} M ${x1 + d1 * 12} ${y1} L ${x1} ${y1} M ${x1 + d1 * 12} ${y1} L ${x1} ${y1 + 6}`;
        const bars = `M ${x2 - d2 * 7} ${y2 - 6} V ${y2 + 6} M ${x2 - d2 * 12} ${y2 - 6} V ${y2 + 6}`;
        return { key: `${rel.from}.${rel.fromCol}-${i}`, d, foot, bars };
    });

    return (
        <Box>
            <Typography sx={{ display: { xs: 'block', md: 'none' }, fontSize: '0.7rem', fontWeight: 700, color: 'text.secondary', mb: 1 }}>
                Swipe to explore the schema →
            </Typography>
            <Box sx={{ overflowX: 'auto', pb: 1 }}>
                <Box component="svg" viewBox={`0 0 ${width} ${height}`} role="img"
                    aria-label={`Entity relationship diagram: ${tables.map((t) => t.name).join(', ')}`}
                    sx={{ display: 'block', width: '100%', minWidth: 760, height: 'auto', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}>
                    {/* relations underneath tables */}
                    {paths.map((p) => (
                        <g key={p.key} fill="none" stroke={line} strokeWidth={1.4} strokeLinejoin="round">
                            <path d={p.d} />
                            <path d={p.foot} />
                            <path d={p.bars} />
                        </g>
                    ))}

                    {tables.map((t) => {
                        const x = colX(t.col);
                        const y = rowY(t.row);
                        const h = tableHeight(t);
                        return (
                            <g key={t.id}>
                                <rect x={x} y={y} width={TABLE_W} height={h} rx={9}
                                    fill={isLight ? '#ffffff' : '#0b1222'}
                                    stroke={isLight ? 'rgba(15,23,42,0.14)' : 'rgba(255,255,255,0.14)'} />
                                <path d={`M ${x} ${y + HEADER_H} V ${y + 9} Q ${x} ${y} ${x + 9} ${y} H ${x + TABLE_W - 9} Q ${x + TABLE_W} ${y} ${x + TABLE_W} ${y + 9} V ${y + HEADER_H} Z`}
                                    fill={t.color} fillOpacity={isLight ? 0.16 : 0.2} />
                                <rect x={x} y={y} width={4} height={h} rx={2} fill={t.color} />
                                <text x={x + 14} y={y + 19.5} fontSize={12.5} fontWeight={700} fill={isLight ? '#0f172a' : '#f1f5f9'}>{t.name}</text>
                                <line x1={x} x2={x + TABLE_W} y1={y + HEADER_H} y2={y + HEADER_H} stroke={isLight ? 'rgba(15,23,42,0.1)' : 'rgba(255,255,255,0.1)'} />
                                {t.columns.map((c, ci) => {
                                    const cy = y + HEADER_H + BODY_PAD + ci * ROW_H + ROW_H / 2;
                                    const keyColor = c.key === 'PK' ? '#f59e0b' : '#22d3ee';
                                    return (
                                        <g key={c.name}>
                                            {c.key && (
                                                <>
                                                    <rect x={x + 10} y={cy - 7} width={22} height={14} rx={3} fill={keyColor} fillOpacity={0.16} />
                                                    <text x={x + 21} y={cy + 3.5} fontSize={8.5} fontWeight={800} textAnchor="middle" fill={keyColor}>{c.key}</text>
                                                </>
                                            )}
                                            <text x={x + 38} y={cy + 4} fontSize={11} fontWeight={c.key === 'PK' ? 700 : 500} fill={isLight ? '#1e293b' : '#e2e8f0'}>{c.name}</text>
                                            <text x={x + TABLE_W - 10} y={cy + 4} fontSize={10} textAnchor="end" fill={isLight ? '#64748b' : '#94a3b8'}>{c.type}</text>
                                        </g>
                                    );
                                })}
                            </g>
                        );
                    })}
                </Box>
            </Box>

            {/* Legend */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, mt: 2, justifyContent: 'center' }}>
                <LegendItem label="Primary key"><KeyBadge text="PK" color="#f59e0b" /></LegendItem>
                <LegendItem label="Foreign key"><KeyBadge text="FK" color="#22d3ee" /></LegendItem>
                <LegendItem label="One-to-many">
                    <svg width="40" height="14" viewBox="0 0 40 14" aria-hidden>
                        <g fill="none" stroke={line} strokeWidth="1.4">
                            <path d="M2 7 H38" /><path d="M5 1 V13 M10 1 V13" /><path d="M26 7 L38 1 M26 7 L38 7 M26 7 L38 13" />
                        </g>
                    </svg>
                </LegendItem>
            </Box>
        </Box>
    );
};

const KeyBadge = ({ text, color }: { text: string; color: string }) => (
    <Box component="span" sx={{ fontFamily: 'monospace', fontSize: '0.6rem', fontWeight: 800, color, bgcolor: `${color}29`, px: 0.6, py: 0.1, borderRadius: 0.5 }}>{text}</Box>
);

const LegendItem = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
        {children}
        <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: 'text.secondary' }}>{label}</Typography>
    </Box>
);

export default ERDiagram;
