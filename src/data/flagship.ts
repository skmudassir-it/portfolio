// ─────────────────────────────────────────────────────────────
// Flagship systems: DockPass & AMS ERP
// Product facts come from dockpass.org and the AMS ERP product page.
// Data models are simplified views of each product's documented
// features, not exact production schemas.
// ─────────────────────────────────────────────────────────────

export type NodeKind = 'client' | 'service' | 'external' | 'data' | 'infra';

export interface ArchNode {
    title: string;
    sub?: string;
    icon: string; // lucide icon name, resolved in the diagram component
    kind: NodeKind;
}

export interface ArchTier {
    label: string;
    nodes: ArchNode[];
    /** label on the arrow leading into the NEXT tier */
    link?: string;
}

export type FlowKind = 'start' | 'process' | 'decision' | 'end';

export interface FlowStep {
    kind: FlowKind;
    title: string;
    detail?: string;
    actor?: string;
    /** for decisions: what happens on the "no" path */
    no?: string;
    /** for decisions: the label on the main ("yes") path */
    yesLabel?: string;
    noLabel?: string;
}

export interface Column {
    name: string;
    type: string;
    key?: 'PK' | 'FK';
}

export interface Table {
    id: string;
    name: string;
    col: number; // grid column 0..2
    row: number; // grid row 0..2
    color: string;
    columns: Column[];
}

export interface Relation {
    from: string; // child table id
    fromCol: string; // FK column name
    to: string; // parent table id
    side?: 'left' | 'right'; // for same-column relations
}

export interface Decision {
    icon: string;
    title: string;
    text: string;
}

export interface FlagshipSystem {
    slug: 'dockpass' | 'amserp';
    name: string;
    url: string;
    logo: string;
    image: string;
    imageAlt: string;
    tagline: string;
    headline: string;
    summary: string;
    role: string;
    accent: string;
    gradient: string;
    stack: string[];
    stats: { value: string; label: string }[];
    architecture: { title: string; caption: string; tiers: ArchTier[] };
    flow: { title: string; caption: string; steps: FlowStep[] };
    dataModel: { title: string; caption: string; engine: string; tables: Table[]; relations: Relation[] };
    decisions: Decision[];
    modules?: { code: string; name: string; icon: string }[];
}

