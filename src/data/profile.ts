// Single typed configuration controlling all copy, metrics, architecture snippets,
// experience, skills, GitHub repos, certifications, resume paths, and contact links.
// Edit this file to update the entire portfolio without touching UI components.

export type SectionId =
  | 'hero'
  | 'pillars'
  | 'architecture'
  | 'work'
  | 'experience'
  | 'skills'
  | 'faq'
  | 'contact';

export interface NavItem {
  id: SectionId;
  protocol: string;
  label: string;
  shortLabel: string;
}

export interface KpiMetric {
  id: string;
  value: string;
  targetNumber: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sublabel: string;
}

export interface HeroNode {
  id: string;
  code: string;
  label: string;
  detail: string;
  stack: string;
  /** Relative position (0..1) inside the pixel wave canvas container */
  xPct: number;
  yPct: number;
}

export interface PillarItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  tag: string;
}

export interface ArchitectureStage {
  id: string;
  step: string;
  title: string;
  shortDesc: string;
  tools: string[];
  details: string[];
  linkedSkills: string[];
}

export interface CodeTab {
  id: string;
  filename: string;
  language: string;
  stageId: string;
  description: string;
  code: string;
  sampleLogLines: string[];
}

export type WorkCategory =
  | 'ALL'
  | 'FABRIC & WAREHOUSING'
  | 'ETL / SNOWFLAKE'
  | 'BI & AUTOMATION'
  | 'GITHUB';

export interface CaseStudyItem {
  id: string;
  index: string;
  title: string;
  badge: string;
  category: Exclude<WorkCategory, 'ALL'>;
  summary: string;
  /** Optional path under public/ (e.g. './media/healthcare-loop.mp4' or '.gif'). Leave undefined for built-in animated SVG schematic. */
  mediaClip?: string;
  /** Diagram variant for built-in <MediaLoop /> SVG fallback */
  loopVariant: 'healthcare' | 'construction' | 'finance' | 'github';
  /** External repo link for GitHub items */
  repoUrl?: string;
  context?: string;
  architecturePattern?: string[];
  techStack: string[];
  challenges?: string[];
  outcome?: string;
  ctaLabel: string;
}

export interface GithubRepoItem {
  id: string;
  name: string;
  /** Edit this description with your exact repo summary — no invented stars or claims */
  description: string;
  url: string;
  topics: string[];
}

export interface ExperienceRole {
  title: string;
  period: string;
  isCurrent?: boolean;
}

export interface ExperienceBullet {
  id: string;
  text: string;
  skills: string[];
}

export interface ExperienceCompany {
  id: string;
  company: string;
  /** Note: Confirm exact legal entity name vs. payslip before publishing if needed. */
  location: string;
  overallPeriod: string;
  badge?: string;
  roles: ExperienceRole[];
  bullets: ExperienceBullet[];
}

export interface EducationItem {
  degree: string;
  year: string;
  institution: string;
  metric: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  expires?: string;
  credentialId?: string;
  certificationNumber?: string;
  credentialUrl?: string;
  certificatePath?: string;
}

export type SkillTier = 'PRIMARY' | 'ENGINEERING' | 'EXPOSURE';

export interface SkillGroup {
  id: string;
  code: string;
  title: string;
  tier: SkillTier;
  subtitle: string;
  skills: {
    name: string;
    tier: SkillTier;
    usedInStages: string[];
  }[];
}

export interface FaqItem {
  id: string;
  code: string;
  question: string;
  answer: string;
}

export interface ResumeEdition {
  id: 'slate' | 'iim';
  code: string;
  title: string;
  subtitle: string;
  description: string;
  pdfPath: string;
  docxPath: string;
  pdfFilename: string;
  docxFilename: string;
}

export const PROFILE = {
  name: 'Kshitiz Dixit',
  monogram: 'KD.',
  headline: 'Associate Data Engineer | Microsoft Fabric • SQL • Snowflake',
  heroPitch: 'Data pipelines & cloud warehouses that outsmart messy source systems.',
  heroSupporting:
    'Building production ETL/ELT pipelines, ~160-table Microsoft Fabric warehousing, and BI-ready data platforms for US clients.',
  statusText: 'OPEN TO REMOTE & RELOCATION',
  location: 'Faridabad, Haryana, India',
  availability: 'Open to Global Remote & Relocation',
  email: 'dixitkshitiz25@gmail.com',
  phone: '+91 82900 18486',
  linkedin: 'https://www.linkedin.com/in/kshitiz-dixit-647755247',
  github: 'https://github.com/dixitkshitiz25oncloud',
  /** Optional Formspree endpoint (replace with your own form ID, e.g. 'https://formspree.io/f/xxxxxx'). Leave empty for pure mailto: fallback. */
  formspreeEndpoint: '',
  copyrightYear: '2026',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', protocol: '0://HERO', label: 'Overview', shortLabel: 'HERO' },
  { id: 'pillars', protocol: '1://PILLARS', label: 'Why Work With Me', shortLabel: 'PILLARS' },
  { id: 'architecture', protocol: '2://ARCHITECTURE', label: 'Pipeline Explorer', shortLabel: 'ARCH' },
  { id: 'work', protocol: '3://WORK', label: 'Selected Architectures', shortLabel: 'WORK' },
  { id: 'experience', protocol: '4://EXPERIENCE', label: 'Experience & Education', shortLabel: 'EXP' },
  { id: 'skills', protocol: '5://SKILLS', label: 'Stack Matrix', shortLabel: 'SKILLS' },
  { id: 'faq', protocol: '6://FAQ', label: 'Recruiter Diagnostics', shortLabel: 'FAQ' },
  { id: 'contact', protocol: '7://CONTACT', label: 'Direct Contact', shortLabel: 'CONTACT' },
];

