import architectureImageUrl from '../assets/images/architecture_topology_1798565778468.jpg';

export type AccentTone = 'cyan' | 'emerald' | 'rose' | 'amber';

export type ScreenCategory =
  | 'Command'
  | 'Steward AI'
  | 'Protocols'
  | 'Audit'
  | 'Onboarding';

export type SlideId =
  | 'overview'
  | 'architecture'
  | 'command'
  | 'steward-ai'
  | 'protocols'
  | 'zeroization'
  | 'ledger-audit'
  | 'onboarding'
  | 'index';

export interface SlideMeta {
  id: SlideId;
  index: number;
  code: string;
  title: string;
}

export interface ProtocolStep {
  label: string;
  status: string;
  tone: AccentTone;
}

export interface ProtocolSpec {
  id: string;
  badge: string;
  tabLabel: string;
  title: string;
  desc: string;
  metrics: string[];
  steps: ProtocolStep[];
  screenId: string;
  icon: 'alert' | 'usb' | 'swap';
}

export interface OnboardingStage {
  step: string;
  title: string;
  desc: string;
  screenId: string;
  checks: string[];
}

export interface ScreenKpi {
  label: string;
  value: string;
  tone: AccentTone;
}

export interface LedgerBlock {
  height: string;
  hash: string;
  type: string;
  latency: string;
  merkleRoot: string;
  enclave: string;
  pqcSig: string;
  zkProof: string;
}

export interface EnclaveNode {
  id: string;
  region: string;
  coords: string;
  status: 'VERIFIED' | 'QUARANTINED' | 'STANDBY';
  latency: string;
  hsm: string;
}

export interface OperationalScreenSpec {
  id: string;
  code: string;
  cat: ScreenCategory;
  title: string;
  subtitle: string;
  badge: string;
  accent: AccentTone;
  kpis: ScreenKpi[];
  logs: string[];
  actionLabel: string;
  actionResult: string;
  mode:
    | 'escrow'
    | 'mesh'
    | 'neural'
    | 'provenance'
    | 'escalation'
    | 'airgap'
    | 'failover'
    | 'zeroize'
    | 'ledger'
    | 'onboarding';
  checklist?: string[];
  shards?: string[];
}

export const ARCHITECTURE_IMAGE_URL = architectureImageUrl;

export const SLIDES: SlideMeta[] = [
  { id: 'overview', index: 0, code: '01', title: 'Overview' },
  { id: 'architecture', index: 1, code: '02', title: 'Architecture' },
  { id: 'command', index: 2, code: '03', title: 'Command' },
  { id: 'steward-ai', index: 3, code: '04', title: 'Steward AI' },
  { id: 'protocols', index: 4, code: '05', title: 'Protocols' },
  { id: 'zeroization', index: 5, code: '06', title: 'Zeroization' },
  { id: 'ledger-audit', index: 6, code: '07', title: 'Ledger Audit' },
  { id: 'onboarding', index: 7, code: '08', title: 'Onboarding' },
  { id: 'index', index: 8, code: '09', title: 'Index' },
];

export const ECOSYSTEM_LAYERS = [
  {
    code: '01',
    title: '01. Command & Telemetry',
    desc: 'Infrastructure & Unified Ecosystem Control',
    tone: 'cyan' as AccentTone,
    icon: 'hub' as const,
  },
  {
    code: '02',
    title: '02. Steward AI & Provenance',
    desc: 'Neural Observation & Weight Integrity',
    tone: 'emerald' as AccentTone,
    icon: 'brain' as const,
  },
  {
    code: '03',
    title: '03. Defense & Failover',
    desc: 'Escalation, Air-Gap, Hot-Swap & Zeroization',
    tone: 'rose' as AccentTone,
    icon: 'shieldAlert' as const,
  },
  {
    code: '04',
    title: '04. Audit & Onboarding',
    desc: 'Global Ledger & 5-Step Institution Portal',
    tone: 'cyan' as AccentTone,
    icon: 'badgeCheck' as const,
  },
];

