// ─────────────────────────────────────────────────────────────
// Single source of truth for all portfolio content — SAP consulting
// ─────────────────────────────────────────────────────────────

export interface Experience {
    slug: string;
    role: string;
    company: string;
    period: string;
    domain: string;
    color: string;
    image: string;
    tech: string[];
    shortDesc: string;
    responsibilities: string[];
    recommendations?: { author: string; relation: string; text: string }[];
}

export const experienceData: Experience[] = [
    {
        slug: 'bsw-outlet',
        role: 'SAP Consultant — BTP & Business Process',
        company: 'BSW Outlet',
        period: 'January 2026 - Present',
        domain: 'SAP BTP · Retail & Warehouse Operations',
        color: 'border-primary',
        image: '/images/project-fiori.jpg',
        tech: ['SAP BTP', 'SAP Build', 'Fiori/UI5', 'Cloud Integration', 'Analytics Cloud', 'S/4HANA'],
        shortDesc: 'Leading SAP BTP-driven process digitization for a retail warehouse — extending S/4HANA with Fiori apps, automated workflows and real-time analytics.',
        responsibilities: [
            'Design SAP BTP extensions connecting warehouse operations to S/4HANA core, delivering real-time inventory visibility and order fulfillment.',
            'Build Fiori/UI5 applications and SAP Build Process Automation flows that cut manual order processing effort by over 60%.',
            'Configure SAP Cloud Integration flows to sync warehouse, payroll and inventory systems into a single source of truth.',
            'Deliver SAP Analytics Cloud dashboards for stock levels, workforce scheduling and KPI tracking across departments.',
            'Bridge business process owners and IT, translating warehouse pain points into BTP solution designs that reduce cost and improve workflows.',
        ],
        recommendations: []
    },
    {
        slug: 'beauty-and-company',
        role: 'SAP Commerce & Integration Consultant',
        company: 'Beauty and Company',
        period: 'March 2023 - December 2025',
        domain: 'SAP Customer Experience · E-Commerce',
        color: 'border-secondary',
        image: '/images/btp-integration.jpg',
        tech: ['SAP Commerce Cloud', 'Cloud Integration', 'BTP', 'API Management', 'Analytics Cloud'],
        shortDesc: 'Delivered the complete SAP Customer Experience ecosystem — commerce storefront, omnichannel integrations and customer analytics for a beauty e-commerce brand.',
        responsibilities: [
            'Implemented and maintained the SAP Commerce Cloud storefront driving sustained online sales growth across global markets.',
            'Built SAP Cloud Integration flows connecting commerce, order management and payment providers into a unified customer journey.',
            'Configured API Management and Open Connectors to integrate CRM, marketing and logistics systems with the commerce core.',
            'Delivered customer analytics and campaign dashboards on SAP Analytics Cloud to inform merchandising and retention strategy.',
            'Managed end-to-end digital presence from solution design and deployment to analytics and continuous optimization.',
        ],
        recommendations: []
    },
    {
        slug: 'attra',
        role: 'SAP Technical Consultant',
        company: 'Attra, a Synechron Company',
        period: 'July 2021 - December 2022',
        domain: 'Financial Services · SAP Banking & Integration',
        color: 'border-primary',
        image: '/images/s4hana.jpg',
        tech: ['SAP S/4HANA', 'ABAP', 'Cloud Integration', 'SAP HANA', 'Automation', 'AWS'],
        shortDesc: 'Developed robust SAP integration and back-end solutions plus automated test frameworks for high-volume financial transaction processing.',
        responsibilities: [
            'Architected and implemented scalable SAP back-end services for high-volume financial transaction processing and settlement workflows.',
            'Developed comprehensive automated testing suites, reducing manual testing overhead by 40% across SAP release cycles.',
            'Orchestrated CI/CD pipelines to streamline the development-to-deployment lifecycle for SAP custom developments.',
            'Collaborated with global teams to maintain and scale cloud infrastructure on AWS, ensuring 99.9% system availability.',
            'Ensured compliance with strict financial security standards and regulatory requirements across all SAP modules.',
        ],
        recommendations: [
            {
                author: "Tina Huges",
                relation: "Client",
                text: "Mudassir has continuously provided the highest level of service in the testing of our applications. He demonstrates strong technical knowledge and attention to detail, allowing the team to release without defects. He brings a positive attitude to every meeting, building relationships while also delivering on his commitments."
            },
            {
                author: "Shefali",
                relation: "Senior Colleague",
                text: "Muddasir is a hard working guy. He has a deep knowledge on Test automation and exposure to various automation tools. He is a seasoned quality analyst and always willing to learn new things."
            }
        ]
    },
    {
        slug: 'aditi',
        role: 'SAP Data & Analytics Consultant',
        company: 'Aditi Digital Solutions',
        period: 'February 2020 - May 2021',
        domain: 'Marketing & Media · SAP Analytics Cloud',
        color: 'border-secondary',
        image: '/images/btp-analytics.jpg',
        tech: ['SAP Analytics Cloud', 'SAP HANA', 'Datasphere', 'Cloud Integration', 'AWS'],
        shortDesc: 'Architected data and analytics solutions for the marketing and media industry, turning raw campaign data into business intelligence on SAP Analytics Cloud.',
        responsibilities: [
            'Engineered data pipelines to process and analyze large-scale media consumption and campaign performance data.',
            'Integrated predictive models to provide targeted marketing insights and campaign optimization recommendations.',
            'Designed and deployed serverless data architecture, significantly reducing operational costs and improving scalability.',
            'Worked closely with marketing stakeholders to transform raw data into interactive SAP Analytics Cloud dashboards and actionable intelligence.',
            'Optimized data ingestion pipelines, improving real-time processing for streaming media metrics and audience analytics.',
        ],
        recommendations: [
            {
                author: "Aamir",
                relation: "Client",
                text: "I have had the opportunity to work with Mudassir for the last two years, Mudassir has consistently shown his grasp and mastery at his occupation and the art of thinking outside the box. Any team would be lucky to have him in their team."
            },
            {
                author: "Aditi Digital Team",
                relation: "Colleague",
                text: "Mudassir is a technology enthusiast and he has valuable potential in the streams of Data Science, Machine Learning, Deep Learning, Python Programming, and Neural Networks."
            }
        ]
    },
    {
        slug: 'aurangabad-electricals',
        role: 'SAP MM / Production Analyst',
        company: 'Aurangabad Electricals',
        period: 'October 2017 - November 2019',
        domain: 'Manufacturing · SAP MM / PP',
        color: 'border-primary',
        image: '/images/project-cleancore.jpg',
        tech: ['SAP MM', 'SAP PP', 'S/4HANA', 'Analytics Cloud', 'Process Optimization'],
        shortDesc: 'Spearheaded materials management and production process digitization within the manufacturing domain, optimizing workflows with SAP MM/PP.',
        responsibilities: [
            'Led initiatives to digitize materials management and production planning, optimizing aluminum die-casting processes through SAP MM/PP.',
            'Implemented systems to monitor and analyze production line data, identifying bottlenecks and efficiency opportunities.',
            'Reduced scrap rates by 15% through meticulous analytical problem-solving and process redesign.',
            'Collaborated with the manufacturing team to integrate SAP best practices into the standard design and planning workflow.',
            'Authored technical documentation for new manufacturing methodologies and quality control standards.',
        ],
        recommendations: [
            {
                author: "Sushmitha",
                relation: "Colleague",
                text: "Mudassir has very good technical knowledge and it is very much comfortable to work with him. Mudassir has an ability to tackle challenges easily."
            }
        ]
    }
];

