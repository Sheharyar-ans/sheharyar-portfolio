import React from 'react';
import { Workflow, BrainCircuit, LineChart, CheckCircle2, AlertTriangle, ArrowRight, Sparkles } from 'lucide-react';
import { SystemsLabLevel } from '../../data/phase23GamesData';

export interface SystemsLabEvaluation {
  status: 'idle' | 'passed' | 'failed';
  results: Array<{ label: string; passed: boolean; actual: any; expected: any }>;
  message: string;
}

interface SystemsLabCanvasProps {
  level: SystemsLabLevel;
  evaluation: SystemsLabEvaluation;
}

export const SystemsLabCanvas: React.FC<SystemsLabCanvasProps> = ({ level, evaluation }) => {
  const isPipeline = level.track === 'data_pipeline';
  const isAgent = level.track === 'agentic_ai';

  return (
    <div className="flex flex-col h-full bg-[#0a0a0f] rounded-xl border border-brand-border/80 overflow-hidden">
      {/* Header */}
      <div className="px-4 py-2.5 bg-surface-2/80 border-b border-brand-border/60 flex items-center justify-between text-[11px] font-mono">
        <div className="flex items-center gap-2 text-white font-bold">
          {isPipeline ? (
            <Workflow size={14} className="text-cyan-400" />
          ) : isAgent ? (
            <BrainCircuit size={14} className="text-purple-400" />
          ) : (
            <LineChart size={14} className="text-emerald-400" />
          )}
          <span>
            {isPipeline
              ? 'ETL PIPELINE ARCHITECTURE'
              : isAgent
              ? 'AGENTIC AI EXECUTION GRAPH'
              : 'DATA SCIENCE & ML LAB'}
          </span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-brand-muted uppercase">
          {level.difficulty}
        </span>
      </div>

      {/* Visual Node Flow Diagram */}
      <div className="p-4 border-b border-brand-border/50 bg-[#07070b]">
        <div className="text-[10px] font-mono text-brand-muted uppercase mb-3 flex items-center gap-1.5">
          <Sparkles size={11} className="text-accent" />
          <span>LIVE SYSTEM TOPOLOGY</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          {level.nodes.map((node, idx) => {
            const activeColor =
              evaluation.status === 'passed'
                ? 'border-emerald-500/60 bg-emerald-500/10 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.2)]'
                : evaluation.status === 'failed'
                ? 'border-rose-500/50 bg-rose-500/10 text-rose-300'
                : 'border-white/15 bg-surface-1 text-zinc-200';
            return (
              <React.Fragment key={node}>
                <div className={`px-2.5 py-2 rounded-lg border font-mono text-[10px] font-bold text-center flex-1 min-w-[85px] transition-all ${activeColor}`}>
                  <div className="text-[9px] opacity-60 mb-0.5">NODE 0{idx + 1}</div>
                  <div>{node}</div>
                </div>
                {idx < level.nodes.length - 1 && (
                  <ArrowRight
                    size={13}
                    className={
                      evaluation.status === 'passed'
                        ? 'text-emerald-400 shrink-0'
                        : 'text-zinc-600 shrink-0'
                    }
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Test Assertions & Trace */}
      <div className="flex-1 p-4 flex flex-col justify-between bg-[#08080c] space-y-3 overflow-y-auto">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-wider text-brand-muted">
            EXECUTION TRACE & ASSERTIONS
          </span>
          {evaluation.status === 'passed' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold border border-emerald-500/40">
              <CheckCircle2 size={11} /> ALL TESTS PASSED
            </span>
          )}
          {evaluation.status === 'failed' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 font-mono text-[10px] font-bold border border-rose-500/40">
              <AlertTriangle size={11} /> ASSERTION FAILED
            </span>
          )}
        </div>

        {evaluation.status === 'idle' ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-4 rounded-xl border border-dashed border-white/10 bg-white/[0.01]">
            <p className="text-xs font-mono text-brand-secondary">
              Write your solution on the left and press <strong className="text-accent">Run Pipeline</strong> to test all nodes.
            </p>
            <p className="text-[11px] font-mono text-brand-muted mt-1">
              {level.testCases.length} deterministic verification cases queued
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {evaluation.results.map((r, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl border font-mono text-[11px] space-y-1 ${
                  r.passed
                    ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
                    : 'bg-rose-950/25 border-rose-500/30 text-rose-200'
                }`}
              >
                <div className="flex items-center justify-between font-bold">
                  <span>{r.label}</span>
                  <span>{r.passed ? 'PASS' : 'FAIL'}</span>
                </div>
                <div className="text-[10px] opacity-80 break-all">
                  Expected: {JSON.stringify(r.expected)}
                </div>
                <div className="text-[10px] opacity-90 break-all">
                  Received: {JSON.stringify(r.actual)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