export const KPI_METRICS: KpiMetric[] = [
  {
    id: 'tables',
    value: '~160',
    targetNumber: 160,
    prefix: '~',
    label: 'TABLES WAREHOUSED',
    sublabel: 'Microsoft Fabric Warehouse',
  },
  {
    id: 'pipelines',
    value: '10',
    targetNumber: 10,
    label: 'PRODUCTION PIPELINES',
    sublabel: 'End-to-End ETL/ELT',
  },
  {
    id: 'deliverables',
    value: '40+',
    targetNumber: 40,
    suffix: '+',
    label: 'CLIENT DELIVERABLES',
    sublabel: 'US Healthcare, Construction & Finance',
  },
  {
    id: 'reporting',
    value: '~40%',
    targetNumber: 40,
    prefix: '~',
    suffix: '%',
    label: 'FASTER REPORTING',
    sublabel: 'Turnaround cut per client feedback',
  },
];

export const HERO_NODES: HeroNode[] = [
  {
    id: 'sources',
    code: 'N1',
    label: 'SOURCES',
    detail: 'Heterogeneous OLTP databases, document stores, and REST API feeds.',
    stack: 'SQL Server • Azure SQL • Snowflake • MongoDB • REST APIs',
    xPct: 0.14,
    yPct: 0.34,
  },
  {
    id: 'ingestion',
    code: 'N2',
    label: 'INGESTION',
    detail: 'Parameterized triggers, incremental watermarks, and automated staging.',
    stack: 'Fabric Pipelines • ADF • Snowpipe • ADLS Gen2',
    xPct: 0.4,
    yPct: 0.56,
  },
  {
    id: 'medallion',
    code: 'N3',
    label: 'DELTA / MEDALLION',
    detail: 'Bronze/Silver/Gold curation with idempotent MERGE and SCD Type 2 history.',
    stack: 'Delta Lake • MERGE/Upserts • SCD Type 2 • Validation Logs',
    xPct: 0.66,
    yPct: 0.32,
  },
  {
    id: 'serving',
    code: 'N4',
    label: 'SERVING',
    detail: '~160-table warehouse backing RLS-secured Power BI semantic models.',
    stack: 'Fabric Warehouse • Power BI (DAX/RLS) • Power Automate',
    xPct: 0.86,
    yPct: 0.6,
  },
];

export const PILLARS: PillarItem[] = [
  {
    id: 'fabr',
    code: '1://FABR',
    title: 'Fabric-First Warehousing',
    summary:
      'Secondary Microsoft Fabric warehouse (~160 tables) offloading analytical reporting with structured logging and validation.',
    tag: 'LAKEHOUSE • WAREHOUSE',
  },
  {
    id: 'medl',
    code: '2://MEDL',
    title: 'Medallion & Delta Lake',
    summary:
      'Structured Bronze, Silver, and Gold layers designed for clean governance, traceability, and auditable schema evolution.',
    tag: 'BRONZE → SILVER → GOLD',
  },
  {
    id: 'incr',
    code: '3://INCR',
    title: 'Incremental & SCD Type 2',
    summary:
      'Watermark loading, idempotent MERGE/upserts, and historical tracking across messy, changing source systems.',
    tag: 'IDEMPOTENT LOADS',
  },
  {
    id: 'auto',
    code: '4://AUTO',
    title: 'ADF & Snowflake Automation',
    summary:
      'Parameterized ADF triggers, ADLS Gen2 staging, Snowpipe continuous ingestion, Snowflake Stages, and Streams & Tasks.',
    tag: 'EVENT-DRIVEN ELT',
  },
  {
    id: 'cicd',
    code: '5://CICD',
    title: 'DevOps & Solo Ownership',
    summary:
      'Git, GitHub, and Azure DevOps CI/CD PR workflows powering sole technical ownership of 2 active US client accounts.',
    tag: 'GIT • AZURE DEVOPS',
  },
];

