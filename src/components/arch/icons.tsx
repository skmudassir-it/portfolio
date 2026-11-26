import {
    Smartphone, ScanLine, Tablet, Monitor, Truck, ScanFace, QrCode, BadgeCheck, GitMerge, KeyRound,
    Database, ScrollText, Fingerprint, Siren, ShieldCheck, Factory, ShoppingCart, Warehouse, Users,
    Landmark, LayoutDashboard, Scale, Workflow, Upload, Paperclip, Container, Lock, CheckCircle2, Undo2,
    Package, ClipboardCheck, PieChart, FolderKanban, Target, Wrench, Server, Box as BoxIcon,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// Explicit map (not `import *`) so unused icons stay out of the bundle.
const ICONS: Record<string, LucideIcon> = {
    Smartphone, ScanLine, Tablet, Monitor, Truck, ScanFace, QrCode, BadgeCheck, GitMerge, KeyRound,
    Database, ScrollText, Fingerprint, Siren, ShieldCheck, Factory, ShoppingCart, Warehouse, Users,
    Landmark, LayoutDashboard, Scale, Workflow, Upload, Paperclip, Container, Lock, CheckCircle2, Undo2,
    Package, ClipboardCheck, PieChart, FolderKanban, Target, Wrench, Server,
};

export const ArchIcon = ({ name, size = 18 }: { name: string; size?: number }) => {
    const Icon = ICONS[name] ?? BoxIcon;
    return <Icon size={size} />;
};