// ─────────────────────────────────────────────────────────────
// DockPass
// ─────────────────────────────────────────────────────────────
const dockpass: FlagshipSystem = {
    slug: 'dockpass',
    name: 'DockPass',
    url: 'https://dockpass.org',
    logo: '/flagship/dockpass-logo.webp',
    image: '/flagship/dockpass-gate.webp',
    imageAlt: 'Security guard scanning a DockPass QR pass at a warehouse gate',
    tagline: 'Pickup verification for warehouses',
    headline: 'Know exactly who drives away with your freight.',
    summary:
        'DockPass stops fraudulent cargo pickups. Every driver is checked live against a government ID with a face match, receives a single-use QR pass, and security, loading and final approval must all agree before a truck leaves the dock.',
    role: 'Founder & developer',
    accent: '#0891b2',
    gradient: 'linear-gradient(135deg, #0891b2, #4f46e5)',
    stack: ['Next.js', 'React', 'TypeScript', 'Server API routes', 'ID verification API', 'RBAC', 'QR credentials', 'Audit logging'],
    stats: [
        { value: '3', label: 'Checkpoints must agree' },
        { value: '1×', label: 'Single-use QR pass' },
        { value: '0', label: 'Driver apps to install' },
        { value: '4', label: 'Staff roles' },
    ],
    architecture: {
        title: 'System architecture',
        caption:
            'One Next.js application serves every role from a phone, tablet or desktop browser. Identity checks are delegated to an external verification provider; passes, scans and checkpoint decisions are written transactionally with a full audit trail.',
        tiers: [
            {
                label: 'Clients',
                link: 'HTTPS · role-scoped sessions',
                nodes: [
                    { title: 'Driver', sub: 'Phone browser · Handling ID', icon: 'Smartphone', kind: 'client' },
                    { title: 'Security gate', sub: 'Camera QR scan', icon: 'ScanLine', kind: 'client' },
                    { title: 'Loading dock', sub: 'Pallet count', icon: 'Tablet', kind: 'client' },
                    { title: 'Admin & approval', sub: 'Multi-warehouse dashboard', icon: 'Monitor', kind: 'client' },
                ],
            },
            {
                label: 'Application · Next.js',
                link: 'Transactional writes',
                nodes: [
                    { title: 'Shipment service', sub: 'Shipments · Handling IDs', icon: 'Truck', kind: 'service' },
                    { title: 'Verification orchestrator', sub: 'ID + face match · 3-attempt lock', icon: 'ScanFace', kind: 'service' },
                    { title: 'Pass issuer', sub: 'Single-use QR · time window', icon: 'QrCode', kind: 'service' },
                    { title: 'Scan validator', sub: 'Valid · unused · unexpired · this gate', icon: 'BadgeCheck', kind: 'service' },
                    { title: 'Checkpoint engine', sub: 'Gate → dock → approval', icon: 'GitMerge', kind: 'service' },
                    { title: 'Access control', sub: 'Roles · warehouse scoping', icon: 'KeyRound', kind: 'service' },
                ],
            },
            {
                label: 'Data & integrations',
                nodes: [
                    { title: 'Operational database', sub: 'Shipments · passes · scans · checkpoints', icon: 'Database', kind: 'data' },
                    { title: 'Audit trail', sub: 'Who · what · where · when', icon: 'ScrollText', kind: 'data' },
                    { title: 'ID verification provider', sub: 'License + live selfie · bring-your-own (Enterprise)', icon: 'Fingerprint', kind: 'external' },
                    { title: 'Alerts', sub: 'Denied scans · failed checks · held trucks', icon: 'Siren', kind: 'external' },
                ],
            },
        ],
    },
    flow: {
        title: 'Pickup verification flow',
        caption: 'From shipment creation to truck release. Every decision point fails closed: no verified driver, no pass; no valid pass, no entry.',
        steps: [
            { kind: 'start', title: 'Admin creates shipment', detail: 'Invoice number, pallet count, warehouse. A Handling ID is sent to the carrier.', actor: 'Company admin' },
            { kind: 'process', title: 'Driver verifies identity', detail: 'Enters the Handling ID, photographs the license and takes a live selfie in the phone browser.', actor: 'Driver' },
            { kind: 'decision', title: 'ID and face match?', yesLabel: 'Match', noLabel: 'No match', no: 'Retry; three failed checks lock the pickup', actor: 'ID provider' },
            { kind: 'decision', title: 'Admin accepts driver?', yesLabel: 'Accept', noLabel: 'Decline', no: 'Declined with a reason; no retry on this shipment', actor: 'Company admin' },
            { kind: 'process', title: 'Single-use QR pass issued', detail: 'Bound to one warehouse and one shipment, valid only inside its time window.', actor: 'DockPass' },
            { kind: 'decision', title: 'Gate scan valid?', yesLabel: 'Valid', noLabel: 'Denied', no: 'Denied atomically (used, expired, wrong gate); team alerted', actor: 'Security gate' },
            { kind: 'decision', title: 'Pallets match invoice?', yesLabel: 'Match', noLabel: 'Mismatch', no: 'Discrepancy flagged for final approval', actor: 'Loading dock' },
            { kind: 'decision', title: 'Final approval?', yesLabel: 'Clear', noLabel: 'Hold', no: 'Truck held with a reason; escalated to the company', actor: 'Approval' },
            { kind: 'end', title: 'Truck released', detail: 'Every step is in the audit trail.', actor: 'DockPass' },
        ],
    },
    dataModel: {
        title: 'Data model',
        caption: 'Simplified relational model. Shipments sit at the centre; every pass, scan and checkpoint decision traces back to a shipment, a warehouse and a staff member.',
        engine: 'Transactional database',
        tables: [
            { id: 'carriers', name: 'carriers', col: 0, row: 0, color: '#d97706', columns: [
                { name: 'id', type: 'uuid', key: 'PK' },
                { name: 'company_id', type: 'uuid' },
                { name: 'name', type: 'text' },
            ] },
            { id: 'warehouses', name: 'warehouses', col: 0, row: 1, color: '#d97706', columns: [
                { name: 'id', type: 'uuid', key: 'PK' },
                { name: 'company_id', type: 'uuid' },
                { name: 'name', type: 'text' },
                { name: 'timezone', type: 'text' },
            ] },
            { id: 'audit_log', name: 'audit_log', col: 0, row: 2, color: '#94a3b8', columns: [
                { name: 'id', type: 'bigint', key: 'PK' },
                { name: 'actor_id', type: 'uuid', key: 'FK' },
                { name: 'action', type: 'text' },
                { name: 'entity', type: 'text' },
                { name: 'at', type: 'timestamptz' },
            ] },
            { id: 'shipments', name: 'shipments', col: 1, row: 0, color: '#0891b2', columns: [
                { name: 'id', type: 'uuid', key: 'PK' },
                { name: 'warehouse_id', type: 'uuid', key: 'FK' },
                { name: 'carrier_id', type: 'uuid', key: 'FK' },
                { name: 'invoice_no', type: 'text' },
                { name: 'pallet_count', type: 'int' },
                { name: 'handling_id', type: 'text' },
                { name: 'status', type: 'enum' },
            ] },
            { id: 'checkpoints', name: 'checkpoints', col: 1, row: 1, color: '#059669', columns: [
                { name: 'id', type: 'uuid', key: 'PK' },
                { name: 'shipment_id', type: 'uuid', key: 'FK' },
                { name: 'staff_id', type: 'uuid', key: 'FK' },
                { name: 'stage', type: 'gate|dock|approval' },
                { name: 'pallets_counted', type: 'int' },
                { name: 'outcome', type: 'enum' },
                { name: 'reason', type: 'text' },
            ] },
            { id: 'staff', name: 'staff', col: 1, row: 2, color: '#6d28d9', columns: [
                { name: 'id', type: 'uuid', key: 'PK' },
                { name: 'warehouse_id', type: 'uuid', key: 'FK' },
                { name: 'role', type: 'enum' },
                { name: 'active', type: 'bool' },
            ] },
            { id: 'verifications', name: 'verifications', col: 2, row: 0, color: '#4f46e5', columns: [
                { name: 'id', type: 'uuid', key: 'PK' },
                { name: 'shipment_id', type: 'uuid', key: 'FK' },
                { name: 'id_check', type: 'enum' },
                { name: 'face_match', type: 'enum' },
                { name: 'attempts', type: 'int' },
                { name: 'decision', type: 'enum' },
            ] },
            { id: 'passes', name: 'passes', col: 2, row: 1, color: '#7c3aed', columns: [
                { name: 'id', type: 'uuid', key: 'PK' },
                { name: 'shipment_id', type: 'uuid', key: 'FK' },
                { name: 'token_hash', type: 'text' },
                { name: 'valid_from', type: 'timestamptz' },
                { name: 'expires_at', type: 'timestamptz' },
                { name: 'used_at', type: 'timestamptz' },
            ] },
            { id: 'scans', name: 'scans', col: 2, row: 2, color: '#7c3aed', columns: [
                { name: 'id', type: 'bigint', key: 'PK' },
                { name: 'pass_id', type: 'uuid', key: 'FK' },
                { name: 'staff_id', type: 'uuid', key: 'FK' },
                { name: 'gate', type: 'text' },
                { name: 'result', type: 'enum' },
                { name: 'scanned_at', type: 'timestamptz' },
            ] },
        ],
        relations: [
            { from: 'shipments', fromCol: 'warehouse_id', to: 'warehouses' },
            { from: 'shipments', fromCol: 'carrier_id', to: 'carriers' },
            { from: 'checkpoints', fromCol: 'shipment_id', to: 'shipments', side: 'left' },
            { from: 'checkpoints', fromCol: 'staff_id', to: 'staff', side: 'right' },
            { from: 'staff', fromCol: 'warehouse_id', to: 'warehouses' },
            { from: 'audit_log', fromCol: 'actor_id', to: 'staff' },
            { from: 'verifications', fromCol: 'shipment_id', to: 'shipments' },
            { from: 'passes', fromCol: 'shipment_id', to: 'shipments' },
            { from: 'scans', fromCol: 'pass_id', to: 'passes', side: 'right' },
            { from: 'scans', fromCol: 'staff_id', to: 'staff' },
        ],
    },
    decisions: [
        { icon: 'ScanFace', title: 'Verify before any credential exists', text: 'No QR is created until the ID check, face match and admin acceptance all pass. Three failed checks lock the pickup.' },
        { icon: 'QrCode', title: 'Single-use, scoped passes', text: 'Each pass is bound to one warehouse, one shipment and one time window. Cancelling a shipment revokes its pass.' },
        { icon: 'Lock', title: 'Atomic scan validation', text: 'Valid, unused, unexpired and correct-gate are checked in one atomic step, so a duplicate scan can never be accepted twice.' },
        { icon: 'GitMerge', title: 'Three-checkpoint consensus', text: 'Gate, loading dock and final approval are independent roles; a truck leaves only when all three agree.' },
        { icon: 'KeyRound', title: 'Role & warehouse isolation', text: 'Admin, security, loading and approval roles; staff only see their own warehouse. Deactivated staff keep their history.' },
        { icon: 'ScrollText', title: 'Audit-first design', text: 'Every scan, check and decision is logged with who, where and when, so a missing load always has a paper trail.' },
    ],
};

