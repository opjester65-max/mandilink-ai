import React from 'react';
import { CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { GEMINI_PROGRESS_STEPS } from '../../lib/simulation/scenarioEngine';

export function GeminiProgressSteps({
  activeStep,
  compact = false,
  className = '',
}: {
  activeStep: number; // 1 | 2 | 3
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Gemini AI processing stages"
      className={`rounded-xl border border-emerald-200 bg-emerald-50/60 ${
        compact ? 'p-3 space-y-2' : 'p-4 space-y-2.5'
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2 text-xs font-bold text-emerald-950">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
          <span>Gemini 2.5 Flash Pipeline</span>
        </span>
        <span className="font-mono tabular-nums text-[11px] text-emerald-800">
          Step {Math.min(3, Math.max(1, activeStep))} / 3
        </span>
      </div>

      <ol className="space-y-1.5">
        {GEMINI_PROGRESS_STEPS.map((item) => {
          const isDone = activeStep > item.step;
          const isCurrent = activeStep === item.step;
          return (
            <li
              key={item.step}
              className={`flex items-start gap-2 rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
                isCurrent
                  ? 'bg-white border border-emerald-300 text-stone-900 shadow-2xs'
                  : isDone
                  ? 'text-emerald-900'
                  : 'text-stone-500'
              }`}
            >
              {isDone ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
              ) : isCurrent ? (
                <Loader2 className="w-3.5 h-3.5 text-emerald-700 animate-spin shrink-0 mt-0.5" />
              ) : (
                <span className="w-3.5 h-3.5 rounded-full border border-stone-300 inline-flex items-center justify-center text-[9px] font-mono shrink-0 mt-0.5">
                  {item.step}
                </span>
              )}
              <div className="min-w-0">
                <p className="font-semibold leading-snug text-[11px]">{item.label}</p>
                {!compact && (
                  <p className="text-[10px] text-stone-500 leading-snug">{item.detail}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function GeminiEngineStatusPill({
  isLive,
  modelId = 'gemini-2.5-flash',
  latencyMs,
  totalTokens,
  className = '',
}: {
  isLive: boolean;
  modelId?: string;
  latencyMs?: number;
  totalTokens?: number;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border tabular-nums whitespace-nowrap ${
        isLive
          ? 'bg-emerald-100 text-emerald-950 border-emerald-300'
          : 'bg-blue-50 text-blue-950 border-blue-200'
      } ${className}`}
    >
      <Sparkles className={`w-3 h-3 shrink-0 ${isLive ? 'text-emerald-700' : 'text-blue-700'}`} />
      <span>
        {modelId === 'gemini-2.5-flash' ? 'Gemini 2.5 Flash' : modelId} •{' '}
        {isLive ? 'Live' : 'Studio Engine'}
      </span>
      {isLive && typeof latencyMs === 'number' && latencyMs > 0 && (
        <span className="text-[10px] opacity-80">· {latencyMs} ms</span>
      )}
      {isLive && typeof totalTokens === 'number' && totalTokens > 0 && (
        <span className="text-[10px] opacity-80">· {totalTokens} tok</span>
      )}
    </span>
  );
}