export const US_DOMAINS = [
  'Healthcare Analytics',
  'Construction Project Ops',
  'Financial Analytics',
];

export const CORE_TECHNOLOGIES = [
  'Microsoft Fabric',
  'Snowflake',
  'Azure Data Factory',
  'ADLS Gen2',
  'SQL',
  'Python',
  'MongoDB',
  'Power BI',
];

export const ARCHITECTURE_STAGES: ArchitectureStage[] = [
  {
    id: 'sources',
    step: '01',
    title: 'SOURCES',
    shortDesc: 'Relational, NoSQL & API feeds',
    tools: ['SQL Server / Azure SQL', 'Snowflake', 'MongoDB', 'REST APIs'],
    details: [
      'Mixed schemas from operational SQL databases, document collections, and paginated REST endpoints.',
      'Source contracts tracked with row counts, watermark columns, and nullability checks before downstream moves.',
    ],
    linkedSkills: ['SQL (SQL Server, Azure SQL, Snowflake SQL)', 'MongoDB', 'REST APIs', 'Snowflake'],
  },
  {
    id: 'ingestion',
    step: '02',
    title: 'INGESTION',
    shortDesc: 'Parameterized & event-driven extract',
    tools: ['Microsoft Fabric Data Pipelines', 'Azure Data Factory (ADF)', 'Snowpipe', 'Parameterized Triggers'],
    details: [
      'Metadata-driven pipelines dynamically iterate tables, endpoints, and date windows without duplicated orchestration.',
      'Raw extracts land in ADLS Gen2 / Snowflake Stages to preserve full replayability before transformations run.',
    ],
    linkedSkills: ['Microsoft Fabric', 'Azure Data Factory (ADF)', 'ADLS Gen2', 'Snowflake', 'Parameterized Pipelines'],
  },
  {
    id: 'transformation',
    step: '03',
    title: 'TRANSFORMATION',
    shortDesc: 'Medallion Delta & historical logic',
    tools: ['Delta Lake', 'Medallion (Bronze/Silver/Gold)', 'Incremental Watermark Loads', 'MERGE/Upserts', 'SCD Type 2'],
    details: [
      'Bronze holds raw immutable payloads; Silver applies deduplication, casting, and validation checks; Gold models business entities.',
      'Idempotent MERGE/upsert and SCD Type 2 patterns keep retries safe and historical reporting accurate.',
    ],
    linkedSkills: [
      'Medallion Architecture',
      'Delta Lake',
      'Incremental & Watermark Loads',
      'MERGE/Upserts',
      'SCD Type 2',
      'Python (Pandas)',
    ],
  },
  {
    id: 'serving',
    step: '04',
    title: 'SERVING & BI',
    shortDesc: 'Governed warehouse & automated BI',
    tools: ['Microsoft Fabric Warehouse (~160 Tables)', 'Semantic Models', 'Power BI (DAX & RLS)', 'Power Automate'],
    details: [
      'Secondary Fabric Warehouse (~160 tables) decouples analytical queries from operational databases.',
      'Power BI semantic models with DAX and Row-Level Security pair with Power Automate alerts for stakeholder workflows.',
    ],
    linkedSkills: ['Microsoft Fabric', 'Data Modeling', 'Power BI', 'Power Automate', 'Logging & Validation'],
  },
];

