import React from 'react';
import { Database, FileSpreadsheet, BarChart3, CheckCircle2, AlertTriangle, Sparkles } from 'lucide-react';
import { DataAnalyticsLevel } from '../../data/dataAnalyticsLevels';

export interface AnalyticsEvaluationResult {
  status: 'idle' | 'passed' | 'failed';
  scalarResult?: string | number;
  tableResult?: { columns: string[]; rows: Array<Record<string, string | number>> };
  message: string;
}

interface DataAnalyticsCanvasProps {
  level: DataAnalyticsLevel;
  evaluation: AnalyticsEvaluationResult;
}

export const DataAnalyticsCanvas: React.FC<DataAnalyticsCanvasProps> = ({ level, evaluation }) => {
  const isExcel = level.tool === 'excel';
  const isDax = level.tool === 'dax';
  const colLetters = level.table.columns.map((_, i) => String.fromCharCode(65 + i));

  // Optional mini bar chart for multi-row SQL results
  const chartData = React.useMemo(() => {
    if (!evaluation.tableResult || evaluation.tableResult.rows.length === 0) return [];
    const rows = evaluation.tableResult.rows;
    const cols = evaluation.tableResult.columns;
    const numCol =
      (level.chartColumn && cols.includes(level.chartColumn) ? level.chartColumn : null) ||
      cols.find((c) => typeof rows[0][c] === 'number');
    const labelCol = cols.find((c) => c !== numCol) || cols[0];
    if (!numCol) return [];
    const maxVal = Math.max(...rows.map((r) => Number(r[numCol]) || 0), 1);
    return rows.map((r) => ({
      label: String(r[labelCol] ?? ''),
      value: Number(r[numCol]) || 0,
      pct: Math.max(8, Math.round(((Number(r[numCol]) || 0) / maxVal) * 100))
    }));
  }, [evaluation.tableResult, level.chartColumn]);

  return (
    <div className="flex flex-col h-full bg-[#0a0a0f] rounded-xl border border-brand-border/80 overflow-hidden">
      {/* Header */}
      <div className="px-4 py-2.5 bg-surface-2/80 border-b border-brand-border/60 flex items-center justify-between text-[11px] font-mono">
        <div className="flex items-center gap-2 text-white font-bold">
          {isExcel ? (
            <FileSpreadsheet size={14} className="text-emerald-400" />
          ) : isDax ? (
            <BarChart3 size={14} className="text-accent" />
          ) : (
            <Database size={14} className="text-cyan-400" />
          )}
          <span>
            {isExcel
              ? `EXCEL SHEET: ${level.table.tableName.toUpperCase()}`
              : isDax
              ? `POWER BI TABLE: ${level.table.tableName}`
              : `SQL TABLE: ${level.table.tableName}`}
          </span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-brand-muted">
          {level.table.rows.length} ROWS
        </span>
      </div>

      {/* Live Dataset Grid */}
      <div className="p-3 overflow-x-auto border-b border-brand-border/50 bg-[#07070b]">
        <table className="w-full text-left border-collapse font-mono text-[11px]">
          <thead>
            {isExcel && (
              <tr className="bg-surface-2/90 text-emerald-400/90">
                <th className="p-1.5 border border-white/10 text-center w-7">#</th>
                {colLetters.map((letter) => (
                  <th key={letter} className="p-1.5 border border-white/10 text-center font-bold">
                    {letter}
                  </th>
                ))}
              </tr>
            )}
            <tr className="bg-surface-1 text-accent">
              {isExcel && <td className="p-1.5 border border-white/10 text-center text-brand-muted">1</td>}
              {level.table.columns.map((col) => (
                <th key={col} className="p-1.5 border border-white/10 font-bold whitespace-nowrap">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {level.table.rows.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-white/[0.03] text-zinc-300">
                {isExcel && (
                  <td className="p-1.5 border border-white/10 text-center text-brand-muted bg-surface-2/40">
                    {rIdx + 2}
                  </td>
                )}
                {level.table.columns.map((col) => (
                  <td key={col} className="p-1.5 border border-white/10 whitespace-nowrap">
                    {typeof row[col] === 'number' && (col === 'revenue' || col === 'mrr')
                      ? `$${row[col].toLocaleString()}`
                      : String(row[col])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Live Output / KPI / Visualization Panel */}
      <div className="flex-1 p-4 flex flex-col justify-between bg-[#08080c] space-y-3 overflow-y-auto">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-wider text-brand-muted flex items-center gap-1.5">
            <Sparkles size={12} className="text-accent" />
            <span>LIVE EXECUTION OUTPUT</span>
          </span>
          {evaluation.status === 'passed' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold border border-emerald-500/40">
              <CheckCircle2 size={11} /> MISSION CLEARED
            </span>
          )}
          {evaluation.status === 'failed' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 font-mono text-[10px] font-bold border border-rose-500/40">
              <AlertTriangle size={11} /> CHECK OUTPUT
            </span>
          )}
        </div>

        {evaluation.status === 'idle' ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-4 rounded-xl border border-dashed border-white/10 bg-white/[0.01]">
            <p className="text-xs font-mono text-brand-secondary">
              Write your {level.tool.toUpperCase()} solution on the left and press <strong className="text-accent">Run Query</strong>.
            </p>
            <p className="text-[11px] font-mono text-brand-muted mt-1">
              Target: {level.expectedValue !== undefined ? `Expected KPI = ${level.expectedValue}` : `${level.expectedRows?.length || 0} matching rows`}
            </p>
          </div>
        ) : evaluation.scalarResult !== undefined ? (
          <div className="p-5 rounded-xl bg-surface-1 border border-accent/30 flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-mono text-brand-muted uppercase tracking-widest mb-1">
              {isDax ? 'POWER BI MEASURE OUTPUT' : 'FORMULA CELL RESULT'}
            </span>
            <div className="text-3xl font-heading font-black text-accent">
              {String(evaluation.scalarResult)}
            </div>
            {level.expectedValue !== undefined && (
              <span className="text-[11px] font-mono text-brand-secondary mt-2">
                Expected: {String(level.expectedValue)}
              </span>
            )}
          </div>
        ) : evaluation.tableResult ? (
          <div className="space-y-3">
            <div className="overflow-x-auto rounded-lg border border-white/10">
              <table className="w-full text-left border-collapse font-mono text-[11px]">
                <thead>
                  <tr className="bg-surface-2 text-cyan-400">
                    {evaluation.tableResult.columns.map((c) => (
                      <th key={c} className="p-1.5 border-b border-white/10 font-bold">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {evaluation.tableResult.rows.map((r, i) => (
                    <tr key={i} className="text-white border-b border-white/5 last:border-0">
                      {evaluation.tableResult?.columns.map((c) => (
                        <td key={c} className="p-1.5">
                          {String(r[c] ?? '')}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {chartData.length > 0 && (
              <div className="p-3 rounded-lg bg-surface-1 border border-white/10 space-y-2">
                <div className="text-[10px] font-mono text-brand-muted uppercase">
                  AUTO-VISUALIZATION
                </div>
                {chartData.map((bar) => (
                  <div key={bar.label} className="space-y-0.5 font-mono text-[10px]">
                    <div className="flex justify-between text-zinc-300">
                      <span>{bar.label}</span>
                      <span className="text-accent font-bold">{bar.value.toLocaleString()}</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-accent transition-all duration-500"
                        style={{ width: `${bar.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/30 text-xs font-mono text-rose-300">
            {evaluation.message}
          </div>
        )}
      </div>
    </div>
  );
};
