import React, { useState, useEffect, useCallback } from 'react';
import { ChevronDown, ChevronUp, RefreshCw, Sparkles } from 'lucide-react';
import { DeficitGap, ProduceCode, SupplyMatch, TokenUsage } from '../../lib/contracts';
import { recordLiveGeminiTelemetry } from '../../lib/telemetry/sessionTelemetry';
import {
  GeminiEngineStatusPill,
  GeminiProgressSteps,
} from '../shared/GeminiProgressSteps';
import {
  getActiveScenario,
  nextSimulationRotationTick,
} from '../../lib/simulation/scenarioEngine';

interface StrategistCardProps {
  selectedDate: string;
  selectedProduce: ProduceCode;
  gaps: DeficitGap[];
  matches: SupplyMatch[];
}

interface StrategyState {
  recommendation: string;
  modelId: string;
  executionMode: 'Live Gemini API' | 'Simulated (No API Key)';
  latencyMs?: number;
  tokenUsage?: TokenUsage;
  generatedAt: string;
}

function buildLocalFallbackStrategy(
  selectedDate: string,
  selectedProduce: ProduceCode,
  gaps: DeficitGap[],
  matches: SupplyMatch[]
): StrategyState {
  const gap = gaps.find((g) => g.produce === selectedProduce) || gaps[0];
  const topMatch = matches[0];
  const activeScenario = getActiveScenario();
  const tick = nextSimulationRotationTick();

  if (
    gap &&
    gap.storeName === activeScenario.storeName &&
    gap.produce === activeScenario.produce &&
    activeScenario.strategyVariants.length > 0
  ) {
    const rec =
      activeScenario.strategyVariants[tick % activeScenario.strategyVariants.length];
    return {
      recommendation: rec,
      modelId: 'gemini-2.5-flash',
      executionMode: 'Simulated (No API Key)',
      latencyMs: 135,
      generatedAt: new Date().toISOString(),
    };
  }

  if (!gap || !topMatch) {
    return {
      recommendation: `No immediate ${selectedProduce} deficit detected for ${selectedDate}. Continue monitoring nearby Chenab grower harvests before scheduling dispatches.`,
      modelId: 'gemini-2.5-flash',
      executionMode: 'Simulated (No API Key)',
      latencyMs: 95,
      generatedAt: new Date().toISOString(),
    };
  }

  const availableKg = Math.round(topMatch.listing.availableG / 1000);
  const dispatchKg = Math.min(gap.gapKg, availableKg);
  const askPkr = Math.round(topMatch.listing.askPaisaKg / 100);
  const targetPkr = Math.max(50, askPkr - 10);

  return {
    recommendation:
      tick % 2 === 0
        ? `Prioritize ${dispatchKg} kg of ${topMatch.listing.produce} from ${topMatch.listing.growerName || 'Bibi Fatima · Chenab Community Garden'} (${topMatch.distanceKm.toFixed(1)} km away) to ${gap.storeName} to resolve ${Math.round((dispatchKg / Math.max(1, gap.gapKg)) * 100)}% of the ${gap.gapKg} kg ${gap.dayOfWeek} shortfall. Negotiate near PKR ${targetPkr}/kg for direct afternoon pickup and keep ${Math.max(0, availableKg - dispatchKg)} kg open for neighboring corner stores.`
        : `Direct transfer alert (${selectedDate}): locking ${dispatchKg} kg from ${topMatch.listing.growerName || 'Bibi Fatima'} near PKR ${targetPkr}/kg fills ${gap.storeName}'s immediate gap over ${topMatch.distanceKm.toFixed(1)} km while trimming mandi spoilage.`,
    modelId: 'gemini-2.5-flash',
    executionMode: 'Simulated (No API Key)',
    latencyMs: 120,
    generatedAt: new Date().toISOString(),
  };
}