export const PROTOCOLS: ProtocolSpec[] = [
  {
    id: 'escalation',
    tabLabel: '8.5 Escalation',
    badge: 'PROTOCOL 8.5 · BREAK GLASS',
    title: 'AI Anomaly Escalation Path',
    desc: 'Simulated Level 5 Integrity Breach where Steward AI detects an unresolvable HSM state transition, isolating the enclave and escalating cryptographic sign-off.',
    metrics: ['Level 5 Containment', 'HSM State Lock', 'Zero Lateral Spread'],
    steps: [
      { label: '01. HSM Anomaly Detected', status: 'CRITICAL', tone: 'rose' },
      {
        label: '02. Root Enclave 0x7E2...4A Isolated',
        status: 'AIR-GAPPED',
        tone: 'amber',
      },
      {
        label: '03. First Truth Ledger State',
        status: 'IMMUTABLE',
        tone: 'emerald',
      },
    ],
    screenId: 'anomaly-escalation',
    icon: 'alert',
  },
  {
    id: 'airgap',
    tabLabel: '8.2 Air-Gap',
    badge: 'PROTOCOL 8.2 · M-OF-N MULTISIG',
    title: 'Air-Gap Update Ceremony Protocol',
    desc: 'The most secure operational ceremony in Verum Prime: patching the First Truth via physical hardware key shards without ever touching a traditional network.',
    metrics: ['M-of-N Physical Quorum', 'Zero Network Exposure', 'Deterministic Hash'],
    steps: [
      {
        label: '01. Hardware Shard Quorum (3/5)',
        status: 'VERIFIED',
        tone: 'emerald',
      },
      {
        label: '02. Offline PQC Patch Digest',
        status: 'SIGNED',
        tone: 'cyan',
      },
      {
        label: '03. First Truth Commit',
        status: 'SEALED',
        tone: 'emerald',
      },
    ],
    screenId: 'airgap-ceremony',
    icon: 'usb',
  },
  {
    id: 'failover',
    tabLabel: '8.3 Failover',
    badge: 'PROTOCOL 8.3 · HOT-SWAP',
    title: 'Autonomous Hardware Failover Protocol',
    desc: 'Steward AI orchestrates a zero-downtime hot-swap from failing primary NODE_01 to a verified standby enclave while preserving absolute ledger continuity.',
    metrics: ['< 12ms Cutover', 'Zero Dropped Tx', 'Auto-Attested'],
    steps: [
      {
        label: '01. NODE_01 Thermal/HSM Fault',
        status: 'DETECTED',
        tone: 'rose',
      },
      {
        label: '02. Standby Enclave Attestation',
        status: 'VALID',
        tone: 'cyan',
      },
      { label: '03. Hot-Swap Cutover', status: '11.4ms', tone: 'emerald' },
    ],
    screenId: 'hardware-failover',
    icon: 'swap',
  },
];

export const ONBOARDING_STAGES: OnboardingStage[] = [
  {
    step: '01',
    title: 'Identity Verification',
    desc: 'Corporate legal entity attestation, sovereign registry verification, and executive cryptographic identity binding.',
    screenId: 'onboard-1',
    checks: [
      'Sovereign corporate registry certificate matched',
      'Executive signing officers hardware-verified',
      'Legal Entity Identifier (LEI) bound to root key',
    ],
  },
  {
    step: '02',
    title: 'Compliance & KYC',
    desc: 'Automated AML/KYC screening, jurisdictional rule mapping, and zero-knowledge regulatory compliance proofs.',
    screenId: 'onboard-2',
    checks: [
      'Global sanctions & PEP screening cleared',
      'Cross-border jurisdictional policy encoded',
      'Zero-knowledge audit attestation generated',
    ],
  },
  {
    step: '03',
    title: 'Technical Node Integration',
    desc: 'Dedicated HSM enclave provisioning, GPS coordinate binding, and post-quantum mesh peering.',
    screenId: 'onboard-3',
    checks: [
      'Dedicated HSM enclave attestation verified',
      'Tamper-locked GPS coordinate anchor confirmed',
      'ML-KEM-1024 mesh tunnel established',
    ],
  },
  {
    step: '04',
    title: 'Cryptographic Ceremony',
    desc: 'Distributed key generation (DKG) and hardware-backed PQC root key ceremony.',
    screenId: 'onboard-4',
    checks: [
      'Distributed Key Generation (DKG) round completed',
      'Custodian physical shard split recorded',
      'Genesis attestation anchored offline',
    ],
  },
  {
    step: '05',
    title: 'Final Review & Approval',
    desc: 'Consolidated cryptographic checkpoint authorizing the institution into the live Verum Prime First Truth.',
    screenId: 'onboard-5',
    checks: [
      'Multi-party governance quorum sign-off complete',
      'Immutable genesis admission record staged',
      'Live First Truth settlement authorization ready',
    ],
  },
];