// ─────────────────────────────────────────────────────────────
// AMS ERP
// ─────────────────────────────────────────────────────────────
const amserp: FlagshipSystem = {
    slug: 'amserp',
    name: 'AMS ERP',
    url: 'https://amserp.org',
    logo: '/flagship/amserp-logo.svg',
    image: '/flagship/amserp-dashboard.jpg',
    imageAlt: 'AMS ERP home dashboard with cash, income, receivables and payables',
    tagline: 'Enterprise suite: one database, every process',
    headline: 'Run the whole business on one system.',
    summary:
        'AMS ERP brings purchasing, sales, CRM, production, quality, maintenance, warehouse, shipping, finance, controlling and HR into a single web application. A single posting engine turns every operational document into a balanced journal entry in real time.',
    role: 'Architect & developer',
    accent: '#4f46e5',
    gradient: 'linear-gradient(135deg, #4f46e5, #0d9488)',
    stack: ['Node.js', 'PostgreSQL', 'Docker', 'OpenID Connect SSO', 'TOTP 2FA', 'RBAC', 'CSV import', 'Dashboard builder'],
    stats: [
        { value: '12', label: 'Integrated modules' },
        { value: '200+', label: 'Screens & reports' },
        { value: '0.00', label: 'Trial balance, always' },
        { value: '100%', label: 'Changes audited' },
    ],
    architecture: {
        title: 'System architecture',
        caption:
            'A modular monolith: twelve business modules share one PostgreSQL database and one posting engine, shipped as a single Node service in one container. Every module posts to the same books, so nothing is keyed twice.',
        tiers: [
            {
                label: 'Clients & identity',
                link: 'HTTPS · rotating sessions',
                nodes: [
                    { title: 'Web app', sub: 'Role-aware dashboards · transaction-code search', icon: 'Monitor', kind: 'client' },
                    { title: 'SSO', sub: 'Google · Microsoft · any OIDC', icon: 'KeyRound', kind: 'external' },
                    { title: '2FA', sub: 'Authenticator codes · lockout', icon: 'ShieldCheck', kind: 'external' },
                ],
            },
            {
                label: 'Business modules',
                link: 'Operational documents',
                nodes: [
                    { title: 'Procure & produce', sub: 'MM · PP · QM', icon: 'Factory', kind: 'service' },
                    { title: 'Sell & serve', sub: 'SD · CRM · PM', icon: 'ShoppingCart', kind: 'service' },
                    { title: 'Move goods', sub: 'WMS · Shipping', icon: 'Warehouse', kind: 'service' },
                    { title: 'People & projects', sub: 'HR · PS', icon: 'Users', kind: 'service' },
                    { title: 'Finance & control', sub: 'FI · CO', icon: 'Landmark', kind: 'service' },
                    { title: 'Dashboards', sub: 'Drag-and-drop BI', icon: 'LayoutDashboard', kind: 'service' },
                ],
            },
            {
                label: 'Platform core · Node.js',
                link: 'ACID transactions',
                nodes: [
                    { title: 'Posting engine', sub: 'Documents → balanced journal entries', icon: 'Scale', kind: 'service' },
                    { title: 'Document flow', sub: 'Quotation ↔ payment links', icon: 'Workflow', kind: 'service' },
                    { title: 'Roles & approvals', sub: 'Per module/action · amount rules', icon: 'BadgeCheck', kind: 'service' },
                    { title: 'Audit trail', sub: 'Before/after on every change', icon: 'ScrollText', kind: 'service' },
                    { title: 'Data import', sub: 'CSV with dry run', icon: 'Upload', kind: 'service' },
                    { title: 'Attachments & email', sub: 'Files on any document', icon: 'Paperclip', kind: 'service' },
                ],
            },
            {
                label: 'Data & deployment',
                nodes: [
                    { title: 'PostgreSQL', sub: 'Master data · documents · ledger', icon: 'Database', kind: 'data' },
                    { title: 'Single container', sub: 'Your server or a managed cloud', icon: 'Container', kind: 'infra' },
                ],
            },
        ],
    },
    flow: {
        title: 'Procure-to-pay posting flow',
        caption: 'Post once and every ledger, stock figure and dashboard follows. Each step writes a balanced entry linked back to the document that caused it.',
        steps: [
            { kind: 'start', title: 'Purchase order', detail: 'Release-controlled PO creates a commitment.', actor: 'MM' },
            { kind: 'process', title: 'Goods receipt', detail: 'Dr Inventory · Cr GR/IR. Batches and serial numbers recorded.', actor: 'MM / WMS' },
            { kind: 'decision', title: 'Inspection passed?', yesLabel: 'Accept', noLabel: 'Hold', no: 'Stock stays on quality hold until a usage decision', actor: 'QM' },
            { kind: 'process', title: 'Supplier invoice', detail: 'Three-way match against PO and goods receipt.', actor: 'MM' },
            { kind: 'decision', title: 'Three-way match OK?', yesLabel: 'Matched', noLabel: 'Variance', no: 'Invoice blocked for payment until resolved', actor: 'MM' },
            { kind: 'decision', title: 'Entry balanced?', yesLabel: 'Post', noLabel: 'Reject', no: 'Unbalanced entries are rejected; nothing is written', actor: 'Posting engine' },
            { kind: 'process', title: 'Invoice posted', detail: 'Dr GR/IR · Cr Vendor', actor: 'FI' },
            { kind: 'process', title: 'Payment run', detail: 'Dr Vendor · Cr Bank', actor: 'FI' },
            { kind: 'end', title: 'Bank statement reconciled', detail: 'Matched and reconciled; the full document chain is linked both ways.', actor: 'FI' },
        ],
    },
    dataModel: {
        title: 'Data model',
        caption: 'Simplified view of the core schema. Operational documents link to each other through document flow, and every posting lands in double-entry journal lines inside a controlled fiscal period.',
        engine: 'PostgreSQL',
        tables: [
            { id: 'partners', name: 'business_partners', col: 0, row: 0, color: '#d97706', columns: [
                { name: 'id', type: 'uuid', key: 'PK' },
                { name: 'kind', type: 'customer|vendor' },
                { name: 'name', type: 'text' },
                { name: 'currency', type: 'char(3)' },
                { name: 'credit_limit', type: 'numeric' },
            ] },
            { id: 'pos', name: 'purchase_orders', col: 0, row: 1, color: '#0891b2', columns: [
                { name: 'id', type: 'uuid', key: 'PK' },
                { name: 'partner_id', type: 'uuid', key: 'FK' },
                { name: 'status', type: 'enum' },
                { name: 'release_state', type: 'enum' },
                { name: 'total', type: 'numeric' },
            ] },
            { id: 'grs', name: 'goods_receipts', col: 0, row: 2, color: '#0891b2', columns: [
                { name: 'id', type: 'uuid', key: 'PK' },
                { name: 'po_id', type: 'uuid', key: 'FK' },
                { name: 'batch', type: 'text' },
                { name: 'qty', type: 'numeric' },
                { name: 'quality_status', type: 'enum' },
            ] },
            { id: 'invoices', name: 'supplier_invoices', col: 1, row: 0, color: '#0891b2', columns: [
                { name: 'id', type: 'uuid', key: 'PK' },
                { name: 'partner_id', type: 'uuid', key: 'FK' },
                { name: 'po_id', type: 'uuid', key: 'FK' },
                { name: 'amount', type: 'numeric' },
                { name: 'match_status', type: 'enum' },
                { name: 'blocked', type: 'bool' },
            ] },
            { id: 'links', name: 'document_links', col: 1, row: 1, color: '#94a3b8', columns: [
                { name: 'id', type: 'bigint', key: 'PK' },
                { name: 'source_type', type: 'text' },
                { name: 'source_id', type: 'uuid' },
                { name: 'target_type', type: 'text' },
                { name: 'target_id', type: 'uuid' },
            ] },
            { id: 'entries', name: 'journal_entries', col: 1, row: 2, color: '#4f46e5', columns: [
                { name: 'id', type: 'uuid', key: 'PK' },
                { name: 'period_id', type: 'uuid', key: 'FK' },
                { name: 'source_type', type: 'text' },
                { name: 'source_id', type: 'uuid' },
                { name: 'posted_at', type: 'timestamptz' },
                { name: 'reversed_by', type: 'uuid' },
            ] },
            { id: 'accounts', name: 'gl_accounts', col: 2, row: 0, color: '#059669', columns: [
                { name: 'id', type: 'uuid', key: 'PK' },
                { name: 'number', type: 'text' },
                { name: 'name', type: 'text' },
                { name: 'type', type: 'enum' },
            ] },
            { id: 'lines', name: 'journal_lines', col: 2, row: 1, color: '#4f46e5', columns: [
                { name: 'id', type: 'bigint', key: 'PK' },
                { name: 'entry_id', type: 'uuid', key: 'FK' },
                { name: 'account_id', type: 'uuid', key: 'FK' },
                { name: 'debit', type: 'numeric' },
                { name: 'credit', type: 'numeric' },
                { name: 'cost_center', type: 'text' },
            ] },
            { id: 'periods', name: 'fiscal_periods', col: 2, row: 2, color: '#059669', columns: [
                { name: 'id', type: 'uuid', key: 'PK' },
                { name: 'year', type: 'int' },
                { name: 'period', type: 'int' },
                { name: 'status', type: 'open|closed' },
            ] },
        ],
        relations: [
            { from: 'pos', fromCol: 'partner_id', to: 'partners', side: 'left' },
            { from: 'grs', fromCol: 'po_id', to: 'pos', side: 'left' },
            { from: 'invoices', fromCol: 'partner_id', to: 'partners' },
            { from: 'invoices', fromCol: 'po_id', to: 'pos' },
            { from: 'entries', fromCol: 'period_id', to: 'periods' },
            { from: 'lines', fromCol: 'entry_id', to: 'entries' },
            { from: 'lines', fromCol: 'account_id', to: 'accounts', side: 'right' },
        ],
    },
    decisions: [
        { icon: 'Scale', title: 'One posting engine', text: 'Every module hands documents to a single engine that produces balanced journal entries, so finance is never reconciled by hand.' },
        { icon: 'CheckCircle2', title: 'Invariants enforced, not hoped for', text: 'Unbalanced entries are rejected. Inventory accounts equal stock value and GR/IR equals goods not yet invoiced.' },
        { icon: 'Undo2', title: 'Reverse, never delete', text: 'Periods and years are closed and carried forward; mistakes are corrected by reversal entries, preserving history.' },
        { icon: 'Workflow', title: 'Document flow both ways', text: 'Open any document and walk its chain from quotation to payment, with links in both directions.' },
        { icon: 'ShieldCheck', title: 'Security in every screen', text: 'OIDC single sign-on, authenticator 2FA, permissions per module and action, and approval rules by amount.' },
        { icon: 'Container', title: 'Modular monolith, one container', text: 'A single Node service on PostgreSQL: simple to deploy on your own server or a managed cloud, with a demo company or clean start.' },
    ],
    modules: [
        { code: 'MM', name: 'Materials management', icon: 'Package' },
        { code: 'SD', name: 'Sales & distribution', icon: 'ShoppingCart' },
        { code: 'PP', name: 'Production', icon: 'Factory' },
        { code: 'QM', name: 'Quality', icon: 'ClipboardCheck' },
        { code: 'WMS', name: 'Warehouse', icon: 'Warehouse' },
        { code: 'SHP', name: 'Shipping', icon: 'Truck' },
        { code: 'FI', name: 'Financial accounting', icon: 'Landmark' },
        { code: 'CO', name: 'Controlling', icon: 'PieChart' },
        { code: 'PS', name: 'Projects', icon: 'FolderKanban' },
        { code: 'HR', name: 'Human resources', icon: 'Users' },
        { code: 'CRM', name: 'Customer relations', icon: 'Target' },
        { code: 'PM', name: 'Maintenance & service', icon: 'Wrench' },
    ],
};

export const flagshipSystems: FlagshipSystem[] = [dockpass, amserp];
export const getFlagship = (slug: string | null) =>
    flagshipSystems.find((s) => s.slug === slug) ?? flagshipSystems[0];
