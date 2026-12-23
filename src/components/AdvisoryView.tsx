import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  BookmarkCheck,
  CalendarCheck2,
  Check,
  Leaf,
  MessageSquarePlus,
  Search,
  ShieldAlert,
} from 'lucide-react';
import { CropAdvisory, IssueType, SprayLogEntry, UserAccount } from '../types';
import { addDaysISO, formatReadableDate } from '../utils/storage';

interface AdvisoryViewProps {
  advisories: CropAdvisory[];
  selectedId: string | null;
  onSelectId: (id: string) => void;
  currentUser: UserAccount | null;
  savedIds: string[];
  onToggleSave: (advisoryId: string) => void;
  onLogSpray: (entry: SprayLogEntry) => void;
  onAskAboutCrop: (crop: string, subject: string) => void;
  onRequireAuth: () => void;
}

const ISSUE_FILTERS: ('All' | IssueType)[] = [
  'All',
  'Insect Pest',
  'Fungal Disease',
  'Viral Vector',
  'Bacterial Disease',
];

export function AdvisoryView({
  advisories,
  selectedId,
  onSelectId,
  currentUser,
  savedIds,
  onToggleSave,
  onLogSpray,
  onAskAboutCrop,
  onRequireAuth,
}: AdvisoryViewProps) {
  const [cropFilter, setCropFilter] = useState<string>('All');
  const [issueFilter, setIssueFilter] = useState<'All' | IssueType>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'both' | 'organic' | 'chemical'>('both');

  // Interactive dosage calculator state
  const [calcMode, setCalcMode] = useState<'tank' | 'area'>('tank');
  const [tankLiters, setTankLiters] = useState<string>('15');
  const [areaAcres, setAreaAcres] = useState<string>('1');
  const [sprayDate, setSprayDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [logNotice, setLogNotice] = useState<string>('');

  const crops = useMemo(
    () => ['All', ...Array.from(new Set(advisories.map((a) => a.crop))).sort()],
    [advisories]
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return advisories.filter((a) => {
      if (cropFilter !== 'All' && a.crop !== cropFilter) return false;
      if (issueFilter !== 'All' && a.issueType !== issueFilter) return false;
      if (!q) return true;
      return (
        a.crop.toLowerCase().includes(q) ||
        a.pestOrDisease.toLowerCase().includes(q) ||
        a.chemicalTreatment.toLowerCase().includes(q) ||
        a.organicAlternative.toLowerCase().includes(q) ||
        a.symptoms.toLowerCase().includes(q)
      );
    });
  }, [advisories, cropFilter, issueFilter, searchQuery]);

  const activeAdvisory = useMemo(() => {
    if (selectedId) {
      const exact = advisories.find((a) => a.id === selectedId);
      if (exact) return exact;
    }
    return filtered[0] || advisories[0] || null;
  }, [advisories, filtered, selectedId]);

  useEffect(() => {
    setLogNotice('');
  }, [activeAdvisory?.id]);

  const calculatedDosage = useMemo(() => {
    if (!activeAdvisory) return { totalProduct: 0, totalWater: 0, unit: 'mL' };
    if (calcMode === 'tank') {
      const liters = Math.max(1, parseFloat(tankLiters) || 15);
      return {
        totalWater: liters,
        totalProduct: Number((activeAdvisory.dosagePerLiter * liters).toFixed(2)),
        unit: activeAdvisory.dosageUnit,
      };
    }
    const acres = Math.max(0.1, parseFloat(areaAcres) || 1);
    const totalWater = Math.round(activeAdvisory.waterPerAcreLiters * acres);
    return {
      totalWater,
      totalProduct: Number((activeAdvisory.dosagePerLiter * totalWater).toFixed(2)),
      unit: activeAdvisory.dosageUnit,
    };
  }, [activeAdvisory, calcMode, tankLiters, areaAcres]);

  const safeHarvestDate = activeAdvisory
    ? addDaysISO(sprayDate, activeAdvisory.waitingPeriodDays)
    : '';

  const isSaved = activeAdvisory ? savedIds.includes(activeAdvisory.id) : false;

  const handleRecordSpray = (type: 'Chemical' | 'Organic') => {
    if (!activeAdvisory) return;
    if (!currentUser) {
      onRequireAuth();
      return;
    }
    const waitDays = type === 'Chemical' ? activeAdvisory.waitingPeriodDays : 0;
    const entry: SprayLogEntry = {
      id: `log-${Date.now()}`,
      userId: currentUser.id,
      advisoryId: activeAdvisory.id,
      crop: activeAdvisory.crop,
      pestOrDisease: activeAdvisory.pestOrDisease,
      treatmentUsed:
        type === 'Chemical'
          ? activeAdvisory.chemicalTreatment
          : activeAdvisory.organicAlternative,
      treatmentType: type,
      dateApplied: sprayDate,
      areaAcres: Math.max(0.1, parseFloat(areaAcres) || 1),
      waitingPeriodDays: waitDays,
      safeHarvestDate: addDaysISO(sprayDate, waitDays),
      notes: `Logged from advisory tool (${type} option).`,
    };
    onLogSpray(entry);
    setLogNotice(
      type === 'Chemical'
        ? `Logged chemical spray. Safe harvest date: ${formatReadableDate(entry.safeHarvestDate)}.`
        : 'Logged organic application. Zero chemical waiting period required.'
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 lg:py-12">
      {/* Page Heading */}
      <div className="max-w-2xl mb-8">
        <p className="text-xs font-medium text-ink-muted">Crop Protection Reference</p>
        <h1 className="text-3xl sm:text-4xl font-medium text-ink mt-1.5">
          Pesticide Usage Advisory
        </h1>
        <p className="text-base text-ink-secondary mt-3 leading-relaxed">
          Select a crop and pest or disease to compare recommended chemical treatments, exact
          dosage, safety precautions, harvest waiting period, and organic alternatives.
        </p>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-surface border border-border rounded-xl p-5 mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-5 relative">
            <Search
              className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search crop, pest, symptom, or organic remedy..."
              aria-label="Search crop advisories"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-canvas text-sm text-ink focus:bg-surface"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={cropFilter}
              onChange={(e) => setCropFilter(e.target.value)}
              aria-label="Filter by crop"
              className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-canvas text-sm text-ink focus:bg-surface"
            >
              {crops.map((crop) => (
                <option key={crop} value={crop}>
                  {crop === 'All' ? 'All Crops' : crop}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 flex items-center justify-end text-xs text-ink-muted tabular-nums">
            Showing {filtered.length} of {advisories.length} advisories
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-border">
          {ISSUE_FILTERS.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setIssueFilter(type)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                issueFilter === type
                  ? 'bg-forest text-surface'
                  : 'bg-surface-muted text-ink-secondary hover:text-ink'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Selector List + Full Advisory Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left List */}
        <aside className="lg:col-span-4 space-y-2.5">
          {filtered.length === 0 ? (
            <div className="bg-surface border border-border rounded-xl p-6 text-center">
              <p className="text-sm font-medium text-ink">No matching advisories</p>
              <p className="text-xs text-ink-muted mt-1">
                Try clearing your search or choosing another crop.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCropFilter('All');
                  setIssueFilter('All');
                }}
                className="mt-4 px-4 py-2 rounded-lg border border-border text-xs font-medium text-ink hover:bg-surface-muted cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filtered.map((item) => {
              const selected = activeAdvisory?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectId(item.id)}
                  className={`w-full text-left rounded-xl border p-4 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-surface border-forest ring-1 ring-forest/20'
                      : 'bg-surface border-border hover:border-border-strong'
                  }`}
                >
                  <p className="text-xs text-ink-muted">
                    <span>{item.crop}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{item.issueType}</span>
                  </p>
                  <p className="text-base font-semibold text-ink mt-1 leading-snug">
                    {item.pestOrDisease}
                  </p>
                  <p className="text-xs text-ink-muted mt-2 tabular-nums">
                    PHI: {item.waitingPeriodDays} days
                    <span aria-hidden="true"> · </span>
                    Risk: {item.riskLevel}
                  </p>
                </button>
              );
            })
          )}
        </aside>

        {/* Right Detail Panel */}
        <section className="lg:col-span-8">
          {!activeAdvisory ? (
            <div className="bg-surface border border-border rounded-xl p-10 text-center">
              <p className="text-base text-ink-secondary">
                Select a crop and pest from the list to view full guidance.
              </p>
            </div>
          ) : (
            <article className="bg-surface border border-border rounded-xl p-6 sm:p-8 space-y-8">
              {/* Header + Actions */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-border pb-6">
                <div>
                  <p className="text-xs text-ink-muted">
                    <span>{activeAdvisory.crop}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{activeAdvisory.season}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{activeAdvisory.issueType}</span>
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-medium text-ink mt-1.5">
                    {activeAdvisory.pestOrDisease}
                  </h2>
                  <p className="text-xs text-ink-muted mt-2">
                    Source: {activeAdvisory.sourceCitation}
                    <span aria-hidden="true"> · </span>
                    Updated {formatReadableDate(activeAdvisory.updatedAt)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      if (!currentUser) {
                        onRequireAuth();
                        return;
                      }
                      onToggleSave(activeAdvisory.id);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSaved
                        ? 'bg-forest-soft border-forest/30 text-forest'
                        : 'border-border text-ink-secondary hover:bg-surface-muted'
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <BookmarkCheck className="w-3.5 h-3.5" />
                        Saved
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-3.5 h-3.5" />
                        Save
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onAskAboutCrop(
                        activeAdvisory.crop,
                        `Question about ${activeAdvisory.pestOrDisease}`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border text-xs font-medium text-ink-secondary hover:bg-surface-muted transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <MessageSquarePlus className="w-3.5 h-3.5" />
                    Ask Expert
                  </button>
                </div>
              </div>

              {/* Key Reference Metrics Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 pb-6 border-b border-border">
                <div>
                  <p className="text-xs text-ink-muted">Dosage Rate</p>
                  <p className="font-mono text-lg font-medium text-ink tabular-nums mt-1">
                    {activeAdvisory.dosagePerLiter} {activeAdvisory.dosageUnit}/L
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ink-muted">Water Volume</p>
                  <p className="font-mono text-lg font-medium text-ink tabular-nums mt-1">
                    {activeAdvisory.waterPerAcreLiters} L/acre
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ink-muted">Spray Interval</p>
                  <p className="font-mono text-lg font-medium text-ink tabular-nums mt-1">
                    {activeAdvisory.sprayIntervalDays} days
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ink-muted">Harvest Wait (PHI)</p>
                  <p className="font-mono text-lg font-medium text-amber-safe tabular-nums mt-1">
                    {activeAdvisory.waitingPeriodDays} days
                  </p>
                </div>
              </div>

              {/* Symptoms & ETL */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-base font-semibold text-ink mb-2">Field Symptoms</h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {activeAdvisory.symptoms}
                  </p>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-ink mb-2">
                    Action Threshold (ETL)
                  </h3>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {activeAdvisory.etlThreshold}
                  </p>
                </div>
              </div>

              {/* View Mode Switcher */}
              <div className="flex items-center gap-1 p-1 bg-surface-muted rounded-lg w-fit">
                {[
                  { id: 'both', label: 'Compare Both' },
                  { id: 'organic', label: 'Organic First' },
                  { id: 'chemical', label: 'Chemical Details' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as 'both' | 'organic' | 'chemical')}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-surface text-ink shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Treatment Cards */}
              <div
                className={`grid grid-cols-1 ${
                  activeTab === 'both' ? 'md:grid-cols-2' : ''
                } gap-6`}
              >
                {(activeTab === 'both' || activeTab === 'organic') && (
                  <div className="bg-forest-soft/60 border border-forest/20 rounded-xl p-6 space-y-4">
                    <div className="flex items-center gap-2 text-forest">
                      <Leaf className="w-4 h-4 shrink-0" />
                      <p className="text-xs font-semibold">Recommended Organic Alternative</p>
                    </div>
                    <h3 className="text-xl font-medium text-ink">
                      {activeAdvisory.organicAlternative}
                    </h3>
                    <div className="space-y-3 text-sm text-ink-secondary leading-relaxed">
                      <div>
                        <p className="font-semibold text-ink text-xs mb-1">Preparation</p>
                        <p>{activeAdvisory.organicPreparation}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-ink text-xs mb-1">How to Apply</p>
                        <p>{activeAdvisory.organicApplication}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-ink text-xs mb-1">Cultural Prevention</p>
                        <p>{activeAdvisory.culturalPractice}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRecordSpray('Organic')}
                      className="w-full py-2.5 px-4 rounded-lg bg-forest text-surface text-xs font-medium hover:bg-forest-hover transition-colors cursor-pointer"
                    >
                      Log Organic Application (0-Day Wait)
                    </button>
                  </div>
                )}

                {(activeTab === 'both' || activeTab === 'chemical') && (
                  <div className="bg-canvas border border-border rounded-xl p-6 space-y-4">
                    <div className="flex items-center gap-2 text-amber-safe">
                      <ShieldAlert className="w-4 h-4 shrink-0" />
                      <p className="text-xs font-semibold">Chemical Treatment (If Above ETL)</p>
                    </div>
                    <h3 className="text-xl font-medium text-ink">
                      {activeAdvisory.chemicalTreatment}
                    </h3>
                    <p className="text-xs text-ink-muted -mt-2">
                      Active ingredient: {activeAdvisory.activeIngredient}
                    </p>
                    <div className="space-y-3 text-sm text-ink-secondary leading-relaxed">
                      <div>
                        <p className="font-semibold text-ink text-xs mb-1">Timing</p>
                        <p>{activeAdvisory.applicationTiming}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-ink text-xs mb-1">
                          Waiting Period Before Harvest
                        </p>
                        <p className="tabular-nums">
                          Wait at least{' '}
                          <span className="font-mono font-medium text-ink">
                            {activeAdvisory.waitingPeriodDays} days
                          </span>{' '}
                          after spraying before harvesting produce or feeding fodder.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRecordSpray('Chemical')}
                      className="w-full py-2.5 px-4 rounded-lg border border-border-strong bg-surface text-ink text-xs font-medium hover:bg-surface-muted transition-colors cursor-pointer"
                    >
                      Log Chemical Spray &amp; Track PHI
                    </button>
                  </div>
                )}
              </div>

              {logNotice && (
                <div className="flex items-center gap-2.5 px-4 py-3 rounded-lg bg-forest-soft text-forest text-sm font-medium">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{logNotice}</span>
                </div>
              )}

              {/* Interactive Dosage & PHI Safe-Harvest Calculator */}
              <div className="bg-surface-muted border border-border rounded-xl p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                  <div>
                    <h3 className="text-lg font-medium text-ink">
                      Dosage &amp; Safe-Harvest Calculator
                    </h3>
                    <p className="text-xs text-ink-muted mt-0.5">
                      Calculate exact measurement for {activeAdvisory.chemicalTreatment}.
                    </p>
                  </div>
                  <div className="flex items-center gap-1 p-1 bg-surface rounded-lg border border-border w-fit">
                    <button
                      type="button"
                      onClick={() => setCalcMode('tank')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        calcMode === 'tank' ? 'bg-forest text-surface' : 'text-ink-muted'
                      }`}
                    >
                      By Tank (L)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCalcMode('area')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        calcMode === 'area' ? 'bg-forest text-surface' : 'text-ink-muted'
                      }`}
                    >
                      By Area (Acres)
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {calcMode === 'tank' ? (
                    <div>
                      <label
                        htmlFor="calc-tank"
                        className="block text-xs font-medium text-ink-secondary mb-1.5"
                      >
                        Knapsack Tank Size (Litres)
                      </label>
                      <input
                        id="calc-tank"
                        type="number"
                        min="1"
                        max="1000"
                        value={tankLiters}
                        onChange={(e) => setTankLiters(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-lg border border-border bg-surface text-sm font-mono tabular-nums text-ink"
                      />
                    </div>
                  ) : (
                    <div>
                      <label
                        htmlFor="calc-acres"
                        className="block text-xs font-medium text-ink-secondary mb-1.5"
                      >
                        Plot Area (Acres)
                      </label>
                      <input
                        id="calc-acres"
                        type="number"
                        min="0.1"
                        step="0.5"
                        max="500"
                        value={areaAcres}
                        onChange={(e) => setAreaAcres(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-lg border border-border bg-surface text-sm font-mono tabular-nums text-ink"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="calc-date"
                      className="block text-xs font-medium text-ink-secondary mb-1.5"
                    >
                      Planned Spray Date
                    </label>
                    <input
                      id="calc-date"
                      type="date"
                      value={sprayDate}
                      onChange={(e) => setSprayDate(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-lg border border-border bg-surface text-sm font-mono tabular-nums text-ink"
                    />
                  </div>

                  <div className="bg-surface border border-border rounded-lg px-4 py-2.5 flex flex-col justify-center">
                    <p className="text-xs text-ink-muted">Measure Exactly</p>
                    <p className="font-mono text-lg font-medium text-forest tabular-nums">
                      {calculatedDosage.totalProduct} {calculatedDosage.unit}{' '}
                      <span className="text-xs font-normal text-ink-muted">
                        in {calculatedDosage.totalWater} L water
                      </span>
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                  <div className="flex items-center gap-2 text-ink-secondary">
                    <CalendarCheck2 className="w-4 h-4 text-amber-safe shrink-0" />
                    <span>Earliest safe harvest date after chemical spray:</span>
                  </div>
                  <span className="font-mono font-medium text-amber-safe tabular-nums">
                    {formatReadableDate(safeHarvestDate)} (+{activeAdvisory.waitingPeriodDays}{' '}
                    days)
                  </span>
                </div>
              </div>

              {/* Safety Precautions & Overuse Warning */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-base font-semibold text-ink mb-3">
                    Safety Precautions &amp; Handling
                  </h3>
                  <ul className="space-y-2 text-sm text-ink-secondary leading-relaxed">
                    {activeAdvisory.ppePrecautions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-ink-muted mt-0.5 tabular-nums">
                          {idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-danger-soft border border-danger/20 rounded-xl p-5">
                  <div className="flex items-center gap-2 text-danger mb-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <h3 className="text-sm font-semibold">Warning About Excessive Use</h3>
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {activeAdvisory.overuseWarning}
                  </p>
                </div>
              </div>
            </article>
          )}
        </section>
      </div>
    </div>
  );
}