export const RECENT_BLOCKS: LedgerBlock[] = [
  {
    height: '#948,201',
    hash: '0x7c4e…91b8',
    type: 'PQC_SIG_OK',
    latency: '0.4ms',
    merkleRoot: '0x9a3f18c7d42e…810f4c',
    enclave: 'ZRH-ENCLAVE-02',
    pqcSig: 'ML-DSA-87 · Verified',
    zkProof: 'Halo2-ZK · Valid (0 disclosures)',
  },
  {
    height: '#948,200',
    hash: '0x41a9…f0d2',
    type: 'HSM_ATTEST',
    latency: '0.3ms',
    merkleRoot: '0x3b81d0f94e1a…c7e904',
    enclave: 'SGP-ENCLAVE-04',
    pqcSig: 'ML-DSA-87 · Verified',
    zkProof: 'Hardware Quote · Match 100%',
  },
  {
    height: '#948,199',
    hash: '0x88f1…c9e2',
    type: 'SETTLEMENT',
    latency: '0.5ms',
    merkleRoot: '0x6e20b712ca90…55a3d1',
    enclave: 'NYC-ENCLAVE-01',
    pqcSig: 'ML-DSA-87 · Verified',
    zkProof: 'Solvency Proof · Confirmed',
  },
  {
    height: '#948,198',
    hash: '0x2d07…e44a',
    type: 'QUORUM_SYNC',
    latency: '0.4ms',
    merkleRoot: '0x1d9f05e3a8c4…901b27',
    enclave: 'FRA-ENCLAVE-03',
    pqcSig: 'ML-DSA-87 · Verified',
    zkProof: 'Epoch Root · Sealed',
  },
  {
    height: '#948,197',
    hash: '0x62b4…33c1',
    type: 'WEIGHT_AUDIT',
    latency: '0.6ms',
    merkleRoot: '0x8a04c612df7e…22f89c',
    enclave: 'TYO-ENCLAVE-01',
    pqcSig: 'ML-DSA-87 · Verified',
    zkProof: 'Steward Hash · Unchanged',
  },
];

export const MESH_NODES: EnclaveNode[] = [
  {
    id: 'NODE_ZRH_01',
    region: 'Zurich Vault',
    coords: '47.3769° N, 8.5417° E',
    status: 'VERIFIED',
    latency: '1.8 ms',
    hsm: 'FIPS 140-3 L4',
  },
  {
    id: 'NODE_SGP_04',
    region: 'Singapore Hub',
    coords: '1.3521° N, 103.8198° E',
    status: 'VERIFIED',
    latency: '2.4 ms',
    hsm: 'FIPS 140-3 L4',
  },
  {
    id: 'NODE_NYC_02',
    region: 'New York Core',
    coords: '40.7128° N, 74.0060° W',
    status: 'VERIFIED',
    latency: '2.1 ms',
    hsm: 'FIPS 140-3 L4',
  },
  {
    id: 'HW_ID_SCAMMER_00',
    region: 'Unverified Edge',
    coords: 'GPS DRIFT DETECTED',
    status: 'QUARANTINED',
    latency: 'LOCKED',
    hsm: 'ATTESTATION FAIL',
  },
  {
    id: 'NODE_FRA_03',
    region: 'Frankfurt Mesh',
    coords: '50.1109° N, 8.6821° E',
    status: 'STANDBY',
    latency: '1.9 ms',
    hsm: 'FIPS 140-3 L4',
  },
  {
    id: 'NODE_TYO_01',
    region: 'Tokyo Vault',
    coords: '35.6762° N, 139.6503° E',
    status: 'VERIFIED',
    latency: '2.6 ms',
    hsm: 'FIPS 140-3 L4',
  },
];

