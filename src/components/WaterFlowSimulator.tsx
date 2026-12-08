import { useState } from 'react';
import { Power, ShieldAlert, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import type { Language } from '../data/flovixData';

interface WaterFlowSimulatorProps {
  lang: Language;
  onChooseModel: (modelSelectValue: string) => void;
}

export function WaterFlowSimulator({
  lang,
  onChooseModel,
}: WaterFlowSimulatorProps) {
  const [simModel, setSimModel] = useState<'model-1' | 'model-2'>('model-2');
  const [tankLevel, setTankLevel] = useState<number>(28);
  const [sumpLevel, setSumpLevel] = useState<number>(62);
  const [manualBypass, setManualBypass] = useState<boolean>(false);

  // Realistic relay hysteresis thresholds
  const sumpHasWater = sumpLevel >= 20;
  const sumpNeedsRefill = sumpLevel <= 30;
  const tankNeedsRefill = tankLevel < 90;

  // Stage 1 (Model 2 only): Borewell fills sump when sump is low (< 85% once low, simplified to <= 35% auto trigger or filling)
  const borewellRunning =
    simModel === 'model-2' && !manualBypass && sumpLevel < 85 && sumpNeedsRefill;

  // Stage 2: Sump pump fills overhead tank when tank < 90% and sump has safe water
  const sumpPumpRunning = manualBypass
    ? true
    : tankNeedsRefill && sumpHasWater;

  // Dry-run protection active when tank needs water, auto mode is on, and sump is empty
  const dryRunCutoff = !manualBypass && tankNeedsRefill && !sumpHasWater;

  const applyPreset = (preset: 'morning' | 'dryrun' | 'full') => {
    setManualBypass(false);
    if (preset === 'morning') {
      setTankLevel(25);
      setSumpLevel(simModel === 'model-2' ? 28 : 65);
    } else if (preset === 'dryrun') {
      setTankLevel(20);
      setSumpLevel(10);
    } else {
      setTankLevel(96);
      setSumpLevel(92);
    }
  };

  // Determine plain-language status message
  const getStatusMessage = () => {
    if (manualBypass) {
      return lang === 'en'
        ? 'Manual Bypass Switch ON: Sump motor runs directly via Polymech toggle switch.'
        : 'ಮ್ಯಾನುಯಲ್ ಬೈಪಾಸ್ ಸ್ವಿಚ್ ಆನ್ ಆಗಿದೆ: Polymech ಸ್ವಿಚ್ ಮೂಲಕ ಮೋಟಾರ್ ನೇರವಾಗಿ ಚಾಲನೆಯಲ್ಲಿದೆ.';
    }
    if (dryRunCutoff && simModel === 'model-1') {
      return lang === 'en'
        ? 'Sump Dry-Run Protection Active: Sump is below 20%, so the 24V relay automatically cuts off the motor to prevent coil burnout.'
        : 'ಸಂಪ್ ಡ್ರೈ-ರನ್ ಪ್ರೊಟೆಕ್ಷನ್ ಆಕ್ಟಿವ್: ಸಂಪ್‌ನಲ್ಲಿ ನೀರು 20% ಗಿಂತ ಕಡಿಮೆ ಇರುವುದರಿಂದ ಮೋಟಾರ್ ಸುಡದಂತೆ ರಿಲೇ ಆಟೋಮ್ಯಾಟಿಕ್ ಆಫ್ ಮಾಡಿದೆ.';
    }
    if (dryRunCutoff && simModel === 'model-2') {
      return lang === 'en'
        ? 'Stage 1 Active + Dry-Run Safe: Sump motor is locked OFF while Borewell automatically refills the empty sump.'
        : 'ಹಂತ 1 ಆಕ್ಟಿವ್ + ಡ್ರೈ-ರನ್ ಸುರಕ್ಷತೆ: ಸಂಪ್ ಖಾಲಿಯಾಗಿರುವುದರಿಂದ ಸಂಪ್ ಮೋಟಾರ್ ಆಫ್ ಆಗಿದ್ದು, ಬೋರ್‌ವೆಲ್ ಆಟೋಮ್ಯಾಟಿಕ್ ಸಂಪ್ ತುಂಬಿಸುತ್ತಿದೆ.';
    }
    if (borewellRunning && sumpPumpRunning) {
      return lang === 'en'
        ? 'Full 2-Stage Automation Active: Borewell is refilling the Sump while the Sump Motor pumps water to the Overhead Tank.'
        : '2-ಹಂತದ ಆಟೋಮೇಷನ್ ಚಾಲನೆಯಲ್ಲಿದೆ: ಬೋರ್‌ವೆಲ್ ಸಂಪ್ ತುಂಬಿಸುತ್ತಿದೆ ಮತ್ತು ಸಂಪ್ ಮೋಟಾರ್ ಮೇಲಿನ ಟ್ಯಾಂಕ್ ತುಂಬಿಸುತ್ತಿದೆ.';
    }
    if (sumpPumpRunning) {
      return lang === 'en'
        ? 'Auto Fill Active: Overhead tank float switch triggered 24V plug-in relay — Sump Motor is filling the tank.'
        : 'ಆಟೋ ಫಿಲ್ ಚಾಲನೆಯಲ್ಲಿದೆ: ಮೇಲಿನ ಟ್ಯಾಂಕ್ ಫ್ಲೋಟ್ ಸ್ವಿಚ್ 24V ರಿಲೇ ಆನ್ ಮಾಡಿದೆ — ಸಂಪ್ ಮೋಟಾರ್ ಟ್ಯಾಂಕ್ ತುಂಬಿಸುತ್ತಿದೆ.';
    }
    return lang === 'en'
      ? 'Tank Full Standby: Overhead float switch reached 90%+ cut-off. All motors automatically stopped — zero water overflow.'
      : 'ಟ್ಯಾಂಕ್ ತುಂಬಿದೆ (ಸ್ಟ್ಯಾಂಡ್‌ಬೈ): ಮೇಲಿನ ಫ್ಲೋಟ್ ಸ್ವಿಚ್ 90%+ ತಲುಪಿದೆ. ಎಲ್ಲಾ ಮೋಟಾರ್‌ಗಳು ಆಟೋಮ್ಯಾಟಿಕ್ ಆಫ್ ಆಗಿವೆ — ನೀರು ಪೋಲಾಗುವುದಿಲ್ಲ.';
  };

  return (
    <section
      id="simulator"
      className="bg-slate-900 text-slate-100 border-y border-slate-800"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wide text-sky-400 mb-2">
              {lang === 'en'
                ? 'Interactive 24V DC Relay & Dry-Run Demonstration'
                : 'ಇಂಟರಾಕ್ಟಿವ್ 24V DC ರಿಲೇ ಮತ್ತು ಡ್ರೈ-ರನ್ ಡೆಮೊ'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {lang === 'en'
                ? 'Test How FLOVIX Protects Your Motors Automatically'
                : 'FLOVIX ನಿಮ್ಮ ಮೋಟಾರ್ ಅನ್ನು ಹೇಗೆ ಸುರಕ್ಷಿತವಾಗಿ ನಡೆಸುತ್ತದೆ ಎಂದು ಪರೀಕ್ಷಿಸಿ'}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-300">
              {lang === 'en'
                ? 'Adjust the Overhead Tank and Sump water levels below to see the 24V float switches, plug-in relay, and dry-run protection respond live.'
                : 'ಕೆಳಗಿನ ಮೇಲಿನ ಟ್ಯಾಂಕ್ ಮತ್ತು ಸಂಪ್ ನೀರಿನ ಮಟ್ಟವನ್ನು ಬದಲಾಯಿಸಿ 24V ಫ್ಲೋಟ್ ಸ್ವಿಚ್, ಪ್ಲಗ್-ಇನ್ ರಿಲೇ ಮತ್ತು ಡ್ರೈ-ರನ್ ಸುರಕ್ಷತೆಯನ್ನು ಲೈವ್ ಆಗಿ ನೋಡಿ.'}
            </p>
          </div>

          {/* Model Segmented Control */}
          <div
            role="tablist"
            aria-label="Select controller model to simulate"
            className="inline-flex items-center p-1 bg-slate-800 border border-slate-700 rounded-lg self-start lg:self-auto shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={simModel === 'model-1'}
              onClick={() => setSimModel('model-1')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                simModel === 'model-1'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {lang === 'en' ? 'Model 1 · Sump to Tank' : 'ಮಾಡೆಲ್ 1 · ಸಂಪ್ → ಟ್ಯಾಂಕ್'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={simModel === 'model-2'}
              onClick={() => setSimModel('model-2')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                simModel === 'model-2'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {lang === 'en'
                ? 'Model 2 · Borewell + Sump + Tank'
                : 'ಮಾಡೆಲ್ 2 · ಬೋರ್‌ವೆಲ್ + ಸಂಪ್ + ಟ್ಯಾಂಕ್'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 cols: Visual Plumbing & Relay Schematic */}
          <div className="lg:col-span-7 bg-slate-950/70 border border-slate-800 rounded-xl p-5 sm:p-6 flex flex-col justify-between">
            {/* Simulated FLOVIX Panel Indicator Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-800">
              <div className="flex items-center gap-5 flex-wrap">
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span
                    className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                    aria-hidden="true"
                  />
                  <span className="text-slate-200">24V DC ON</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      sumpHasWater
                        ? 'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]'
                        : 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-slate-200">
                    {sumpHasWater
                      ? lang === 'en'
                        ? 'SUMP OK'
                        : 'ಸಂಪ್ ನೀರಿದೆ'
                      : lang === 'en'
                        ? 'SUMP EMPTY'
                        : 'ಸಂಪ್ ಖಾಲಿ'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      sumpPumpRunning
                        ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]'
                        : 'bg-slate-600'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-slate-200">
                    {sumpPumpRunning
                      ? lang === 'en'
                        ? 'SUMP MOTOR: ON'
                        : 'ಸಂಪ್ ಮೋಟಾರ್: ಆನ್'
                      : lang === 'en'
                        ? 'SUMP MOTOR: OFF'
                        : 'ಸಂಪ್ ಮೋಟಾರ್: ಆಫ್'}
                  </span>
                </div>
                {simModel === 'model-2' && (
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        borewellRunning
                          ? 'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]'
                          : 'bg-slate-600'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="text-slate-200">
                      {borewellRunning
                        ? lang === 'en'
                          ? 'BOREWELL: ON'
                          : 'ಬೋರ್‌ವೆಲ್: ಆನ್'
                        : lang === 'en'
                          ? 'BOREWELL: OFF'
                          : 'ಬೋರ್‌ವೆಲ್: ಆಫ್'}
                    </span>
                  </div>
                )}
              </div>
              <span className="text-xs font-mono text-slate-400">
                {manualBypass ? 'MODE: MANUAL BYPASS' : 'MODE: AUTO 24V'}
              </span>
            </div>

            {/* Clean Architectural Tank & Sump Visual */}
            <div className="py-7 grid grid-cols-1 sm:grid-cols-3 gap-5 items-end">
              {/* Stage 1: Borewell or Municipal Supply */}
              <div className="flex flex-col items-center">
                <div className="w-full h-36 rounded-lg border border-slate-700 bg-slate-900 p-3 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>
                      {simModel === 'model-2'
                        ? lang === 'en'
                          ? 'BOREWELL'
                          : 'ಬೋರ್‌ವೆಲ್'
                        : lang === 'en'
                          ? 'SUPPLY'
                          : 'ನೀರಿನ ಮೂಲ'}
                    </span>
                    <span
                      className={
                        borewellRunning
                          ? 'text-sky-400 font-semibold'
                          : 'text-slate-500'
                      }
                    >
                      {simModel === 'model-2'
                        ? borewellRunning
                          ? 'ON'
                          : 'OFF'
                        : 'CITY'}
                    </span>
                  </div>
                  {/* Borewell casing visual */}
                  <div className="flex-1 flex items-center justify-center">
                    <div className="relative w-12 h-20 rounded-b-md border-x-2 border-b-2 border-slate-600 bg-slate-950 overflow-hidden flex items-end justify-center">
                      <div
                        className={`w-full transition-all duration-300 ${
                          borewellRunning ? 'h-full bg-sky-500/40' : 'h-1/2 bg-sky-900/40'
                        }`}
                      />
                      <div
                        className={`absolute inset-x-3 bottom-0 top-2 border-x border-dashed ${
                          borewellRunning ? 'border-sky-300' : 'border-slate-600'
                        }`}
                      />
                    </div>
                  </div>
                  <div className="text-[11px] text-center text-slate-400">
                    {simModel === 'model-2'
                      ? lang === 'en'
                        ? 'Stage 1 Auto Control'
                        : 'ಹಂತ 1 ಆಟೋ ಕಂಟ್ರೋಲ್'
                      : lang === 'en'
                        ? 'Corporation / Cauvery'
                        : 'ಕಾವೇರಿ / ಕಾರ್ಪೊರೇಷನ್'}
                  </div>
                </div>
              </div>

              {/* Underground Sump */}
              <div className="flex flex-col items-center">
                <div className="w-full h-36 rounded-lg border border-slate-700 bg-slate-900 p-3 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-300">
                      {lang === 'en' ? 'SUMP' : 'ಸಂಪ್'}
                    </span>
                    <span className="text-sky-300 tabular-nums font-semibold">
                      {sumpLevel}%
                    </span>
                  </div>
                  <div className="relative flex-1 my-2 rounded border border-slate-700 bg-slate-950 overflow-hidden">
                    <div
                      className={`absolute inset-x-0 bottom-0 transition-all duration-200 ${
                        sumpHasWater ? 'bg-sky-500/55' : 'bg-amber-500/45'
                      }`}
                      style={{ height: `${sumpLevel}%` }}
                    />
                    {/* 20% dry-run line */}
                    <div
                      className="absolute inset-x-0 border-t border-dashed border-amber-400/70"
                      style={{ bottom: '20%' }}
                    />
                    {/* Float Switch Indicator */}
                    <div
                      className="absolute right-2.5 w-3.5 h-3.5 rounded-sm bg-amber-400 border border-sky-900 transition-all duration-200"
                      style={{ bottom: `calc(${Math.max(8, sumpLevel - 6)}%)` }}
                      title="24V DC Sealed Float Switch"
                    />
                  </div>
                  <div className="text-[11px] text-center text-slate-400">
                    {sumpHasWater
                      ? lang === 'en'
                        ? '24V Float: Safe'
                        : '24V ಫ್ಲೋಟ್: ಸುರಕ್ಷಿತ'
                      : lang === 'en'
                        ? 'Dry-Run Cutoff (<20%)'
                        : 'ಡ್ರೈ-ರನ್ ಕಟ್-ಆಫ್ (<20%)'}
                  </div>
                </div>
              </div>

              {/* Overhead Tank */}
              <div className="flex flex-col items-center">
                <div className="w-full h-40 rounded-lg border border-slate-700 bg-slate-900 p-3 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-300">
                      {lang === 'en' ? 'OVERHEAD TANK' : 'ಮೇಲಿನ ಟ್ಯಾಂಕ್'}
                    </span>
                    <span className="text-emerald-300 tabular-nums font-semibold">
                      {tankLevel}%
                    </span>
                  </div>
                  <div className="relative flex-1 my-2 rounded border border-slate-700 bg-slate-950 overflow-hidden">
                    <div
                      className="absolute inset-x-0 bottom-0 bg-sky-400/60 transition-all duration-200"
                      style={{ height: `${tankLevel}%` }}
                    />
                    {/* 90% auto-stop line */}
                    <div
                      className="absolute inset-x-0 border-t border-dashed border-emerald-400/80"
                      style={{ bottom: '90%' }}
                    />
                    {/* Float Switch Indicator */}
                    <div
                      className="absolute right-2.5 w-3.5 h-3.5 rounded-sm bg-amber-400 border border-sky-900 transition-all duration-200"
                      style={{ bottom: `calc(${Math.max(8, tankLevel - 6)}%)` }}
                      title="24V DC Overhead Float Switch"
                    />
                  </div>
                  <div className="text-[11px] text-center text-slate-400">
                    {tankLevel >= 90
                      ? lang === 'en'
                        ? 'Auto-OFF Reached (90%+)'
                        : 'ಆಟೋ-ಆಫ್ ತಲುಪಿದೆ (90%+)'
                      : lang === 'en'
                        ? 'Calling Sump Motor'
                        : 'ಮೋಟಾರ್ ಆನ್ ಸಿಗ್ನಲ್'}
                  </div>
                </div>
              </div>
            </div>

            {/* Live Plain-Language Explanation */}
            <div
              className={`rounded-lg border p-4 flex items-start gap-3 ${
                dryRunCutoff
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-100'
                  : manualBypass
                    ? 'bg-sky-500/10 border-sky-500/30 text-sky-100'
                    : 'bg-slate-900 border-slate-800 text-slate-200'
              }`}
            >
              {dryRunCutoff ? (
                <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              ) : (
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              )}
              <p className="text-sm leading-relaxed">{getStatusMessage()}</p>
            </div>
          </div>

          {/* Right 5 cols: Interactive Controls */}
          <div className="lg:col-span-5 bg-slate-800/60 border border-slate-700/80 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <SlidersHorizontal className="w-4 h-4 text-sky-400" />
                  <span>
                    {lang === 'en' ? 'Simulate Water Levels' : 'ನೀರಿನ ಮಟ್ಟ ಪರೀಕ್ಷಿಸಿ'}
                  </span>
                </div>
                <span className="text-xs font-mono text-slate-400">24V FLOAT INPUTS</span>
              </div>

              {/* Overhead Tank Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label
                    htmlFor="sim-tank-slider"
                    className="text-sm font-medium text-slate-200"
                  >
                    {lang === 'en' ? 'Overhead Tank Level' : 'ಮೇಲಿನ ಟ್ಯಾಂಕ್ ನೀರಿನ ಮಟ್ಟ'}
                  </label>
                  <span className="text-sm font-mono tabular-nums font-semibold text-sky-300">
                    {tankLevel}%
                  </span>
                </div>
                <input
                  id="sim-tank-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={tankLevel}
                  onChange={(e) => setTankLevel(Number(e.target.value))}
                  className="w-full flovix-slider"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1.5">
                  <span>0% Empty</span>
                  <span>90% Auto-OFF</span>
                </div>
              </div>

              {/* Sump Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label
                    htmlFor="sim-sump-slider"
                    className="text-sm font-medium text-slate-200"
                  >
                    {lang === 'en' ? 'Underground Sump Level' : 'ಕೆಳಗಿನ ಸಂಪ್ ನೀರಿನ ಮಟ್ಟ'}
                  </label>
                  <span className="text-sm font-mono tabular-nums font-semibold text-sky-300">
                    {sumpLevel}%
                  </span>
                </div>
                <input
                  id="sim-sump-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={sumpLevel}
                  onChange={(e) => setSumpLevel(Number(e.target.value))}
                  className="w-full flovix-slider"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1.5">
                  <span>20% Dry-Run Cutoff</span>
                  <span>100% Full</span>
                </div>
              </div>

              {/* Manual Bypass Mechanical Toggle */}
              <div className="pt-4 border-t border-slate-700/80 flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-white">
                    {lang === 'en'
                      ? 'Polymech Manual Bypass Switch'
                      : 'Polymech ಮ್ಯಾನುಯಲ್ ಬೈಪಾಸ್ ಸ್ವಿಚ್'}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {lang === 'en'
                      ? 'Run motor directly during maintenance'
                      : 'ಮೆಂಟೇನೆನ್ಸ್ ಸಮಯದಲ್ಲಿ ನೇರವಾಗಿ ಮೋಟಾರ್ ನಡೆಸಿ'}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={manualBypass}
                  onClick={() => setManualBypass((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    manualBypass
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-slate-900 text-slate-200 border-slate-600 hover:border-slate-500'
                  }`}
                >
                  <Power className="w-3.5 h-3.5" />
                  <span>{manualBypass ? 'MANUAL' : 'AUTO'}</span>
                </button>
              </div>

              {/* Quick Scenarios */}
              <div className="pt-2">
                <p className="text-xs text-slate-400 mb-2.5">
                  {lang === 'en' ? 'Quick test scenarios:' : 'ತ್ವರಿತ ಪರೀಕ್ಷಾ ಸನ್ನಿವೇಶಗಳು:'}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => applyPreset('morning')}
                    className="px-3 py-1.5 text-xs font-medium rounded-md bg-slate-900 text-slate-200 border border-slate-700 hover:border-sky-500 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {lang === 'en' ? 'Low Tank Auto-ON' : 'ಟ್ಯಾಂಕ್ ಖಾಲಿ (ಆಟೋ ಆನ್)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset('dryrun')}
                    className="px-3 py-1.5 text-xs font-medium rounded-md bg-slate-900 text-slate-200 border border-slate-700 hover:border-amber-400 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {lang === 'en' ? 'Empty Sump Test' : 'ಸಂಪ್ ಖಾಲಿ ಪರೀಕ್ಷೆ'}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset('full')}
                    className="px-3 py-1.5 text-xs font-medium rounded-md bg-slate-900 text-slate-200 border border-slate-700 hover:border-emerald-400 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {lang === 'en' ? 'Tank Full Cutoff' : 'ಟ್ಯಾಂಕ್ ತುಂಬಿದಾಗ ಆಫ್'}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onChooseModel(
                  simModel === 'model-1'
                    ? 'Model 1: FLOVIX Sump-to-Tank'
                    : 'Model 2: FLOVIX Borewell + Sump + Tank Pro'
                )
              }
              className="w-full py-3 px-4 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {simModel === 'model-1'
                ? lang === 'en'
                  ? 'Book Model 1 (Sump-to-Tank) — ₹4,200 Installed'
                  : 'ಮಾಡೆಲ್ 1 ಬುಕ್ ಮಾಡಿ (ಇನ್‌ಸ್ಟಾಲೇಷನ್ ಸಹಿತ ₹4,200)'
                : lang === 'en'
                  ? 'Book Model 2 (Borewell + Sump + Tank) — ₹6,500 Installed'
                  : 'ಮಾಡೆಲ್ 2 ಬುಕ್ ಮಾಡಿ (ಇನ್‌ಸ್ಟಾಲೇಷನ್ ಸಹಿತ ₹6,500)'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