export const generalRecommendations = [
    {
        author: "Dr. Daniel Nguyen",
        title: "Professor at IWU | Academic Mentor",
        text: "Mudassir happened to be one of my top students and research mentees at Indiana Wesleyan University (IWU). I rated him as one of the top 5% in the Information Systems Management Programs at IWU. He was very prompt in submitting his work as well as paying attention in detail to addressing assignments requirements."
    }
];

// ─────────────────────────────────────────────────────────────
// SAP BTP capabilities (six pillars)
// ─────────────────────────────────────────────────────────────
export interface BtpCapability {
    slug: string;
    title: string;
    tagline: string;
    color: string;
    gradient: string;
    image: string;
    description: string;
    services: string[];
    metrics: { label: string; value: string; desc: string }[];
    howItWorks: string[];
    businessValue: string;
}

export const btpCapabilities: BtpCapability[] = [
    {
        slug: 'application-development',
        title: 'Application Development',
        tagline: 'Build cloud-native extensions',
        color: '#0A6ED1',
        gradient: 'linear-gradient(135deg, #0A6ED1, #00A8E0)',
        image: '/images/btp-appdev.jpg',
        description: 'Design and ship custom SAP applications and extensions with the Cloud Application Programming Model (CAP), SAP Build and Fiori/UI5 — clean, cloud-native and integrated with S/4HANA.',
        services: ['SAP CAP (Cloud Application Programming Model)', 'SAP Fiori / SAPUI5', 'ABAP Cloud / RAP', 'SAP Build Apps', 'SAP Build Work Zone'],
        metrics: [
            { label: 'Delivery Speed', value: '3×', desc: 'faster app delivery with CAP + low-code' },
            { label: 'Custom Code', value: '-60%', desc: 'less boilerplate via CAP service definitions' },
            { label: 'Dev Effort', value: '-50%', desc: 'reduced with reusable Fiori elements' },
            { label: 'Time-to-Value', value: '2×', desc: 'faster with SAP Build low-code tools' },
        ],
        howItWorks: [
            'Model-first development with CAP — define the data model once, get OData services and UI scaffolding automatically.',
            'Fiori/UI5 for a consistent, role-based SAP user experience across desktop and mobile.',
            'ABAP Cloud / RAP for clean-core extensions that live in the cloud rather than customizing the core.',
            'SAP Build Apps and Work Zone for citizen developers and a unified launchpad.',
        ],
        businessValue: 'Extensions built on BTP keep the S/4HANA core clean and upgrade-safe, so innovation ships faster without ever compromising the next upgrade cycle.',
    },
    {
        slug: 'integration',
        title: 'Integration',
        tagline: 'Connect any system, any cloud',
        color: '#00A8E0',
        gradient: 'linear-gradient(135deg, #00A8E0, #00B0A0)',
        image: '/images/btp-integration.jpg',
        description: 'Unify SAP and third-party systems with SAP Integration Suite — Cloud Integration (CPI), API Management, Event Mesh and Open Connectors for a connected enterprise.',
        services: ['SAP Cloud Integration (CPI)', 'API Management', 'Event Mesh', 'Open Connectors', 'Integration Advisor'],
        metrics: [
            { label: 'Integration Time', value: '-70%', desc: 'faster with prebuilt content packages' },
            { label: 'Manual Sync', value: '-90%', desc: 'eliminated via scheduled integration flows' },
            { label: 'Connectors', value: '2500+', desc: 'prebuilt endpoints for SaaS and on-prem' },
            { label: 'Error Recovery', value: '99.9%', desc: 'reliable message retry & monitoring' },
        ],
        howItWorks: [
            'Cloud Integration (CPI) flows orchestrate message transformation and routing between SAP and non-SAP systems.',
            'API Management exposes governed, secured APIs for partners and internal consumers.',
            'Event Mesh enables real-time, event-driven architectures between applications.',
            'Open Connectors provide out-of-the-box connectivity to 2500+ third-party SaaS applications.',
        ],
        businessValue: 'A connected enterprise reacts faster. Integration Suite removes data silos so processes flow end-to-end — from procurement to finance — without manual hand-offs.',
    },
    {
        slug: 'data-analytics',
        title: 'Data & Analytics',
        tagline: 'One trusted data foundation',
        color: '#00B0A0',
        gradient: 'linear-gradient(135deg, #00B0A0, #0A6ED1)',
        image: '/images/btp-data.jpg',
        description: 'Build a single source of truth with SAP HANA Cloud, SAP Datasphere and SAP Analytics Cloud — in-memory performance, governed data and self-service analytics.',
        services: ['SAP HANA Cloud', 'SAP Datasphere', 'SAP Analytics Cloud', 'Master Data Governance', 'SAP Data Intelligence'],
        metrics: [
            { label: 'Query Speed', value: '100×', desc: 'faster with in-memory HANA' },
            { label: 'Report Build', value: '-80%', desc: 'time saved with self-service SAC' },
            { label: 'Data Accuracy', value: '99.9%', desc: 'with governed master data' },
            { label: 'Decision Speed', value: '5×', desc: 'faster with live KPI dashboards' },
        ],
        howItWorks: [
            'SAP HANA Cloud delivers in-memory performance for real-time transactional and analytical workloads.',
            'SAP Datasphere unifies data across SAP and non-SAP sources with governance and lineage.',
            'SAP Analytics Cloud empowers business users with self-service dashboards, planning and predictive analytics.',
            'Master Data Governance ensures consistent, trusted master data across the enterprise.',
        ],
        businessValue: 'Trusted, real-time data turns reporting from a monthly chore into a daily decision tool. Leaders see live KPIs and act while the opportunity is still open.',
    },
    {
        slug: 'artificial-intelligence',
        title: 'Artificial Intelligence',
        tagline: 'Business AI that ships',
        color: '#7C5CFF',
        gradient: 'linear-gradient(135deg, #7C5CFF, #0A6ED1)',
        image: '/images/btp-ai.jpg',
        description: 'Embed AI into core business processes with SAP AI Core, Joule and SAP Business AI services — from document extraction to generative copilots.',
        services: ['SAP AI Core / AI Launchpad', 'Joule (Generative AI)', 'Document Information Extraction', 'Data Attribute Recommendation', 'Generative AI Hub'],
        metrics: [
            { label: 'Task Automation', value: '60%', desc: 'of repetitive work handed to AI' },
            { label: 'Doc Processing', value: '3 min', desc: 'vs 1 hour manual extraction' },
            { label: 'Decision Speed', value: '10×', desc: 'faster with AI recommendations' },
            { label: 'Model Accuracy', value: '92%', desc: 'production-validated predictions' },
        ],
        howItWorks: [
            'SAP AI Core manages the full ML lifecycle — training, deployment and monitoring of models at scale.',
            'Document Information Extraction extracts structured data from invoices, POs and contracts automatically.',
            'Joule brings a generative AI copilot into SAP applications for natural-language insights.',
            'Generative AI Hub provides governed access to leading LLMs for custom copilot scenarios.',
        ],
        businessValue: 'AI compounds — it gets faster and cheaper with scale. Embedding Business AI into order-to-cash and procure-to-pay frees teams to focus on strategy, not data entry.',
    },
    {
        slug: 'automation',
        title: 'Automation',
        tagline: 'Automate the routine',
        color: '#F0AB00',
        gradient: 'linear-gradient(135deg, #F0AB00, #00A8E0)',
        image: '/images/btp-automation.jpg',
        description: 'Eliminate manual, repetitive work with SAP Build Process Automation, RPA and Workflow Management — low-code automation that spans SAP and third-party apps.',
        services: ['SAP Build Process Automation', 'Intelligent RPA', 'Workflow Management', 'Decision Management', 'Process Visibility'],
        metrics: [
            { label: 'Manual Effort', value: '-80%', desc: 'cut on repetitive processes' },
            { label: 'Process Errors', value: '-75%', desc: 'fewer human data-entry mistakes' },
            { label: 'Cycle Time', value: '-65%', desc: 'faster approvals & workflows' },
            { label: 'Freed Hours', value: '20h', desc: 'per week returned to the team' },
        ],
        howItWorks: [
            'SAP Build Process Automation lets business teams design workflows with drag-and-drop low-code.',
            'Intelligent RPA bots automate legacy UI interactions where no API exists.',
            'Workflow Management orchestrates approvals and human tasks with full audit trails.',
            'Decision Management encodes business rules so processes branch automatically.',
        ],
        businessValue: 'Automation is like adding headcount without hiring. Routines that consumed full days — approvals, reconciliations, status updates — run unattended, 24/7, without errors.',
    },
    {
        slug: 'identity-security',
        title: 'Identity & Security',
        tagline: 'Secure by design, compliant by default',
        color: '#00857A',
        gradient: 'linear-gradient(135deg, #00857A, #0A6ED1)',
        image: '/images/project-cleancore.jpg',
        description: 'Protect the enterprise with SAP Cloud Identity Services, SSO, role-based authorization and audit logging — enterprise-grade access control without the friction.',
        services: ['SAP Cloud Identity Services (IAS)', 'Identity Provisioning (IPS)', 'Single Sign-On (SSO)', 'XSUAA / Authorization', 'Audit Log Service'],
        metrics: [
            { label: 'Onboarding', value: '3×', desc: 'faster user provisioning via SSO' },
            { label: 'Security Issues', value: '-70%', desc: 'fewer vulnerabilities with best practices' },
            { label: 'Secrets Handling', value: '100%', desc: 'automated rotation & vault storage' },
            { label: 'Audit Effort', value: '5×', desc: 'less compliance overhead via logs' },
        ],
        howItWorks: [
            'SAP Cloud Identity Services (IAS) provides central authentication and SSO across the SAP landscape.',
            'Identity Provisioning (IPS) syncs users and roles from HR systems automatically.',
            'XSUAA enforces role-based authorization at the application level.',
            'Audit Log Service captures compliance evidence automatically for audits.',
        ],
        businessValue: 'Enterprise deals require SSO and compliance. Having secure-by-default identity removes the biggest blocker to closing contracts — and shrinks audit effort from weeks to hours.',
    },
];