export function StrategistCard({
  selectedDate,
  selectedProduce,
  gaps,
  matches,
}: StrategistCardProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [progressStep, setProgressStep] = useState(1);
  const [strategy, setStrategy] = useState<StrategyState>(() =>
    buildLocalFallbackStrategy(selectedDate, selectedProduce, gaps, matches)
  );

  useEffect(() => {
    if (!isLoading) {
      setProgressStep(1);
      return;
    }
    setProgressStep(1);
    const t2 = setTimeout(() => setProgressStep(2), 220);
    const t3 = setTimeout(() => setProgressStep(3), 450);
    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isLoading]);

  const fetchStrategy = useCallback(async (withVisualStaging: boolean = false) => {
    setIsLoading(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3200);
    const minDelay = withVisualStaging
      ? new Promise<void>((resolve) => setTimeout(resolve, 680))
      : Promise.resolve();

    try {
      const [res] = await Promise.all([
        fetch('/api/market/strategy', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            date: selectedDate,
            produce: selectedProduce,
            gaps,
            matches,
          }),
          signal: controller.signal,
        }),
        minDelay,
      ]);

      if (res.ok) {
        const json = await res.json().catch(() => null);
        if (json?.data?.recommendation) {
          const isLiveApi = json.data.executionMode === 'Live Gemini API';
          if (isLiveApi) {
            const liveData: StrategyState = {
              ...json.data,
              executionMode: 'Live Gemini API',
            };
            setStrategy(liveData);
            recordLiveGeminiTelemetry('strategy', liveData);
            return;
          }
        }
      }
      setStrategy(buildLocalFallbackStrategy(selectedDate, selectedProduce, gaps, matches));
    } catch {
      await minDelay;
      setStrategy(buildLocalFallbackStrategy(selectedDate, selectedProduce, gaps, matches));
    } finally {
      clearTimeout(timeoutId);
      setIsLoading(false);
    }
  }, [selectedDate, selectedProduce, gaps, matches]);

  useEffect(() => {
    fetchStrategy(false);
  }, [selectedDate, selectedProduce, gaps.length, matches.length]);

  const isLive = strategy.executionMode === 'Live Gemini API';

  return (
    <section
      aria-label="Gemini Supply Chain Strategist"
      className="bg-white rounded-xl border border-stone-200 shadow-xs overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 bg-stone-50/80 border-b border-stone-200/80">
        <button
          type="button"
          onClick={() => setIsCollapsed((prev) => !prev)}
          className="flex items-center gap-2 text-left min-w-0 min-h-[40px] cursor-pointer focus-visible:ring-2 focus-visible:ring-stone-900 rounded-md px-1"
          aria-expanded={!isCollapsed}
        >
          <Sparkles className="w-4 h-4 text-emerald-800 shrink-0" />
          <div className="min-w-0 space-y-1">
            <h3 className="text-xs font-bold text-stone-900">
              Gemini Supply Chain Strategist
            </h3>
            <GeminiEngineStatusPill
              isLive={isLive}
              modelId={strategy.modelId}
              latencyMs={strategy.latencyMs}
              totalTokens={strategy.tokenUsage?.totalTokens}
            />
          </div>
          {isCollapsed ? (
            <ChevronDown className="w-4 h-4 text-stone-500 shrink-0 ml-1" />
          ) : (
            <ChevronUp className="w-4 h-4 text-stone-500 shrink-0 ml-1" />
          )}
        </button>

        <button
          type="button"
          onClick={() => fetchStrategy(true)}
          disabled={isLoading}
          className="inline-flex items-center gap-1.5 px-3 min-h-[44px] sm:min-h-[36px] rounded-lg border border-stone-300 bg-white hover:bg-stone-100 text-[11px] font-semibold text-stone-800 transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0 focus-visible:ring-2 focus-visible:ring-stone-900"
        >
          <RefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} />
          <span>{isLoading ? 'Synthesizing...' : 'Refresh AI Strategy'}</span>
        </button>
      </div>

      {!isCollapsed && (
        <div className="p-4 space-y-2">
          {isLoading ? (
            <GeminiProgressSteps activeStep={progressStep} compact />
          ) : (
            <p className="text-xs text-stone-800 leading-relaxed">
              {strategy.recommendation}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