export const CODE_TABS: CodeTab[] = [
  {
    id: 'upsert_gold',
    filename: 'upsert_gold.sql',
    language: 'SQL',
    stageId: 'transformation',
    description: 'Idempotent SCD Type 2 merge pattern keeping Gold dimensions historically accurate across reruns.',
    code: `-- Pattern Illustration: Idempotent SCD Type 2 Merge (Gold Layer)
-- Safely closes changed records and inserts new active versions.

UPDATE tgt
SET
    tgt.effective_end_utc = src.ingested_utc,
    tgt.is_current        = 0,
    tgt.updated_batch_id  = src.batch_id
FROM gold.dim_project AS tgt
INNER JOIN silver.stg_project AS src
    ON tgt.project_bk = src.project_bk
   AND tgt.is_current = 1
WHERE tgt.row_hash <> src.row_hash;

INSERT INTO gold.dim_project (
    project_bk, project_name, status_code, region_code,
    row_hash, effective_start_utc, effective_end_utc,
    is_current, updated_batch_id
)
SELECT
    src.project_bk, src.project_name, src.status_code, src.region_code,
    src.row_hash, src.ingested_utc, CAST('9999-12-31' AS DATETIME2),
    1, src.batch_id
FROM silver.stg_project AS src
LEFT JOIN gold.dim_project AS tgt
    ON src.project_bk = tgt.project_bk
   AND tgt.is_current = 1
WHERE tgt.project_bk IS NULL
   OR tgt.row_hash <> src.row_hash;`,
    sampleLogLines: [
      '[INFO]  Stage 03: Comparing silver.stg_project against gold.dim_project (active rows)',
      '[CHECK] Hash mismatch detected -> closing prior versions with is_current = 0',
      '[OK]    Idempotent MERGE/SCD2 pattern completed without duplicate business keys',
    ],
  },
  {
    id: 'watermark_check',
    filename: 'watermark_check.py',
    language: 'PYTHON',
    stageId: 'ingestion',
    description: 'Python watermark window builder and schema check before dispatching incremental REST/SQL loads.',
    code: `# Pattern Illustration: Watermark Window & Schema Contract Check
from datetime import datetime, timezone
import pandas as pd

REQUIRED_COLUMNS = {"record_id", "updated_at", "payload_hash"}

def compute_window(last_watermark: str, max_lag_seconds: int = 120) -> dict:
    """Computes a safe, closed incremental window avoiding late-arriving edges."""
    start_ts = datetime.fromisoformat(last_watermark.replace("Z", "+00:00"))
    end_ts = datetime.now(timezone.utc)
    if (end_ts - start_ts).total_seconds() <= max_lag_seconds:
        return {"skip": True, "reason": "within_safety_lag"}
    return {
        "skip": False,
        "window_start": start_ts.isoformat(),
        "window_end": end_ts.isoformat(),
    }

def validate_batch(df: pd.DataFrame) -> dict:
    missing = REQUIRED_COLUMNS - set(df.columns)
    if missing:
        raise ValueError(f"Schema contract violation; missing: {sorted(missing)}")
    null_keys = int(df["record_id"].isna().sum())
    dup_keys = int(df.duplicated(subset=["record_id", "updated_at"]).sum())
    return {"rows": len(df), "null_keys": null_keys, "dup_keys": dup_keys}`,
    sampleLogLines: [
      '[INFO]  Stage 02: Reading control watermark UTC boundary (lag buffer: 120s)',
      '[CHECK] Validating REQUIRED_COLUMNS contract + duplicate key counts in Pandas',
      '[OK]    Batch window approved for Bronze landing zone write',
    ],
  },
  {
    id: 'snowpipe_stream',
    filename: 'snowpipe_stream.sql',
    language: 'SNOWFLAKE SQL',
    stageId: 'ingestion',
    description: 'Snowflake Stage, Snowpipe, Stream, and scheduled Task pattern for continuous incremental ingestion.',
    code: `-- Pattern Illustration: Snowflake Continuous ELT (Stage -> Pipe -> Stream -> Task)
CREATE OR REPLACE PIPE raw.api_events_pipe
  AUTO_INGEST = TRUE
AS
  COPY INTO raw.api_events
  FROM @raw.adls_ext_stage/events/
  FILE_FORMAT = (TYPE = 'JSON')
  MATCH_BY_COLUMN_NAME = CASE_INSENSITIVE;

CREATE OR REPLACE STREAM raw.api_events_stream
  ON TABLE raw.api_events
  APPEND_ONLY = TRUE;

CREATE OR REPLACE TASK curated.merge_api_events_task
  WAREHOUSE = ETL_WH
  SCHEDULE  = '15 MINUTE'
  WHEN SYSTEM$STREAM_HAS_DATA('raw.api_events_stream')
AS
  MERGE INTO curated.fact_api_events AS tgt
  USING raw.api_events_stream AS src
    ON tgt.event_id = src.event_id
  WHEN NOT MATCHED THEN
    INSERT (event_id, event_ts, domain_code, payload)
    VALUES (src.event_id, src.event_ts, src.domain_code, src.payload);`,
    sampleLogLines: [
      '[INFO]  Stage 02: Snowpipe auto-ingest listening on @raw.adls_ext_stage/events/',
      '[CHECK] SYSTEM$STREAM_HAS_DATA("raw.api_events_stream") == TRUE',
      '[OK]    Task scheduled merge executed cleanly; stream offset advanced',
    ],
  },
  {
    id: 'fabric_dq_check',
    filename: 'fabric_dq_check.sql',
    language: 'T-SQL',
    stageId: 'serving',
    description: 'Post-load audit log check verifying row counts, freshness, and reconciliation across warehouse tables.',
    code: `-- Pattern Illustration: Post-Load Validation Log (Fabric Warehouse)
WITH latest_run AS (
    SELECT
        table_name,
        source_row_count,
        target_row_count,
        (target_row_count - source_row_count) AS row_delta,
        max_event_ts,
        run_status,
        ROW_NUMBER() OVER (
            PARTITION BY table_name
            ORDER BY logged_at_utc DESC
        ) AS rn
    FROM audit.pipeline_table_log
)
SELECT
    table_name,
    source_row_count,
    target_row_count,
    row_delta,
    max_event_ts,
    CASE
        WHEN run_status <> 'SUCCESS' THEN 'FAIL_STATUS'
        WHEN ABS(row_delta) > 0      THEN 'FAIL_COUNT_MISMATCH'
        ELSE 'PASS'
    END AS dq_verdict
FROM latest_run
WHERE rn = 1
ORDER BY dq_verdict ASC, table_name ASC;`,
    sampleLogLines: [
      '[INFO]  Stage 04: Running post-load audit reconciliation across Fabric Warehouse',
      '[CHECK] Inspecting latest_run delta and freshness timestamps per table_name',
      '[OK]    All checked tables returned dq_verdict = PASS (ready for Power BI refresh)',
    ],
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'healthcare-analytics',
    index: '01',
    title: 'Healthcare Analytics Platform',
    badge: 'Production Architecture • Anonymized US Client',
    category: 'FABRIC & WAREHOUSING',
    summary:
      'Secondary Microsoft Fabric warehousing (~160-table ecosystem scope across client workloads) offloading operational healthcare reporting with logged validation.',
    loopVariant: 'healthcare',
    // mediaClip: './media/healthcare-loop.mp4',
    context:
      'US healthcare analytics account needing reliable, auditable reporting without burdening operational source databases during business hours.',
    architecturePattern: [
      'Operational SQL & API sources extracted on parameterized incremental schedules into Bronze Delta tables.',
      'Silver layer applies schema contract checks, deduplication, and explicit null/anomaly logging.',
      'Gold dimensional tables served through Microsoft Fabric Warehouse powering Power BI semantic models with Row-Level Security (RLS).',
    ],
    techStack: ['Microsoft Fabric', 'Delta Lake', 'SQL', 'ADF', 'ADLS Gen2', 'Power BI (DAX & RLS)'],
    challenges: [
      'Protecting sensitive operational systems while maintaining dependable refresh windows.',
      'Handling late-arriving updates cleanly through watermark logic and idempotent MERGE/upsert routines.',
      'Maintaining reproducible deployment discipline via Git / Azure DevOps PR reviews.',
    ],
    outcome:
      'Delivered end-to-end production pipelines and warehouse tables with audit logging and validation checks under sole technical ownership.',
    ctaLabel: 'READ ARCHITECTURE',
  },
  {
    id: 'construction-ops',
    index: '02',
    title: 'Construction Project Ops Warehouse',
    badge: 'Production Architecture • Anonymized US Client',
    category: 'ETL / SNOWFLAKE',
    summary:
      'Multi-source ETL/ELT pipelines unifying project, operational, and scheduling datasets with SCD Type 2 history and automated orchestration.',
    loopVariant: 'construction',
    // mediaClip: './media/construction-loop.mp4',
    context:
      'US construction operations workflows combining changing project statuses, multi-table relational feeds, and cloud storage drops.',
    architecturePattern: [
      'Parameterized Azure Data Factory pipelines and Snowflake Stages / Snowpipe capture incremental changes from upstream systems.',
      'Medallion transformation layers standardize entities and apply SCD Type 2 tracking so historical snapshots stay intact.',
      'Snowflake Streams & Tasks and validation tables coordinate safe downstream updates prior to reporting consumption.',
    ],
    techStack: ['Snowflake', 'Snowpipe', 'Streams & Tasks', 'ADF', 'SQL', 'SCD Type 2', 'Python'],
    challenges: [
      'Reconciling evolving project status dimensions without overwriting historical baselines.',
      'Designing metadata-driven parameterization so new tables onboard without duplicating pipeline code.',
      'Enforcing clear failure visibility through structured logging tables.',
    ],
    outcome:
      'Reliable historical project tracking and repeatable ingestion workflows delivered across active US client deliverables.',
    ctaLabel: 'READ ARCHITECTURE',
  },
  {
    id: 'financial-bi-automation',
    index: '03',
    title: 'Financial Analytics & BI Automation',
    badge: 'Production Architecture • Anonymized US Client',
    category: 'BI & AUTOMATION',
    summary:
      'Governed semantic models, DAX/Power Query transformations, and Power Automate reporting flows cutting turnaround by ~40% per client feedback.',
    loopVariant: 'finance',
    // mediaClip: './media/finance-loop.mp4',
    context:
      'Recurring financial reporting workflows previously slowed by manual preparation, repetitive extracts, and fragmented access control.',
    architecturePattern: [
      'Curated warehouse views feed Power BI semantic models using both Import and DirectQuery patterns where appropriate.',
      'Power Query transformations and standardized DAX measures replace ad-hoc spreadsheet steps.',
      'Row-Level Security (RLS) restricts sensitive financial views while Power Automate streamlines distribution triggers.',
    ],
    techStack: ['Power BI', 'DAX', 'Power Query', 'RLS', 'Power Automate', 'Fabric Warehouse', 'SQL'],
    challenges: [
      'Balancing semantic model freshness and query performance across Import and DirectQuery modes.',
      'Ensuring strict stakeholder access isolation via clean RLS design.',
      'Eliminating manual handoffs so finance stakeholders receive repeatable updates.',
    ],
    outcome:
      'Reduced average reporting turnaround by ~40% per client feedback while improving repeatability and governance.',
    ctaLabel: 'READ ARCHITECTURE',
  },
  {
    id: 'github-automation-repos',
    index: '04',
    title: 'Personal Automation & Bot Projects',
    badge: 'Open Repo • github.com/dixitkshitiz25oncloud',
    category: 'GITHUB',
    summary:
      'Public repositories and automation experiments maintained directly on GitHub. Edit GITHUB_REPOS in src/data/profile.ts to add specific repo links.',
    loopVariant: 'github',
    repoUrl: 'https://github.com/dixitkshitiz25oncloud',
    techStack: ['Python', 'SQL', 'Automation', 'Git / GitHub'],
    ctaLabel: 'OPEN GITHUB PROFILE',
  },
];