export const ALL_SCREENS: OperationalScreenSpec[] = [
  {
    id: 'infra-command',
    code: '01',
    cat: 'Command',
    title: 'Infrastructure Command Center',
    subtitle: 'Live escrow state & GPS hardware node lockdown console',
    badge: 'SCREEN 01 · COMMAND CENTER',
    accent: 'cyan',
    mode: 'escrow',
    kpis: [
      { label: 'Escrow State', value: 'HELD / FROZEN', tone: 'emerald' },
      { label: 'Node Integrity', value: 'HMAC-SHA256', tone: 'cyan' },
      { label: 'Blocked Node', value: 'HW_ID_SCAMMER_00', tone: 'rose' },
      { label: 'GPS Lock', value: 'TAMPER SEALED', tone: 'emerald' },
    ],
    logs: [
      '[09:14:02.11] Node HW_ID_SCAMMER_00 submitted mismatched GPS attestation signature',
      '[09:14:02.14] Steward AI initiated global node ban across all 6 quorum regions',
      '[09:14:02.16] Pending escrow contract #ESC-88412 frozen pending hardware review',
      '[09:14:02.21] Clean mesh settlement traffic rerouted with zero packet loss',
    ],
    actionLabel: 'Re-Verify Global Escrow Lock',
    actionResult: 'Escrow #ESC-88412 confirmed frozen — HW_ID_SCAMMER_00 remains globally banned.',
  },
  {
    id: 'unified-command',
    code: '02',
    cat: 'Command',
    title: 'Unified Ecosystem Command',
    subtitle: 'Executive mission control across global enclaves and PQC mesh',
    badge: 'SCREEN 02 · ECOSYSTEM COMMAND',
    accent: 'emerald',
    mode: 'mesh',
    kpis: [
      { label: 'Consensus', value: '99.9998% SYNC', tone: 'emerald' },
      { label: 'PQC Layer', value: 'ML-KEM-1024', tone: 'cyan' },
      { label: 'Active Enclaves', value: '5 / 6 NOMINAL', tone: 'emerald' },
      { label: 'Settlement Latency', value: '0.42 ms', tone: 'cyan' },
    ],
    logs: [
      '[MESH] Quorum epoch #4190 sealed across Zurich, Singapore, New York, Tokyo',
      '[PQC] Post-quantum key encapsulation rotation completed (ML-KEM-1024)',
      '[SYNC] Cross-border ledger state divergence: 0.0000%',
      '[GUARD] Autonomous anomaly watchdog operating nominally',
    ],
    actionLabel: 'Run Mesh Quorum Verification',
    actionResult: 'All 5 active hardware enclaves matched Merkle root 0x9a3f…810f4c.',
  },
  {
    id: 'steward-deck',
    code: '03',
    cat: 'Steward AI',
    title: 'Neural Observation Deck',
    subtitle: 'Internal cognitive state & anomaly heuristic monitoring',
    badge: 'STEWARD AI · OBSERVATION DECK',
    accent: 'cyan',
    mode: 'neural',
    kpis: [
      { label: 'Containment', value: 'ARMED (94%)', tone: 'emerald' },
      { label: 'Anomaly Threshold', value: '0.003 δ', tone: 'cyan' },
      { label: 'Inference Guard', value: 'HARDWARE ISOLATED', tone: 'emerald' },
      { label: 'Drift Detection', value: 'ZERO VARIANCE', tone: 'cyan' },
    ],
    logs: [
      '[STEWARD] Scanning 14,820 enclave telemetry frames per second',
      '[STEWARD] Lateral movement heuristic score: 0.0001 (nominal)',
      '[STEWARD] Thermal & voltage envelope within ±0.4% baseline across all HSMs',
      '[STEWARD] Autonomous quarantine authorization ready',
    ],
    actionLabel: 'Trigger Self-Diagnostic Sweep',
    actionResult: 'Steward AI neural diagnostic sweep passed across all heuristic layers.',
  },
  {
    id: 'training-provenance',
    code: '04',
    cat: 'Steward AI',
    title: 'Training Pipeline Provenance Audit',
    subtitle: 'Section 5.2 cryptographic verification of model weights',
    badge: 'SECTION 5.2 · WEIGHT INTEGRITY',
    accent: 'emerald',
    mode: 'provenance',
    kpis: [
      { label: 'Model Hash', value: '0x9f8a…41c2', tone: 'cyan' },
      { label: 'Attestation', value: 'VALID (100%)', tone: 'emerald' },
      { label: 'Genesis Epochs', value: '128 / 128 SEALED', tone: 'emerald' },
      { label: 'Poisoning Check', value: 'CLEAN', tone: 'cyan' },
    ],
    logs: [
      '[AUDIT] Comparing live Steward AI weight digest against genesis checkpoint',
      '[AUDIT] Live digest:   0x9f8a71d0e4b2…41c2',
      '[AUDIT] Genesis anchor: 0x9f8a71d0e4b2…41c2',
      '[AUDIT] Mathematical match confirmed — zero unauthorized fine-tuning detected',
    ],
    actionLabel: 'Verify Weight Hash Chain',
    actionResult: 'All 128 epoch checkpoints match genesis root 0x9f8a…41c2.',
  },
  {
    id: 'anomaly-escalation',
    code: '05',
    cat: 'Protocols',
    title: 'AI Anomaly Escalation Path',
    subtitle: 'Protocol 8.5 break-glass Level 5 integrity breach containment',
    badge: 'PROTOCOL 8.5 · BREAK GLASS',
    accent: 'rose',
    mode: 'escalation',
    kpis: [
      { label: 'Root Enclave', value: '0x7E2…4A', tone: 'cyan' },
      { label: 'Ledger State', value: 'IMMUTABLE', tone: 'emerald' },
      { label: 'Node Status', value: 'AIR-GAPPED', tone: 'rose' },
      { label: 'Breach Severity', value: 'LEVEL 5', tone: 'amber' },
    ],
    logs: [
      '[09:12:01.04] Steward AI detected anomalous HSM state transition on ENCLAVE_04',
      '[09:12:01.06] Automated containment triggered: lateral mesh links severed',
      '[09:12:01.09] First Truth ledger snapshot sealed (Merkle Root 0x88f1…c9e2)',
      '[09:12:01.15] Escalating cryptographic override to M-of-N Governance Quorum',
    ],
    actionLabel: 'Trigger Quorum Lockdown',
    actionResult: 'System lockdown confirmed — ENCLAVE_04 quarantined with zero lateral spread.',
  },
  {
    id: 'airgap-ceremony',
    code: '06',
    cat: 'Protocols',
    title: 'Air-Gap Update Ceremony Protocol',
    subtitle: 'Protocol 8.2 offline M-of-N hardware shard firmware signing',
    badge: 'PROTOCOL 8.2 · M-OF-N MULTISIG',
    accent: 'cyan',
    mode: 'airgap',
    shards: [
      'Custodian Alpha (ZRH)',
      'Custodian Beta (SGP)',
      'Steward Root (HSM)',
      'Governance Delta (NYC)',
      'Independent Auditor (FRA)',
    ],
    kpis: [
      { label: 'Quorum Status', value: '3 OF 5 SHARDS', tone: 'emerald' },
      { label: 'Network Interface', value: 'PHYSICALLY SEVERED', tone: 'cyan' },
      { label: 'Patch Digest', value: 'SHA3-512 OK', tone: 'emerald' },
      { label: 'Ceremony State', value: 'READY TO SEAL', tone: 'amber' },
    ],
    logs: [
      '[CEREMONY] Physical optical diode isolated from external networks',
      '[CEREMONY] Deterministic PQC firmware image staged for offline commit',
      '[CEREMONY] Verify at least 3 of 5 physical custodian shards to seal patch',
    ],
    actionLabel: 'Commit Air-Gap Patch',
    actionResult: 'First Truth patch sealed offline — zero network exposure recorded.',
  },
  {
    id: 'hardware-failover',
    code: '07',
    cat: 'Protocols',
    title: 'Autonomous Hardware Failover Protocol',
    subtitle: 'Protocol 8.3 zero-downtime hot-swap cutover orchestration',
    badge: 'PROTOCOL 8.3 · HOT-SWAP',
    accent: 'cyan',
    mode: 'failover',
    kpis: [
      { label: 'Failing Primary', value: 'NODE_01 (FAULT)', tone: 'rose' },
      { label: 'Standby Enclave', value: 'NODE_02 (READY)', tone: 'emerald' },
      { label: 'Cutover Latency', value: '11.4 ms', tone: 'cyan' },
      { label: 'Dropped Tx', value: '0', tone: 'emerald' },
    ],
    logs: [
      '[FAILOVER] NODE_01 HSM voltage variance exceeded safe operating threshold',
      '[FAILOVER] Steward AI pre-warmed standby enclave NODE_02',
      '[FAILOVER] Cryptographic state handoff prepared for atomic cutover',
      '[FAILOVER] Global mesh consensus remains uninterrupted at 99.9998%',
    ],
    actionLabel: 'Execute Hot-Swap Cutover',
    actionResult: 'Traffic cut over to NODE_02 in 11.4ms — zero transactions dropped.',
  },
  {
    id: 'active-zeroization',
    code: '08',
    cat: 'Protocols',
    title: 'Active Zeroization Alert Protocol',
    subtitle: 'Section 3.3 physical breach suicide switch & volatile key purge',
    badge: 'SECTION 3.3 · ZEROIZATION',
    accent: 'rose',
    mode: 'zeroize',
    kpis: [
      { label: 'Purge Latency', value: '< 4.2 ms', tone: 'cyan' },
      { label: 'HSM State', value: 'ZEROIZED', tone: 'rose' },
      { label: 'Mesh Quorum', value: 'PRESERVED', tone: 'emerald' },
      { label: 'Key Recovery', value: 'IMPOSSIBLE', tone: 'amber' },
    ],
    logs: [
      '[01] Tamper Mesh Voltage Drop — DETECTED on Chassis Slot B4',
      '[02] Enclave Network Sever — Physical link diodes opened',
      '[03] Master Key Overwrite — 7-pass volatile RAM purge executed (< 4.2ms)',
      '[04] Quorum Failover — Remaining enclaves preserve First Truth continuity',
    ],
    actionLabel: 'Simulate Key Purge Drill',
    actionResult: 'Zeroization drill executed in 3.8ms — volatile material wiped, quorum intact.',
  },
  {
    id: 'ledger-explorer',
    code: '09',
    cat: 'Audit',
    title: 'Global Ledger Audit Explorer',
    subtitle: 'Immutable First Truth block stream with zero-knowledge proofs',
    badge: 'AUDIT · GLOBAL LEDGER',
    accent: 'emerald',
    mode: 'ledger',
    kpis: [
      { label: 'Latest Block', value: '#948,201', tone: 'cyan' },
      { label: 'Proof Engine', value: 'ML-DSA-87', tone: 'emerald' },
      { label: 'ZK Privacy', value: 'ZERO DISCLOSURES', tone: 'cyan' },
      { label: 'Finality', value: '0.4 ms AVG', tone: 'emerald' },
    ],
    logs: [
      '[LEDGER] Streaming cryptographically verified blocks from First Truth',
      '[PROOF] Select any block to inspect Merkle root and zero-knowledge attestation',
      '[AUDIT] External regulator read-only access verified',
    ],
    actionLabel: 'Verify Full Merkle Chain',
    actionResult: 'Blocks #948,197–#948,201 verified with valid PQC signatures and ZK proofs.',
  },
  {
    id: 'onboard-1',
    code: '10',
    cat: 'Onboarding',
    title: '1. Identity Verification',
    subtitle: 'Stage 01 of 05 · Institutional Onboarding Portal',
    badge: 'STAGE 01 · IDENTITY',
    accent: 'cyan',
    mode: 'onboarding',
    checklist: ONBOARDING_STAGES[0].checks,
    kpis: [
      { label: 'Stage', value: '01 / 05', tone: 'cyan' },
      { label: 'Entity Binding', value: 'LEI ATTESTED', tone: 'emerald' },
      { label: 'Signatories', value: '3 OFFICERS', tone: 'cyan' },
      { label: 'Status', value: 'IN REVIEW', tone: 'amber' },
    ],
    logs: [
      '[PORTAL] Sovereign corporate registry proof uploaded',
      '[PORTAL] Executive hardware key signatures validated (3/3)',
      '[PORTAL] Pending final stage attestation checkpoint',
    ],
    actionLabel: 'Approve Identity Stage',
    actionResult: 'Stage 01 Identity Verification approved and anchored.',
  },
  {
    id: 'onboard-2',
    code: '11',
    cat: 'Onboarding',
    title: '2. Compliance & KYC',
    subtitle: 'Stage 02 of 05 · Automated AML & ZK Regulatory Screening',
    badge: 'STAGE 02 · COMPLIANCE',
    accent: 'cyan',
    mode: 'onboarding',
    checklist: ONBOARDING_STAGES[1].checks,
    kpis: [
      { label: 'Stage', value: '02 / 05', tone: 'cyan' },
      { label: 'AML Screening', value: 'CLEARED', tone: 'emerald' },
      { label: 'Jurisdictions', value: '42 MAPPED', tone: 'cyan' },
      { label: 'ZK Proof', value: 'GENERATED', tone: 'emerald' },
    ],
    logs: [
      '[KYC] Automated global sanctions screening returned zero hits',
      '[KYC] Regulatory policy rules compiled into enclave constraint set',
      '[KYC] Zero-knowledge compliance attestation ready for review',
    ],
    actionLabel: 'Approve Compliance Stage',
    actionResult: 'Stage 02 Compliance & KYC cleared with zero-knowledge proof.',
  },
  {
    id: 'onboard-3',
    code: '12',
    cat: 'Onboarding',
    title: '3. Technical Node Integration',
    subtitle: 'Stage 03 of 05 · HSM Enclave Provisioning & Mesh Peering',
    badge: 'STAGE 03 · INTEGRATION',
    accent: 'cyan',
    mode: 'onboarding',
    checklist: ONBOARDING_STAGES[2].checks,
    kpis: [
      { label: 'Stage', value: '03 / 05', tone: 'cyan' },
      { label: 'HSM Standard', value: 'FIPS 140-3 L4', tone: 'emerald' },
      { label: 'Peering', value: 'ML-KEM-1024', tone: 'cyan' },
      { label: 'GPS Anchor', value: 'LOCKED', tone: 'emerald' },
    ],
    logs: [
      '[NODE] Hardware enclave chassis attestation quote verified',
      '[NODE] Physical GPS coordinates bound to tamper seal',
      '[NODE] Encrypted post-quantum mesh tunnel established',
    ],
    actionLabel: 'Approve Node Integration',
    actionResult: 'Stage 03 Technical Node Integration verified on the PQC mesh.',
  },
  {
    id: 'onboard-4',
    code: '13',
    cat: 'Onboarding',
    title: '4. Cryptographic Ceremony',
    subtitle: 'Stage 04 of 05 · Distributed Key Generation & Root Keys',
    badge: 'STAGE 04 · DKG CEREMONY',
    accent: 'cyan',
    mode: 'onboarding',
    checklist: ONBOARDING_STAGES[3].checks,
    kpis: [
      { label: 'Stage', value: '04 / 05', tone: 'cyan' },
      { label: 'Protocol', value: 'DKG 3-OF-5', tone: 'emerald' },
      { label: 'Key Suite', value: 'ML-DSA-87', tone: 'cyan' },
      { label: 'Custody', value: 'AIR-GAPPED', tone: 'emerald' },
    ],
    logs: [
      '[DKG] Distributed key generation round 1 & 2 transcripts verified',
      '[DKG] Hardware custodian key shares generated in isolated enclaves',
      '[DKG] Public root verification key prepared for First Truth anchor',
    ],
    actionLabel: 'Seal Ceremony Transcript',
    actionResult: 'Stage 04 Cryptographic Ceremony transcript sealed and immutable.',
  },
  {
    id: 'onboard-5',
    code: '14',
    cat: 'Onboarding',
    title: '5. Final Review & Approval',
    subtitle: 'Stage 05 of 05 · Consolidated Genesis Admission Checkpoint',
    badge: 'STAGE 05 · FINAL APPROVAL',
    accent: 'emerald',
    mode: 'onboarding',
    checklist: ONBOARDING_STAGES[4].checks,
    kpis: [
      { label: 'Stage', value: '05 / 05', tone: 'emerald' },
      { label: 'Prerequisites', value: '4 / 4 COMPLETE', tone: 'emerald' },
      { label: 'Quorum', value: 'AUTHORIZED', tone: 'cyan' },
      { label: 'Admission', value: 'READY', tone: 'amber' },
    ],
    logs: [
      '[REVIEW] Identity, KYC, Node Integration, and DKG Ceremony transcripts verified',
      '[REVIEW] Governance quorum co-signatures collected',
      '[REVIEW] Institution eligible for live First Truth admission',
    ],
    actionLabel: 'Authorize First Truth Admission',
    actionResult: 'Institution admitted to Verum Prime live settlement mesh.',
  },
];

export function toneTextClass(tone: AccentTone): string {
  switch (tone) {
    case 'cyan':
      return 'text-[#00f2ff]';
    case 'emerald':
      return 'text-[#00ffa3]';
    case 'rose':
      return 'text-rose-400';
    case 'amber':
      return 'text-amber-300';
  }
}
