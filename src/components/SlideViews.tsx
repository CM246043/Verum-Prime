import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  CheckCircle2,
  Fingerprint,
  Globe,
  Maximize2,
  Network,
  RefreshCw,
  RotateCcw,
  Server,
  ShieldAlert,
  ShieldCheck,
  Usb,
  X,
} from 'lucide-react';
import {
  ALL_SCREENS,
  ARCHITECTURE_IMAGE_URL,
  ECOSYSTEM_LAYERS,
  ONBOARDING_STAGES,
  PROTOCOLS,
  RECENT_BLOCKS,
  ScreenCategory,
  toneTextClass,
} from '../data/verumData';

interface CommonSlideProps {
  onOpenPreview: (screenId: string) => void;
}

export function OverviewSlide({ onBegin }: { onBegin: () => void }) {
  return (
    <section
      className="slide-enter relative h-full px-6 md:px-12 py-6 md:py-8 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10 overflow-y-auto lg:overflow-hidden vp-scroll scanline-overlay"
      aria-label="Overview"
    >
      <div className="max-w-2xl space-y-6 z-10 w-full">
        <div className="inline-flex items-center gap-2 text-[#00f2ff] font-mono text-xs tracking-wider">
          <span>Quantum-Resistant Immutable Financial Ecosystem</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-white text-balance">
          Absolute Truth.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2ff] via-[#74f5ff] to-[#00ffa3]">
            That Which Cannot Be Falsified.
          </span>
        </h1>

        <p className="text-base text-slate-300 leading-relaxed max-w-xl">
          Verum Prime replaces probabilistic, siloed legacy finance with a
          self-sustaining financial organism—uniting hardware-baked attestation,
          post-quantum cryptography, and an autonomous Steward AI immune system.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div className="glass-panel rounded-xl p-4">
            <div className="font-mono text-[11px] text-[#00f2ff] tracking-wider mb-1">
              14 Interfaces
            </div>
            <div className="text-sm font-semibold text-white">
              Full Operational Suite
            </div>
            <div className="text-xs text-slate-400 mt-1">
              Command, AI, Audit &amp; Onboarding
            </div>
          </div>
          <div className="glass-panel rounded-xl p-4">
            <div className="font-mono text-[11px] text-[#00ffa3] tracking-wider mb-1">
              Zero-Trust HSM
            </div>
            <div className="text-sm font-semibold text-white">
              Hardware Attested
            </div>
            <div className="text-xs text-slate-400 mt-1">
              PQC signatures &amp; GPS locking
            </div>
          </div>
          <div className="glass-panel rounded-xl p-4">
            <div className="font-mono text-[11px] text-amber-300 tracking-wider mb-1">
              Steward AI
            </div>
            <div className="text-sm font-semibold text-white">
              Autonomous Defense
            </div>
            <div className="text-xs text-slate-400 mt-1">
              Real-time failover &amp; zeroization
            </div>
          </div>
        </div>

        <div className="pt-1 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onBegin}
            className="px-5 py-2.5 rounded-lg bg-[#00f2ff] text-[#05080f] font-semibold text-sm flex items-center gap-2 hover:bg-[#74f5ff] transition-colors glow-cyan whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f2ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0e17]"
          >
            <span>Begin Presentation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <span className="font-mono text-xs text-slate-400">
            Use{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-[#0f131c] border border-[#232d42] text-slate-200">
              ←
            </kbd>{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-[#0f131c] border border-[#232d42] text-slate-200">
              →
            </kbd>{' '}
            keys to navigate
          </span>
        </div>
      </div>

      {/* Ecosystem Architecture Monolith Card */}
      <div className="w-full lg:w-[430px] shrink-0 glass-panel-cyan rounded-2xl p-6 relative overflow-hidden z-10">
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="font-mono text-xs text-[#00f2ff] tracking-wider">
            Ecosystem Architecture
          </span>
          <span className="font-mono text-[11px] text-[#00ffa3]">
            First Truth Active
          </span>
        </div>
        <div className="space-y-3">
          {ECOSYSTEM_LAYERS.map((layer) => {
            const Icon =
              layer.icon === 'hub'
                ? Network
                : layer.icon === 'brain'
                  ? BrainCircuit
                  : layer.icon === 'shieldAlert'
                    ? ShieldAlert
                    : BadgeCheck;
            const boxClass =
              layer.tone === 'emerald'
                ? 'bg-[#00ffa3]/12 border-[#00ffa3]/30 text-[#00ffa3]'
                : layer.tone === 'rose'
                  ? 'bg-rose-500/12 border-rose-500/30 text-rose-400'
                  : 'bg-[#00f2ff]/12 border-[#00f2ff]/30 text-[#00f2ff]';
            return (
              <div
                key={layer.code}
                className="p-3.5 rounded-xl bg-[#0a0e17]/80 border border-[#232d42] flex items-center gap-3.5"
              >
                <div
                  className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${boxClass}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white truncate">
                    {layer.title}
                  </div>
                  <div className="text-xs text-slate-400 truncate">
                    {layer.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ArchitectureSlide() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      className="slide-enter h-full px-6 md:px-12 py-6 md:py-7 flex flex-col justify-between overflow-y-auto lg:overflow-hidden vp-scroll"
      aria-label="Architecture"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 shrink-0">
        <div>
          <div className="font-mono text-xs text-[#00f2ff] tracking-wider mb-1">
            02. Architectural Paradigm Shift
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance">
            Legacy Financial Fragment vs. The Verum Monolith
          </h2>
        </div>
        <span className="font-mono text-xs text-slate-400">
          Comparative Security Topology
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch flex-1 py-5 min-h-0">
        <div className="lg:col-span-7 glass-panel-cyan rounded-2xl p-3 flex items-center justify-center overflow-hidden min-h-[280px] lg:min-h-0">
          {!imgFailed ? (
            <img
              src={ARCHITECTURE_IMAGE_URL}
              alt="Comparison diagram showing fragmented legacy banking servers on the left and Verum Prime's unified hexagonal quantum-resistant mesh on the right"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover rounded-xl bg-[#0a0e17]"
            />
          ) : (
            <div className="w-full h-full rounded-xl bg-[#0a0e17] flex flex-col items-center justify-center gap-3 text-slate-400 p-8 text-center">
              <Network className="w-10 h-10 text-[#00f2ff]/60" />
              <div className="text-sm font-semibold text-white">
                Legacy Fragment vs. Verum Hexagonal Mesh
              </div>
              <div className="text-xs max-w-sm">
                Disconnected SQL silos compared against a hardware-attested
                post-quantum enclave mesh.
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 flex flex-col justify-center gap-4">
          <div className="glass-panel rounded-xl p-5 border border-[#232d42]">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-mono text-xs tracking-wider text-slate-300 font-semibold">
                Legacy Systems
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                Probabilistic
              </span>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>Siloed databases &amp; centralized trust bottlenecks</span>
              </li>
              <li className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>SQL injection &amp; perimeter attack surfaces</span>
              </li>
              <li className="flex items-start gap-2.5">
                <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>Human-in-the-loop incident response latency</span>
              </li>
            </ul>
          </div>

          <div className="glass-panel-cyan rounded-xl p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="font-mono text-xs tracking-wider text-[#00f2ff] font-semibold">
                Verum Prime
              </span>
              <span className="text-[11px] font-mono text-[#00ffa3]">
                Mathematical
              </span>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-100">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#00ffa3] shrink-0 mt-0.5" />
                <span>Unified hexagonal mesh of Secure Enclaves</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#00ffa3] shrink-0 mt-0.5" />
                <span>
                  Quantum-resistant PQC signatures &amp; hardware attestation
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#00ffa3] shrink-0 mt-0.5" />
                <span>Autonomous Steward AI immune containment</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CommandSlide({ onOpenPreview }: CommonSlideProps) {
  return (
    <section
      className="slide-enter h-full px-6 md:px-12 py-6 md:py-7 flex flex-col justify-between overflow-y-auto lg:overflow-hidden vp-scroll"
      aria-label="Command"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 shrink-0">
        <div>
          <div className="font-mono text-xs text-[#00f2ff] tracking-wider mb-1">
            03. Real-Time Operations
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance">
            Infrastructure &amp; Unified Ecosystem Command
          </h2>
        </div>
        <span className="font-mono text-xs text-[#00ffa3]">
          Immune Response Active
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 py-5 items-stretch">
        <div className="glass-panel-cyan rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-[#00f2ff]">
                Screen 01 · Escrow &amp; GPS Control
              </span>
              <Server className="w-5 h-5 text-[#00f2ff]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Infrastructure Command Center
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-5">
              Translates the core escrow &amp; GPS node simulation into a live
              security console. Visualizes immediate immune lockdown—such as
              global banning of compromised node{' '}
              <code className="font-mono text-[#00f2ff] text-xs">
                HW_ID_SCAMMER_00
              </code>
              .
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-lg bg-[#0a0e17]/85 border border-[#232d42]">
                <div className="font-mono text-[11px] text-slate-400">
                  Escrow State
                </div>
                <div className="text-sm font-mono font-bold text-[#00ffa3] mt-1">
                  HELD / FROZEN
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-[#0a0e17]/85 border border-[#232d42]">
                <div className="font-mono text-[11px] text-slate-400">
                  Node Integrity
                </div>
                <div className="text-sm font-mono font-bold text-[#00f2ff] mt-1">
                  HMAC-SHA256
                </div>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenPreview('infra-command')}
            className="w-full py-2.5 px-4 rounded-lg bg-[#00f2ff]/15 hover:bg-[#00f2ff]/25 border border-[#00f2ff]/40 text-[#00f2ff] font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Launch Live Screen Preview</span>
          </button>
        </div>

        <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-[#00ffa3]">
                Screen 02 · Global Mission Control
              </span>
              <Globe className="w-5 h-5 text-[#00ffa3]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Unified Ecosystem Command
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-5">
              Executive mission control aggregating global enclave health,
              cross-border settlement throughput, and real-time cryptographic
              consensus across the entire Verum Prime mesh.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-lg bg-[#0a0e17]/85 border border-[#232d42]">
                <div className="font-mono text-[11px] text-slate-400">
                  Consensus
                </div>
                <div className="text-sm font-mono font-bold text-white mt-1 tabular-nums">
                  99.9998% SYNC
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-[#0a0e17]/85 border border-[#232d42]">
                <div className="font-mono text-[11px] text-slate-400">
                  PQC Layer
                </div>
                <div className="text-sm font-mono font-bold text-[#00ffa3] mt-1">
                  ML-KEM-1024
                </div>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenPreview('unified-command')}
            className="w-full py-2.5 px-4 rounded-lg bg-[#0f131c] hover:bg-[#1a2232] border border-[#232d42] text-white font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Launch Live Screen Preview</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export function StewardAiSlide({ onOpenPreview }: CommonSlideProps) {
  return (
    <section
      className="slide-enter h-full px-6 md:px-12 py-6 md:py-7 flex flex-col justify-between overflow-y-auto lg:overflow-hidden vp-scroll"
      aria-label="Steward AI"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 shrink-0">
        <div>
          <div className="font-mono text-xs text-[#00f2ff] tracking-wider mb-1">
            04. Autonomous Immune System &amp; Section 5.2
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance">
            Steward AI Observation &amp; Training Provenance
          </h2>
        </div>
        <span className="font-mono text-xs text-[#00f2ff]">
          Weight Integrity Verified
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 py-5 items-stretch">
        <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs text-[#00f2ff]">
                Neural Observation Deck
              </span>
              <BrainCircuit className="w-5 h-5 text-[#00f2ff]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Steward AI Neural Observation Deck
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-5">
              Visualizes the internal cognitive state of the ecosystem’s
              autonomous guardian. Monitors anomaly heuristics, enclave latency
              spikes, and self-healing containment decisions in real time.
            </p>
            <div className="p-4 rounded-xl bg-[#0a0e17]/85 border border-[#232d42] space-y-2.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400">Autonomous Containment</span>
                <span className="text-[#00ffa3] font-semibold">ARMED</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#161b26] overflow-hidden">
                <div className="h-full w-[94%] bg-gradient-to-r from-[#00f2ff] to-[#00ffa3]" />
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenPreview('steward-deck')}
            className="w-full py-2.5 px-4 rounded-lg bg-[#0f131c] hover:bg-[#1a2232] border border-[#232d42] text-white font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Launch Live Screen Preview</span>
          </button>
        </div>

        <div className="glass-panel-cyan rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs text-[#00ffa3]">
                Section 5.2 · Cryptographic Audit
              </span>
              <Fingerprint className="w-5 h-5 text-[#00ffa3]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Training Pipeline Provenance Audit
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-5">
              Proves mathematically that Steward AI’s decision weights have
              never been poisoned or tampered with since genesis
              training—anchoring every dataset hash and epoch checkpoint to the
              First Truth.
            </p>
            <div className="p-4 rounded-xl bg-[#0a0e17]/85 border border-[#232d42] space-y-2 font-mono text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">Model Hash</span>
                <span className="text-[#00f2ff] tabular-nums">
                  0x9f8a…41c2
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">Attestation</span>
                <span className="text-[#00ffa3] font-semibold">
                  VALID (100% MATCH)
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenPreview('training-provenance')}
            className="w-full py-2.5 px-4 rounded-lg bg-[#00f2ff]/15 hover:bg-[#00f2ff]/25 border border-[#00f2ff]/40 text-[#00f2ff] font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Launch Live Screen Preview</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export function ProtocolsSlide({ onOpenPreview }: CommonSlideProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const proto = PROTOCOLS[activeIdx];
  const Icon =
    proto.icon === 'alert'
      ? AlertTriangle
      : proto.icon === 'usb'
        ? Usb
        : RefreshCw;

  return (
    <section
      className="slide-enter h-full px-6 md:px-12 py-6 md:py-7 flex flex-col justify-between overflow-y-auto lg:overflow-hidden vp-scroll"
      aria-label="Protocols"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 shrink-0">
        <div>
          <div className="font-mono text-xs text-[#00f2ff] tracking-wider mb-1">
            05. High-Stakes Continuity (Sections 8.2, 8.3, 8.5)
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance">
            Defense, Air-Gap &amp; Failover Protocols
          </h2>
        </div>

        <div
          className="flex items-center gap-1.5 p-1 rounded-lg bg-[#0f131c] border border-[#232d42]"
          role="tablist"
          aria-label="Protocol selector"
        >
          {PROTOCOLS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              onClick={() => setActiveIdx(idx)}
              className={`px-3 py-1.5 rounded-md font-mono text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                idx === activeIdx
                  ? 'bg-[#00f2ff] text-[#05080f]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {item.tabLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-panel-cyan rounded-2xl p-6 md:p-8 flex-1 my-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 text-[#00f2ff] font-mono text-xs">
            <Icon className="w-4 h-4" />
            <span>{proto.badge}</span>
          </div>
          <h3 className="text-2xl font-bold text-white tracking-tight">
            {proto.title}
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
            {proto.desc}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 font-mono text-xs text-[#00ffa3]">
            {proto.metrics.map((metric, idx) => (
              <span key={metric} className="inline-flex items-center gap-4">
                <span>{metric}</span>
                {idx < proto.metrics.length - 1 && (
                  <span className="text-slate-600" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#0a0e17]/85 rounded-xl p-6 border border-[#232d42] flex flex-col justify-between gap-5 h-full">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-slate-400">
                Live Protocol Sequence
              </span>
              <span className="font-mono text-[11px] text-[#00ffa3]">
                Verified
              </span>
            </div>
            <div className="space-y-2.5 font-mono text-xs">
              {proto.steps.map((st) => (
                <div
                  key={st.label}
                  className="flex items-center justify-between gap-3 p-3 rounded-lg bg-[#0f131c] border border-[#232d42]/80"
                >
                  <span className="text-slate-200">{st.label}</span>
                  <span className={`${toneTextClass(st.tone)} font-semibold shrink-0`}>
                    {st.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenPreview(proto.screenId)}
            className="w-full py-2.5 px-4 rounded-lg bg-[#00f2ff]/15 hover:bg-[#00f2ff]/25 border border-[#00f2ff]/40 text-[#00f2ff] font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Launch {proto.tabLabel} Console</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export function ZeroizationSlide({ onOpenPreview }: CommonSlideProps) {
  return (
    <section
      className="slide-enter h-full px-6 md:px-12 py-6 md:py-7 flex flex-col justify-between overflow-y-auto lg:overflow-hidden vp-scroll"
      aria-label="Zeroization"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 shrink-0">
        <div>
          <div className="font-mono text-xs text-rose-400 tracking-wider mb-1">
            06. Section 3.3 · Absolute Last Line of Defense
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance">
            Active Zeroization Alert Protocol
          </h2>
        </div>
        <span className="font-mono text-xs text-rose-400">
          Physical Breach Suicide Switch
        </span>
      </div>

      <div className="glass-panel-danger rounded-2xl p-6 md:p-8 flex-1 my-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 text-rose-300 font-mono text-xs">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <span>Chassis Tamper Detected — Autonomous Key Purge</span>
          </div>
          <h3 className="text-2xl font-bold text-white tracking-tight">
            Zero Compromises on Physical Integrity
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
            The moment a physical intrusion is detected on an enclave chassis,
            Verum Prime executes an irreversible hardware zeroization
            sequence—wiping volatile cryptographic material in milliseconds so
            no attacker can ever extract First Truth keys.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="p-4 rounded-xl bg-[#0a0e17]/90 border border-rose-500/30">
              <div className="font-mono text-[11px] text-rose-300">
                Purge Latency
              </div>
              <div className="text-lg font-mono font-bold text-white mt-1 tabular-nums">
                &lt; 4.2 ms
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#0a0e17]/90 border border-rose-500/30">
              <div className="font-mono text-[11px] text-rose-300">
                HSM State
              </div>
              <div className="text-lg font-mono font-bold text-rose-400 mt-1">
                ZEROIZED
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#0a0e17]/90 border border-rose-500/30">
              <div className="font-mono text-[11px] text-rose-300">
                Mesh Quorum
              </div>
              <div className="text-lg font-mono font-bold text-[#00ffa3] mt-1">
                PRESERVED
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-5 h-full bg-[#0a0e17]/85 rounded-xl p-6 border border-rose-500/30">
          <div className="space-y-3">
            <div className="font-mono text-xs text-rose-400 tracking-wider">
              Zeroization Sequence
            </div>
            <div className="text-xs font-mono text-slate-300 space-y-2.5">
              <div className="flex justify-between gap-3 border-b border-[#232d42]/70 pb-2">
                <span>01. Tamper Mesh Voltage Drop</span>
                <span className="text-rose-400 font-semibold">DETECTED</span>
              </div>
              <div className="flex justify-between gap-3 border-b border-[#232d42]/70 pb-2">
                <span>02. Enclave Network Sever</span>
                <span className="text-rose-400 font-semibold">ISOLATED</span>
              </div>
              <div className="flex justify-between gap-3 border-b border-[#232d42]/70 pb-2">
                <span>03. Master Key Overwrite</span>
                <span className="text-[#00ffa3] font-semibold">COMPLETE</span>
              </div>
              <div className="flex justify-between gap-3">
                <span>04. Quorum Failover</span>
                <span className="text-[#00f2ff] font-semibold">REROUTED</span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenPreview('active-zeroization')}
            className="w-full py-2.5 px-4 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/50 text-rose-200 font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Launch Zeroization Protocol</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export function LedgerAuditSlide({ onOpenPreview }: CommonSlideProps) {
  return (
    <section
      className="slide-enter h-full px-6 md:px-12 py-6 md:py-7 flex flex-col justify-between overflow-y-auto lg:overflow-hidden vp-scroll"
      aria-label="Ledger Audit"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 shrink-0">
        <div>
          <div className="font-mono text-xs text-[#00f2ff] tracking-wider mb-1">
            07. Radical Transparency
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance">
            Global Ledger Audit Explorer
          </h2>
        </div>
        <span className="font-mono text-xs text-[#00ffa3]">
          Immutable First Truth
        </span>
      </div>

      <div className="glass-panel-cyan rounded-2xl p-6 md:p-8 flex-1 my-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <h3 className="text-2xl font-bold text-white tracking-tight">
            Unchallengeable Cryptographic Verification
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
            Every transaction, state transition, and enclave attestation is
            permanently verifiable in the Global Ledger Audit Explorer.
            Regulators and member institutions inspect live block proofs without
            trusting any intermediary.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-[#0a0e17]/85 border border-[#232d42]">
              <div className="font-mono text-xs text-[#00f2ff] mb-1">
                Immutable Stream
              </div>
              <div className="text-xs text-slate-400">
                Real-time block finality with PQC Merkle proofs
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#0a0e17]/85 border border-[#232d42]">
              <div className="font-mono text-xs text-[#00ffa3] mb-1">
                Zero-Knowledge Audits
              </div>
              <div className="text-xs text-slate-400">
                Verify compliance without exposing proprietary payloads
              </div>
            </div>
          </div>
          <div className="pt-1">
            <button
              type="button"
              onClick={() => onOpenPreview('ledger-explorer')}
              className="px-5 py-2.5 rounded-lg bg-[#00f2ff]/15 hover:bg-[#00f2ff]/25 border border-[#00f2ff]/40 text-[#00f2ff] font-mono text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Launch Audit Explorer</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#0a0e17]/90 rounded-xl p-5 border border-[#232d42] font-mono text-xs space-y-2.5">
          <div className="flex items-center justify-between text-slate-400 border-b border-[#232d42] pb-2">
            <span>Recent Verified Blocks</span>
            <span className="text-[#00ffa3]">Verified</span>
          </div>
          {RECENT_BLOCKS.slice(0, 4).map((blk) => (
            <button
              key={blk.height}
              type="button"
              onClick={() => onOpenPreview('ledger-explorer')}
              className="w-full p-2.5 rounded-lg bg-[#0f131c] hover:bg-[#161b26] border border-[#232d42]/80 hover:border-[#00f2ff]/40 flex justify-between items-center transition-colors"
            >
              <span className="text-[#00f2ff] font-semibold tabular-nums">
                {blk.height}
              </span>
              <span className="text-slate-300">{blk.type}</span>
              <span className="text-[#00ffa3] tabular-nums">{blk.latency}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OnboardingSlide({ onOpenPreview }: CommonSlideProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = ONBOARDING_STAGES[activeIdx];

  return (
    <section
      className="slide-enter h-full px-6 md:px-12 py-6 md:py-7 flex flex-col justify-between overflow-y-auto lg:overflow-hidden vp-scroll"
      aria-label="Onboarding"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 shrink-0">
        <div>
          <div className="font-mono text-xs text-[#00f2ff] tracking-wider mb-1">
            08. 5-Stage Member Portal
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance">
            Institutional Onboarding Workflow
          </h2>
        </div>
        <span className="font-mono text-xs text-slate-400">
          Select any stage to inspect
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-5 py-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {ONBOARDING_STAGES.map((stage, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`text-left p-4 rounded-xl border transition-colors ${
                  isActive
                    ? 'bg-[#00f2ff]/12 border-[#00f2ff] glow-cyan'
                    : 'glass-panel hover:border-[#00f2ff]/45'
                }`}
              >
                <div
                  className={`font-mono text-xs tabular-nums ${
                    isActive
                      ? 'text-[#00f2ff] font-bold'
                      : 'text-slate-400'
                  }`}
                >
                  Step {stage.step}
                </div>
                <div className="text-sm font-semibold text-white mt-1.5 leading-snug">
                  {stage.title}
                </div>
              </button>
            );
          })}
        </div>

        <div className="glass-panel-cyan rounded-2xl p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="font-mono text-xs text-[#00f2ff] tabular-nums">
              Stage {active.step} of 05 · Institutional Portal
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              {active.title}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {active.desc}
            </p>
            <div className="pt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-300">
              {active.checks.map((chk) => (
                <span key={chk} className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#00ffa3] shrink-0" />
                  <span>{chk}</span>
                </span>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenPreview(active.screenId)}
            className="shrink-0 px-5 py-3 rounded-lg bg-[#00f2ff] text-[#05080f] font-mono text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#74f5ff] transition-colors whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>Inspect Stage {active.step}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

const FILTER_OPTIONS: Array<'All' | ScreenCategory> = [
  'All',
  'Command',
  'Steward AI',
  'Protocols',
  'Audit',
  'Onboarding',
];

export function IndexMatrixSlide({
  onOpenPreview,
  onRestart,
}: CommonSlideProps & { onRestart: () => void }) {
  const [filter, setFilter] = useState<'All' | ScreenCategory>('All');

  const visibleScreens =
    filter === 'All'
      ? ALL_SCREENS
      : ALL_SCREENS.filter((s) => s.cat === filter);

  return (
    <section
      className="slide-enter h-full px-6 md:px-12 py-6 flex flex-col justify-between overflow-y-auto lg:overflow-hidden vp-scroll"
      aria-label="Ecosystem Directory"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 shrink-0">
        <div>
          <div className="font-mono text-xs text-[#00f2ff] tracking-wider mb-1">
            09. Complete Ecosystem Directory
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance">
            All 14 Screens Ready for Live Inspection
          </h2>
        </div>

        <button
          type="button"
          onClick={onRestart}
          className="px-3.5 py-2 rounded-lg bg-[#0f131c] hover:bg-[#1a2232] border border-[#232d42] font-mono text-xs text-[#00f2ff] flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Restart Deck</span>
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-4 pb-1 shrink-0">
        {FILTER_OPTIONS.map((opt) => {
          const active = opt === filter;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => setFilter(opt)}
              className={`px-3 py-1.5 rounded-md font-mono text-xs transition-colors whitespace-nowrap shrink-0 border ${
                active
                  ? 'bg-[#00f2ff]/15 text-[#00f2ff] border-[#00f2ff]/40 font-semibold'
                  : 'bg-[#0f131c] text-slate-400 border-[#232d42] hover:text-white'
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1 py-3 content-start lg:content-center">
        {visibleScreens.map((screen) => (
          <button
            key={screen.id}
            type="button"
            onClick={() => onOpenPreview(screen.id)}
            className="glass-panel hover:border-[#00f2ff]/60 rounded-xl p-4 text-left transition-colors group flex flex-col justify-between gap-2 min-h-[84px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f2ff]/60"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-[#00f2ff]">
                {screen.cat}
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-[#00f2ff] transition-colors shrink-0" />
            </div>
            <div className="text-sm font-semibold text-white leading-snug">
              {screen.title}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