// ─────────────────────────────────────────────────────────────
// SAP solutions (S/4HANA + Line of Business clouds)
// ─────────────────────────────────────────────────────────────
export interface SapSolution {
    name: string;
    desc: string;
    image: string;
    tags: string[];
}

export const sapSolutions: SapSolution[] = [
    { name: 'SAP S/4HANA', desc: 'Next-generation ERP core — finance, logistics and manufacturing on an in-memory platform.', image: '/images/s4hana.jpg', tags: ['ERP', 'Finance', 'Logistics'] },
    { name: 'SAP SuccessFactors', desc: 'Cloud HCM for recruiting, onboarding, learning and performance management.', image: '/images/successfactors.jpg', tags: ['HCM', 'Talent', 'HR'] },
    { name: 'SAP Ariba', desc: 'Source-to-pay procurement and supplier collaboration across a global business network.', image: '/images/ariba.jpg', tags: ['Procurement', 'Supply Chain', 'S2P'] },
    { name: 'SAP Analytics Cloud', desc: 'BI, planning and predictive analytics in a single cloud for data-driven decisions.', image: '/images/analytics-cloud.jpg', tags: ['BI', 'Planning', 'Predictive'] },
    { name: 'SAP Customer Experience', desc: 'Commerce, sales, service and customer data solutions for omnichannel engagement.', image: '/images/btp-integration.jpg', tags: ['Commerce', 'CRM', 'CX'] },
    { name: 'SAP Build', desc: 'Low-code app development, process automation and workplace experiences.', image: '/images/btp-appdev.jpg', tags: ['Low-Code', 'Automation', 'Work Zone'] },
];

