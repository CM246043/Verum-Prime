import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lock,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  ALL_SCREENS,
  MESH_NODES,
  OperationalScreenSpec,
  RECENT_BLOCKS,
  toneTextClass,
} from '../data/verumData';

interface ScreenPreviewModalProps {
  screenId: string | null;
  onClose: () => void;
  onSelectScreen: (id: string) => void;
}

export function ScreenPreviewModal({
  screenId,
  onClose,
  onSelectScreen,
}: ScreenPreviewModalProps) {
  const screenIndex = ALL_SCREENS.findIndex((s) => s.id === screenId);
  const spec: OperationalScreenSpec | null =
    screenIndex >= 0 ? ALL_SCREENS[screenIndex] : null;

  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [checkedShards, setCheckedShards] = useState<number[]>([0, 1, 2]);
  const [checkedTasks, setCheckedTasks] = useState<number[]>([0, 1]);
  const [failoverComplete, setFailoverComplete] = useState(false);
  const [zeroizeStep, setZeroizeStep] = useState<number>(4);
  const [selectedBlockHeight, setSelectedBlockHeight] = useState(
    RECENT_BLOCKS[0].height
  );
  const [scammerBanned, setScammerBanned] = useState(true);
  const [containmentArmed, setContainmentArmed] = useState(true);
  const [actionRunning, setActionRunning] = useState(false);

  useEffect(() => {
    setStatusMessage(null);
    setActionRunning(false);
    setFailoverComplete(false);
    setZeroizeStep(4);
    setCheckedShards([0, 1, 2]);
    setCheckedTasks([0, 1]);
  }, [screenId]);

  useEffect(() => {
    if (!screenId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screenId, onClose]);

  if (!spec) return null;

  const isDanger = spec.accent === 'rose';
  const activeBlock =
    RECENT_BLOCKS.find((b) => b.height === selectedBlockHeight) ??
    RECENT_BLOCKS[0];

  const handlePrimaryAction = () => {
    setActionRunning(true);
    setStatusMessage(null);
    window.setTimeout(() => {
      setActionRunning(false);
      if (spec.mode === 'failover') {
        setFailoverComplete(true);
      }
      if (spec.mode === 'zeroize') {
        setZeroizeStep(0);
        window.setTimeout(() => setZeroizeStep(1), 180);
        window.setTimeout(() => setZeroizeStep(2), 360);
        window.setTimeout(() => setZeroizeStep(3), 540);
        window.setTimeout(() => setZeroizeStep(4), 720);
      }
      if (spec.mode === 'onboarding' && spec.checklist) {
        setCheckedTasks(spec.checklist.map((_, i) => i));
      }
      setStatusMessage(spec.actionResult);
    }, 260);
  };

  const toggleShard = (idx: number) => {
    setCheckedShards((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const toggleTask = (idx: number) => {
    setCheckedTasks((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const goAdjacent = (delta: number) => {
    const nextIdx =
      (screenIndex + delta + ALL_SCREENS.length) % ALL_SCREENS.length;
    onSelectScreen(ALL_SCREENS[nextIdx].id);
  };

  const airgapQuorumMet = checkedShards.length >= 3;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Modal Chrome */}
      <div className="flex items-center justify-between gap-4 mb-3 px-1">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center border shrink-0 ${
              isDanger
                ? 'bg-rose-500/15 border-rose-500/40 text-rose-400'
                : 'bg-[#00f2ff]/12 border-[#00f2ff]/40 text-[#00f2ff]'
            }`}
          >
            {isDanger ? (
              <ShieldAlert className="w-4 h-4" />
            ) : (
              <ShieldCheck className="w-4 h-4" />
            )}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span
                id="preview-modal-title"
                className="font-mono text-sm font-semibold text-white truncate"
              >
                {spec.title}
              </span>
              <span className="hidden sm:inline font-mono text-[11px] text-slate-400">
                {spec.badge}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden md:flex items-center gap-1 mr-1">
            <button
              type="button"
              onClick={() => goAdjacent(-1)}
              className="p-1.5 rounded-lg bg-[#0f131c] border border-[#232d42] text-slate-300 hover:border-[#00f2ff]/50 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f2ff]/60"
              aria-label="Previous screen"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-[11px] text-slate-400 px-1.5 tabular-nums">
              {spec.code} / {String(ALL_SCREENS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => goAdjacent(1)}
              className="p-1.5 rounded-lg bg-[#0f131c] border border-[#232d42] text-slate-300 hover:border-[#00f2ff]/50 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f2ff]/60"
              aria-label="Next screen"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg bg-[#0f131c] hover:bg-rose-500/20 border border-[#232d42] hover:border-rose-500/50 text-xs font-mono text-slate-200 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f2ff]/60"
          >
            <X className="w-3.5 h-3.5" />
            <span>Close</span>
          </button>
        </div>
      </div>

      {/* Modal Body */}
      <div
        className={`modal-enter flex-1 rounded-xl overflow-y-auto vp-scroll bg-[#0f131c] shadow-2xl p-5 sm:p-7 border ${
          isDanger ? 'border-rose-500/40' : 'border-[#00f2ff]/35'
        }`}
      >
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#232d42] pb-5">
            <div>
              <div
                className={`font-mono text-xs tracking-wider ${
                  isDanger ? 'text-rose-400' : 'text-[#00f2ff]'
                }`}
              >
                {spec.badge}
              </div>
              <h3 className="text-2xl font-bold text-white mt-1 tracking-tight">
                {spec.title}
              </h3>
              <p className="text-sm text-slate-400 mt-1">{spec.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={handlePrimaryAction}
              disabled={
                actionRunning || (spec.mode === 'airgap' && !airgapQuorumMet)
              }
              className={`px-4 py-2.5 rounded-lg font-mono text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f131c] disabled:opacity-45 disabled:cursor-not-allowed ${
                isDanger
                  ? 'bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/50 text-rose-200 focus-visible:ring-rose-400'
                  : 'bg-[#00f2ff] hover:bg-[#74f5ff] text-[#05080f] focus-visible:ring-[#00f2ff]'
              }`}
            >
              {actionRunning ? 'Verifying…' : spec.actionLabel}
            </button>
          </div>

          {/* Action Result Banner */}
          {statusMessage && (
            <div className="p-3.5 rounded-lg bg-[#00ffa3]/12 border border-[#00ffa3]/35 font-mono text-xs text-[#00ffa3] flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {spec.kpis.map((kpi) => {
              let displayVal = kpi.value;
              let displayTone = kpi.tone;
              if (spec.mode === 'failover' && failoverComplete) {
                if (kpi.label === 'Failing Primary') {
                  displayVal = 'NODE_01 (ISOLATED)';
                } else if (kpi.label === 'Standby Enclave') {
                  displayVal = 'NODE_02 (ACTIVE)';
                  displayTone = 'emerald';
                }
              }
              if (spec.mode === 'airgap' && kpi.label === 'Quorum Status') {
                displayVal = `${checkedShards.length} OF 5 SHARDS`;
                displayTone = airgapQuorumMet ? 'emerald' : 'amber';
              }
              if (spec.mode === 'escrow' && kpi.label === 'Blocked Node') {
                displayVal = scammerBanned
                  ? 'HW_ID_SCAMMER_00'
                  : 'RELEASED (REVIEW)';
                displayTone = scammerBanned ? 'rose' : 'amber';
              }
              return (
                <div
                  key={kpi.label}
                  className="p-4 rounded-xl bg-[#0a0e17] border border-[#232d42]"
                >
                  <div className="font-mono text-[11px] text-slate-400">
                    {kpi.label}
                  </div>
                  <div
                    className={`font-mono text-sm font-bold mt-1.5 tabular-nums truncate ${toneTextClass(
                      displayTone
                    )}`}
                  >
                    {displayVal}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Domain-Specific Interactive Console */}
          {spec.mode === 'escrow' && (
            <div className="p-5 rounded-xl bg-[#0a0e17] border border-[#232d42] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-xs text-white font-semibold">
                    Compromised Node Quarantine Control
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Toggle global mesh enforcement for HW_ID_SCAMMER_00
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setScammerBanned((v) => !v)}
                  className={`px-3.5 py-2 rounded-lg font-mono text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                    scammerBanned
                      ? 'bg-rose-500/15 border-rose-500/40 text-rose-300 hover:bg-rose-500/25'
                      : 'bg-amber-400/15 border-amber-400/40 text-amber-200 hover:bg-amber-400/25'
                  }`}
                >
                  {scammerBanned ? 'Node Globally Banned' : 'Quarantine Paused'}
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                <div className="p-3 rounded-lg bg-[#0f131c] border border-[#232d42]/80 flex justify-between items-center">
                  <span className="text-slate-400">Contract</span>
                  <span className="text-white tabular-nums">#ESC-88412</span>
                </div>
                <div className="p-3 rounded-lg bg-[#0f131c] border border-[#232d42]/80 flex justify-between items-center">
                  <span className="text-slate-400">Signature</span>
                  <span className="text-[#00f2ff]">HMAC-SHA256</span>
                </div>
                <div className="p-3 rounded-lg bg-[#0f131c] border border-[#232d42]/80 flex justify-between items-center">
                  <span className="text-slate-400">GPS Lock</span>
                  <span className={scammerBanned ? 'text-rose-400' : 'text-amber-300'}>
                    {scammerBanned ? 'DRIFT REJECTED' : 'MANUAL HOLD'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {spec.mode === 'mesh' && (
            <div className="p-5 rounded-xl bg-[#0a0e17] border border-[#232d42] space-y-3">
              <div className="font-mono text-xs text-slate-400">
                Global Enclave Mesh Topology
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {MESH_NODES.map((node) => (
                  <div
                    key={node.id}
                    className={`p-3.5 rounded-lg border bg-[#0f131c] ${
                      node.status === 'QUARANTINED'
                        ? 'border-rose-500/40'
                        : node.status === 'STANDBY'
                          ? 'border-amber-400/35'
                          : 'border-[#232d42]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-white truncate">
                        {node.id}
                      </span>
                      <span
                        className={`font-mono text-[10px] font-semibold ${
                          node.status === 'QUARANTINED'
                            ? 'text-rose-400'
                            : node.status === 'STANDBY'
                              ? 'text-amber-300'
                              : 'text-[#00ffa3]'
                        }`}
                      >
                        {node.status}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400 mt-1">
                      {node.region}
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 mt-2 tabular-nums">
                      <span>{node.hsm}</span>
                      <span>{node.latency}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {spec.mode === 'neural' && (
            <div className="p-5 rounded-xl bg-[#0a0e17] border border-[#232d42] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-xs text-white font-semibold">
                    Autonomous Containment Governor
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Real-time heuristic intervention confidence and arming state
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setContainmentArmed((v) => !v)}
                  className={`px-3.5 py-2 rounded-lg font-mono text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                    containmentArmed
                      ? 'bg-[#00ffa3]/12 border-[#00ffa3]/40 text-[#00ffa3]'
                      : 'bg-[#0f131c] border-[#232d42] text-slate-300'
                  }`}
                >
                  {containmentArmed ? 'Containment Armed' : 'Observation Only'}
                </button>
              </div>
              <div className="space-y-3">
                {[
                  { name: 'HSM Voltage Anomaly Classifier', pct: 96 },
                  { name: 'Cross-Region GPS Spoofing Guard', pct: 94 },
                  { name: 'Lateral Enclave Isolation Policy', pct: 99 },
                ].map((bar) => (
                  <div key={bar.name} className="space-y-1.5">
                    <div className="flex justify-between font-mono text-xs">
                      <span className="text-slate-300">{bar.name}</span>
                      <span className="text-[#00f2ff] tabular-nums">
                        {bar.pct}%
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#161b26] overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#00f2ff] to-[#00ffa3] transition-all duration-300"
                        style={{ width: `${bar.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {spec.mode === 'provenance' && (
            <div className="p-5 rounded-xl bg-[#0a0e17] border border-[#232d42] space-y-3">
              <div className="font-mono text-xs text-slate-400">
                Cryptographic Weight Hash Comparison
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-xs">
                <div className="p-3.5 rounded-lg bg-[#0f131c] border border-[#232d42] space-y-1">
                  <div className="text-slate-400">Live Runtime Model Hash</div>
                  <div className="text-[#00f2ff] break-all">
                    0x9f8a71d0e4b2c91a83f05e2d…41c2
                  </div>
                </div>
                <div className="p-3.5 rounded-lg bg-[#0f131c] border border-[#00ffa3]/30 space-y-1">
                  <div className="text-slate-400">
                    Genesis First Truth Anchor
                  </div>
                  <div className="text-[#00ffa3] break-all">
                    0x9f8a71d0e4b2c91a83f05e2d…41c2
                  </div>
                </div>
              </div>
            </div>
          )}

          {spec.mode === 'airgap' && spec.shards && (
            <div className="p-5 rounded-xl bg-[#0a0e17] border border-[#232d42] space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-mono text-xs text-slate-300">
                  M-of-N Physical Custodian Hardware Shards (minimum 3 required)
                </div>
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    airgapQuorumMet ? 'text-[#00ffa3]' : 'text-amber-300'
                  }`}
                >
                  {checkedShards.length} / 5 verified
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {spec.shards.map((shard, idx) => {
                  const active = checkedShards.includes(idx);
                  return (
                    <button
                      key={shard}
                      type="button"
                      onClick={() => toggleShard(idx)}
                      className={`p-3 rounded-lg border text-left font-mono text-xs transition-colors flex items-center justify-between gap-2 ${
                        active
                          ? 'bg-[#00ffa3]/12 border-[#00ffa3]/40 text-white'
                          : 'bg-[#0f131c] border-[#232d42] text-slate-400 hover:border-[#00f2ff]/40'
                      }`}
                    >
                      <span className="truncate">{shard}</span>
                      <span
                        className={`shrink-0 text-[10px] font-semibold ${
                          active ? 'text-[#00ffa3]' : 'text-slate-500'
                        }`}
                      >
                        {active ? 'SIGNED' : 'OFFLINE'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {spec.mode === 'failover' && (
            <div className="p-5 rounded-xl bg-[#0a0e17] border border-[#232d42] grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
              <div
                className={`p-4 rounded-lg border ${
                  failoverComplete
                    ? 'border-[#232d42] bg-[#0f131c]/60'
                    : 'border-rose-500/40 bg-rose-500/8'
                }`}
              >
                <div className="flex justify-between text-slate-400">
                  <span>Primary Enclave</span>
                  <span className="text-rose-400 font-semibold">
                    {failoverComplete ? 'ISOLATED' : 'HSM FAULT'}
                  </span>
                </div>
                <div className="text-base font-bold text-white mt-1.5">
                  NODE_01
                </div>
                <div className="text-slate-400 mt-1">
                  Thermal / voltage variance threshold exceeded
                </div>
              </div>
              <div
                className={`p-4 rounded-lg border ${
                  failoverComplete
                    ? 'border-[#00ffa3]/50 bg-[#00ffa3]/10'
                    : 'border-[#00f2ff]/35 bg-[#0f131c]'
                }`}
              >
                <div className="flex justify-between text-slate-400">
                  <span>Standby Enclave</span>
                  <span
                    className={`font-semibold ${
                      failoverComplete ? 'text-[#00ffa3]' : 'text-[#00f2ff]'
                    }`}
                  >
                    {failoverComplete ? 'ACTIVE PRIMARY' : 'PRE-WARMED'}
                  </span>
                </div>
                <div className="text-base font-bold text-white mt-1.5">
                  NODE_02
                </div>
                <div className="text-slate-400 mt-1 tabular-nums">
                  {failoverComplete
                    ? 'Cutover completed in 11.4 ms · 0 dropped tx'
                    : 'Hardware attestation verified · ready to cut over'}
                </div>
              </div>
            </div>
          )}

          {spec.mode === 'zeroize' && (
            <div className="p-5 rounded-xl bg-[#0a0e17] border border-rose-500/35 space-y-2.5 font-mono text-xs">
              <div className="flex items-center justify-between text-rose-400 pb-1">
                <span>Hardware Zeroization Sequence</span>
                <span className="tabular-nums">Purge time: 3.8 ms</span>
              </div>
              {[
                { label: '01. Tamper Mesh Voltage Drop', done: 'DETECTED', tone: 'rose' as const },
                { label: '02. Enclave Network Sever', done: 'ISOLATED', tone: 'rose' as const },
                { label: '03. Master Key Overwrite', done: 'COMPLETE', tone: 'emerald' as const },
                { label: '04. Quorum Failover', done: 'REROUTED', tone: 'cyan' as const },
              ].map((item, idx) => {
                const completed = zeroizeStep > idx;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-[#0f131c] border border-[#232d42]"
                  >
                    <span className="text-slate-200">{item.label}</span>
                    <span
                      className={`font-semibold ${
                        completed ? toneTextClass(item.tone) : 'text-slate-500'
                      }`}
                    >
                      {completed ? item.done : 'PENDING'}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {spec.mode === 'ledger' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-6 p-4 rounded-xl bg-[#0a0e17] border border-[#232d42] space-y-2 font-mono text-xs">
                <div className="text-slate-400 pb-1.5 border-b border-[#232d42]">
                  Recent Verified Blocks
                </div>
                {RECENT_BLOCKS.map((blk) => {
                  const active = blk.height === activeBlock.height;
                  return (
                    <button
                      key={blk.height}
                      type="button"
                      onClick={() => setSelectedBlockHeight(blk.height)}
                      className={`w-full p-2.5 rounded-lg border flex items-center justify-between transition-colors ${
                        active
                          ? 'bg-[#00f2ff]/12 border-[#00f2ff]/45 text-white'
                          : 'bg-[#0f131c] border-[#232d42]/70 text-slate-300 hover:border-[#00f2ff]/35'
                      }`}
                    >
                      <span className="text-[#00f2ff] font-semibold tabular-nums">
                        {blk.height}
                      </span>
                      <span>{blk.type}</span>
                      <span className="text-[#00ffa3] tabular-nums">
                        {blk.latency}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="lg:col-span-6 p-5 rounded-xl bg-[#0a0e17] border border-[#232d42] space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-[#232d42] pb-2">
                  <span className="text-white font-semibold tabular-nums">
                    Block {activeBlock.height} Proof Inspector
                  </span>
                  <span className="text-[#00ffa3]">Verified</span>
                </div>
                <div className="space-y-2.5">
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-400">Block Hash</span>
                    <span className="text-white truncate">{activeBlock.hash}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-400">Merkle Root</span>
                    <span className="text-[#00f2ff] truncate">
                      {activeBlock.merkleRoot}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-400">Attesting Enclave</span>
                    <span className="text-white">{activeBlock.enclave}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-400">Signature Suite</span>
                    <span className="text-[#00ffa3]">{activeBlock.pqcSig}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-400">Privacy Proof</span>
                    <span className="text-slate-200">{activeBlock.zkProof}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {spec.mode === 'onboarding' && spec.checklist && (
            <div className="p-5 rounded-xl bg-[#0a0e17] border border-[#232d42] space-y-3">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-slate-300">
                  Verification Checkpoint Checklist
                </span>
                <span className="text-[#00f2ff] tabular-nums">
                  {checkedTasks.length} / {spec.checklist.length} confirmed
                </span>
              </div>
              <div className="space-y-2">
                {spec.checklist.map((item, idx) => {
                  const done = checkedTasks.includes(idx);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleTask(idx)}
                      className={`w-full p-3 rounded-lg border text-left text-xs flex items-center justify-between gap-3 transition-colors ${
                        done
                          ? 'bg-[#00ffa3]/10 border-[#00ffa3]/35 text-white'
                          : 'bg-[#0f131c] border-[#232d42] text-slate-300 hover:border-[#00f2ff]/40'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {done ? (
                          <CheckCircle2 className="w-4 h-4 text-[#00ffa3] shrink-0" />
                        ) : (
                          <Lock className="w-4 h-4 text-slate-500 shrink-0" />
                        )}
                        <span>{item}</span>
                      </span>
                      <span
                        className={`font-mono text-[10px] shrink-0 ${
                          done ? 'text-[#00ffa3]' : 'text-slate-500'
                        }`}
                      >
                        {done ? 'VERIFIED' : 'PENDING'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Telemetry & Execution Stream */}
          <div className="p-5 rounded-xl bg-[#0a0e17] border border-[#232d42] space-y-2.5">
            <div className="font-mono text-xs text-slate-400 pb-1">
              Execution Stream
            </div>
            {spec.logs.map((line) => (
              <div
                key={line}
                className="font-mono text-xs text-slate-200 p-2.5 rounded-lg bg-[#0f131c]/80 border border-[#232d42]/60"
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