// Editable GitHub repository list — add real repository URLs and descriptions here.
// Intentionally kept truthful with zero fabricated repo URLs, stars, or commit counts.
export const GITHUB_REPOS: GithubRepoItem[] = [
  {
    id: 'profile-root',
    name: 'dixitkshitiz25oncloud (GitHub Profile)',
    description:
      'Browse public automation, bot, and data engineering repositories directly on GitHub. Add individual repo cards here inside src/data/profile.ts.',
    url: 'https://github.com/dixitkshitiz25oncloud',
    topics: ['Python', 'SQL', 'Automation'],
  },
];

export const DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Ingest & Parameterize',
    desc: 'Metadata-driven Fabric / ADF / Snowpipe extracts with ADLS Gen2 staging and watermark boundaries.',
  },
  {
    step: '02',
    title: 'Transform & Validate',
    desc: 'Bronze → Silver → Gold Delta layers, idempotent MERGE/upserts, SCD Type 2, and audit logging.',
  },
  {
    step: '03',
    title: 'Serve & Automate',
    desc: 'Governed Fabric Warehouse tables, Power BI semantic models (DAX/RLS), and Power Automate flows.',
  },
];

export const EXPERIENCE_HISTORY: ExperienceCompany[] = [
  {
    id: 'venture7',
    // Confirm exact legal entity name vs. payslip before publishing if required
    company: 'Venture7 Technology',
    location: 'India (US Client Delivery)',
    overallPeriod: 'Aug 2025 – Present',
    badge: '2 Promotions in ~14 Months',
    roles: [
      { title: 'Associate Data Engineer', period: 'Oct 2026 – Present', isCurrent: true },
      { title: 'Associate Software Engineer', period: 'Nov 2025 – Sep 2026' },
      { title: 'Software Trainee', period: 'Aug 2025 – Oct 2025' },
    ],
    bullets: [
      {
        id: 'v7-1',
        text: 'Delivered 40+ end-to-end US client deliverables across healthcare, construction, and finance domains, holding sole technical ownership of 2 active US accounts.',
        skills: ['Microsoft Fabric', 'SQL (SQL Server, Azure SQL, Snowflake SQL)', 'Power BI'],
      },
      {
        id: 'v7-2',
        text: 'Engineered 10 production ETL/ELT pipelines (primarily Microsoft Fabric, plus Azure Data Factory, ADLS Gen2, and Snowflake) integrating SQL, Snowflake, MongoDB, and REST APIs.',
        skills: ['Microsoft Fabric', 'Azure Data Factory (ADF)', 'ADLS Gen2', 'Snowflake', 'MongoDB', 'REST APIs', 'ETL/ELT'],
      },
      {
        id: 'v7-3',
        text: 'Implemented Medallion architecture on Delta Lake with incremental/watermark loads, idempotent MERGE/upserts, SCD Type 2, parameterized ADF triggers, and Snowflake Stages/Snowpipe/Streams & Tasks.',
        skills: [
          'Medallion Architecture',
          'Delta Lake',
          'Incremental & Watermark Loads',
          'MERGE/Upserts',
          'SCD Type 2',
          'Parameterized Pipelines',
          'Snowflake',
        ],
      },
      {
        id: 'v7-4',
        text: 'Built and maintained a secondary ~160-table Microsoft Fabric Warehouse with validation checks, structured logging, and monitoring to offload operational reporting safely.',
        skills: ['Microsoft Fabric', 'Data Modeling', 'Logging & Validation'],
      },
      {
        id: 'v7-5',
        text: 'Developed Power BI semantic models (DAX, Power Query, Import/DirectQuery, RLS) and Power Automate workflows, cutting average reporting turnaround by ~40% per client feedback.',
        skills: ['Power BI', 'Power Automate', 'Data Modeling'],
      },
      {
        id: 'v7-6',
        text: 'Shipped changes via disciplined Git, GitHub, and Azure DevOps CI/CD pull-request workflows.',
        skills: ['Git & GitHub', 'Azure DevOps CI/CD'],
      },
    ],
  },
  {
    id: 'sodexo',
    company: 'Sodexo India Services Pvt. Ltd.',
    location: 'at O.P. Jindal University, India',
    overallPeriod: 'Apr 2025 – Aug 2025',
    roles: [{ title: 'Executive – HSE (Data & Reporting)', period: 'Apr 2025 – Aug 2025' }],
    bullets: [
      {
        id: 'sdx-1',
        text: 'Operated with a ~70% data analysis & reporting scope across operational HSE functions.',
        skills: ['Logging & Validation'],
      },
      {
        id: 'sdx-2',
        text: 'Cleaned and validated environmental, biological, medical, and safety datasets using SQL, Python, and Excel, surfacing operational anomalies early.',
        skills: ['SQL (SQL Server, Azure SQL, Snowflake SQL)', 'Python (Pandas)'],
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech in Biotechnology',
    year: '2024',
    institution: 'Sardar Vallabhbhai Patel University of Agriculture & Technology (SVPUAT), Meerut',
    metric: 'CGPA: 7.34',
  },
];

// Conditional certifications array: renders automatically in 4://EXPERIENCE only when non-empty.
// Add verified certifications here in one line after passing.
export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ms-fabric-data-engineer-associate',
    title: 'Microsoft Certified: Fabric Data Engineer Associate',
    issuer: 'Microsoft',
    date: '29 Dec 2026',
    expires: '30 Dec 2027',
    credentialId: '8C9C45174B19ED2A',
    certificationNumber: '874D45-E5X580',
    credentialUrl:
      'https://learn.microsoft.com/en-gb/users/kshitijdixit-4454/credentials/certification/fabric-data-engineer-associate',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'primary-platforms',
    code: 'S://PLAT',
    title: 'Primary Platforms',
    tier: 'PRIMARY',
    subtitle: 'Daily production systems across active US client accounts.',
    skills: [
      { name: 'Microsoft Fabric', tier: 'PRIMARY', usedInStages: ['ingestion', 'transformation', 'serving'] },
      { name: 'Snowflake', tier: 'PRIMARY', usedInStages: ['sources', 'ingestion', 'transformation'] },
      { name: 'Azure Data Factory (ADF)', tier: 'PRIMARY', usedInStages: ['ingestion'] },
      { name: 'ADLS Gen2', tier: 'PRIMARY', usedInStages: ['ingestion'] },
    ],
  },
  {
    id: 'data-engineering',
    code: 'S://ENGG',
    title: 'Data Engineering & Architecture',
    tier: 'ENGINEERING',
    subtitle: 'Core reliability, modeling, and incremental transformation patterns.',
    skills: [
      { name: 'Medallion Architecture', tier: 'ENGINEERING', usedInStages: ['transformation'] },
      { name: 'Delta Lake', tier: 'ENGINEERING', usedInStages: ['transformation'] },
      { name: 'Incremental & Watermark Loads', tier: 'ENGINEERING', usedInStages: ['ingestion', 'transformation'] },
      { name: 'MERGE/Upserts', tier: 'ENGINEERING', usedInStages: ['transformation'] },
      { name: 'SCD Type 2', tier: 'ENGINEERING', usedInStages: ['transformation'] },
      { name: 'Data Modeling', tier: 'ENGINEERING', usedInStages: ['serving'] },
      { name: 'ETL/ELT', tier: 'ENGINEERING', usedInStages: ['ingestion', 'transformation'] },
      { name: 'Parameterized Pipelines', tier: 'ENGINEERING', usedInStages: ['ingestion'] },
    ],
  },
  {
    id: 'languages-dbs',
    code: 'S://CODE',
    title: 'Languages, Databases & APIs',
    tier: 'PRIMARY',
    subtitle: 'Querying, scripting, and source integration interfaces.',
    skills: [
      { name: 'SQL (SQL Server, Azure SQL, Snowflake SQL)', tier: 'PRIMARY', usedInStages: ['sources', 'transformation', 'serving'] },
      { name: 'Python (Pandas)', tier: 'ENGINEERING', usedInStages: ['ingestion', 'transformation'] },
      { name: 'MongoDB', tier: 'ENGINEERING', usedInStages: ['sources'] },
      { name: 'REST APIs', tier: 'ENGINEERING', usedInStages: ['sources', 'ingestion'] },
    ],
  },
  {
    id: 'bi-devops',
    code: 'S://OPS',
    title: 'BI, DevOps & Reliability',
    tier: 'ENGINEERING',
    subtitle: 'Serving layer, automation, version control, and operational hygiene.',
    skills: [
      { name: 'Power BI', tier: 'PRIMARY', usedInStages: ['serving'] },
      { name: 'Power Automate', tier: 'ENGINEERING', usedInStages: ['serving'] },
      { name: 'Git & GitHub', tier: 'ENGINEERING', usedInStages: ['transformation'] },
      { name: 'Azure DevOps CI/CD', tier: 'ENGINEERING', usedInStages: ['ingestion', 'transformation', 'serving'] },
      { name: 'Logging & Validation', tier: 'ENGINEERING', usedInStages: ['ingestion', 'transformation', 'serving'] },
    ],
  },
  {
    id: 'exposure',
    code: 'S://EXP',
    title: 'Working Exposure (Honest Tier)',
    tier: 'EXPOSURE',
    subtitle: 'Hands-on familiarity listed transparently — not claimed as primary production ownership.',
    skills: [
      { name: 'Azure Databricks', tier: 'EXPOSURE', usedInStages: ['transformation'] },
      { name: 'PySpark', tier: 'EXPOSURE', usedInStages: ['transformation'] },
      { name: 'Databricks Workflows', tier: 'EXPOSURE', usedInStages: ['ingestion', 'transformation'] },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    code: 'Q01',
    question: 'Why position primarily around Microsoft Fabric over Databricks/PySpark?',
    answer:
      'My daily production delivery centers on Microsoft Fabric (Lakehouse, Warehouse, and Data Pipelines), SQL, Snowflake, and Azure Data Factory — including a ~160-table secondary Fabric warehouse. Azure Databricks, PySpark, and Databricks Workflows are clearly listed under Working Exposure rather than overstated as primary production ownership.',
  },
  {
    id: 'faq-2',
    code: 'Q02',
    question: 'How do you keep incremental pipelines idempotent and recover from failures?',
    answer:
      'Every pipeline uses watermark boundary tables, Delta Lake MERGE/upserts (with SCD Type 2 where history matters), and post-load reconciliation logs comparing source and target counts. Safe reruns never duplicate keys, and changes are versioned through Git and Azure DevOps pull requests.',
  },
  {
    id: 'faq-3',
    code: 'Q03',
    question: 'What kinds of US client accounts do you own end-to-end?',
    answer:
      'I hold sole technical ownership of 2 active US client accounts and have delivered 40+ end-to-end deliverables spanning healthcare analytics, construction project operations, and financial analytics. Client names and proprietary data remain strictly anonymized.',
  },
  {
    id: 'faq-4',
    code: 'Q04',
    question: 'How did you reduce average reporting turnaround by ~40%?',
    answer:
      'By replacing repetitive manual preparation with governed Power BI semantic models, reusable Power Query transforms, DAX measures, Row-Level Security (RLS), and Power Automate workflows — noted transparently as ~40% faster reporting per client feedback.',
  },
  {
    id: 'faq-5',
    code: 'Q05',
    question: 'What is your work mode, location, and availability?',
    answer:
      'I am based in Faridabad, Haryana, India, and open to global remote roles as well as relocation. Notice period is ~2 months (negotiable where applicable).',
  },
  {
    id: 'faq-6',
    code: 'Q06',
    question: 'How can I inspect your code or download a formatted resume?',
    answer:
      'Visit github.com/dixitkshitiz25oncloud for public repositories, or click "RESUME" in the header / command palette (Cmd/Ctrl + K) to open the Dual-Format Resume Modal featuring both Slate-Blue and IIM Classic Serif editions in PDF and DOCX.',
  },
];

export const RESUME_EDITIONS: ResumeEdition[] = [
  {
    id: 'slate',
    code: 'ED://01',
    title: 'Slate-Blue Edition',
    subtitle: 'Modern Technical Layout',
    description:
      'Clean contemporary layout optimized for engineering hiring managers and technical screening.',
    pdfPath: './resume/Kshitiz_Dixit_Resume_Data_Engineering_Slate.pdf',
    docxPath: './resume/Kshitiz_Dixit_Resume_Data_Engineering_Slate.docx',
    pdfFilename: 'Kshitiz_Dixit_Resume_Data_Engineering_Slate.pdf',
    docxFilename: 'Kshitiz_Dixit_Resume_Data_Engineering_Slate.docx',
  },
  {
    id: 'iim',
    code: 'ED://02',
    title: 'IIM Classic Serif Edition',
    subtitle: 'Executive & ATS-Focused Layout',
    description:
      'High-density classic serif format tailored for enterprise recruiters, ATS parsers, and consulting panels.',
    pdfPath: './resume/Kshitiz_Dixit_Resume_Data_Engineering_IIM_Classic.pdf',
    docxPath: './resume/Kshitiz_Dixit_Resume_Data_Engineering_IIM_Classic.docx',
    pdfFilename: 'Kshitiz_Dixit_Resume_Data_Engineering_IIM_Classic.pdf',
    docxFilename: 'Kshitiz_Dixit_Resume_Data_Engineering_IIM_Classic.docx',
  },
];