// ─────────────────────────────────────────────────────────────
// SAP projects (delivery portfolio)
// ─────────────────────────────────────────────────────────────
export interface SapProject {
    name: string;
    platform: string;
    image: string;
    apps: string;
    tags: string[];
    description: string;
}

export const sapProjects: SapProject[] = [
    {
        name: 'S/4HANA Migration & Clean Core',
        platform: 'SAP S/4HANA · RISE with SAP',
        image: '/images/project-migration.jpg',
        apps: 'Data migration, clean-core custom code, upgrade-safe extensions',
        tags: ['S/4HANA', 'Migration', 'Clean Core'],
        description: 'Migrated business processes to S/4HANA with a clean-core approach — moving custom code to BTP extensions so upgrades stay predictable and fast.',
    },
    {
        name: 'ERP–CRM Integration Hub',
        platform: 'SAP Integration Suite (CPI)',
        image: '/images/project-integration.jpg',
        apps: 'Cloud Integration flows, API Management, Event Mesh',
        tags: ['Integration Suite', 'CPI', 'API'],
        description: 'Built an integration hub connecting ERP, CRM and logistics with 40+ Cloud Integration flows, eliminating manual data sync and reconciliation.',
    },
    {
        name: 'Warehouse Fiori Apps',
        platform: 'SAP Fiori / SAPUI5',
        image: '/images/project-fiori.jpg',
        apps: 'Role-based Fiori launchpad, mobile inventory, order tracking',
        tags: ['Fiori', 'UI5', 'Mobile'],
        description: 'Delivered role-based Fiori applications for warehouse operations — mobile inventory counts, order fulfillment and real-time stock visibility.',
    },
    {
        name: 'Executive Analytics Command Center',
        platform: 'SAP Analytics Cloud · Datasphere',
        image: '/images/project-analytics.jpg',
        apps: 'Live KPI dashboards, planning models, predictive forecasts',
        tags: ['Analytics Cloud', 'Datasphere', 'BI'],
        description: 'Created a real-time executive dashboard suite unifying sales, finance and operations KPIs into a single trusted data story.',
    },
    {
        name: 'Order-to-Cash Process Automation',
        platform: 'SAP Build Process Automation',
        image: '/images/project-automation.jpg',
        apps: 'Automated approvals, RPA bots, workflow orchestration',
        tags: ['Automation', 'RPA', 'Workflow'],
        description: 'Automated the order-to-cash cycle — from order capture and approvals to invoicing — cutting manual effort by 80% and removing data-entry errors.',
    },
    {
        name: 'HR Employee Self-Service',
        platform: 'SAP SuccessFactors · BTP Extension',
        image: '/images/project-successfactors.jpg',
        apps: 'Employee onboarding, leave management, approvals portal',
        tags: ['SuccessFactors', 'BTP', 'HCM'],
        description: 'Extended SAP SuccessFactors with a BTP self-service portal for onboarding, leave requests and approval workflows across the workforce.',
    },
];

// ─────────────────────────────────────────────────────────────
// Stats
// ─────────────────────────────────────────────────────────────
export const stats = [
    { value: '10+', label: 'Years Experience' },
    { value: '6', label: 'BTP Pillars Mastered' },
    { value: '20+', label: 'Enterprise Integrations' },
    { value: '15+', label: 'Cloud Certifications' },
];
