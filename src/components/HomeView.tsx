import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AppView, CropAdvisory, OrganicArticle } from '../types';
import { BotanicalHeroPlate } from './BotanicalArt';

interface HomeViewProps {
  advisories: CropAdvisory[];
  articles: OrganicArticle[];
  onNavigate: (view: AppView) => void;
  onOpenAdvisory: (advisoryId: string) => void;
  onOpenArticle: (articleId: string) => void;
}

export function HomeView({
  advisories,
  articles,
  onNavigate,
  onOpenAdvisory,
  onOpenArticle,
}: HomeViewProps) {
  const uniqueCrops = useMemo(
    () => Array.from(new Set(advisories.map((a) => a.crop))).sort(),
    [advisories]
  );

  const [selectedCrop, setSelectedCrop] = useState<string>(uniqueCrops[0] || '');
  const pestsForCrop = useMemo(
    () => advisories.filter((a) => a.crop === selectedCrop),
    [advisories, selectedCrop]
  );
  const [selectedAdvisoryId, setSelectedAdvisoryId] = useState<string>(
    pestsForCrop[0]?.id || advisories[0]?.id || ''
  );

  const handleCropChange = (crop: string) => {
    setSelectedCrop(crop);
    const matching = advisories.filter((a) => a.crop === crop);
    setSelectedAdvisoryId(matching[0]?.id || '');
  };

  const handleQuickLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedAdvisoryId) {
      onOpenAdvisory(selectedAdvisoryId);
    } else {
      onNavigate('advisory');
    }
  };

  const featuredGuides = articles.slice(0, 3);

  return (
    <div className="space-y-20 lg:space-y-24">
      {/* Hero Split */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-10 lg:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-medium text-ink-muted mb-4">
              Pesticide Usage Advisory &amp; Organic Farming Awareness System
            </p>
            <h1
              className="font-display font-medium text-ink leading-[1.12] max-w-2xl"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
            >
              Safe crop protection starts with the right dose and organic alternatives first.
            </h1>
            <p className="text-base text-ink-secondary leading-relaxed mt-5 max-w-xl">
              Look up verified crop-wise pesticide treatments, exact tank dosages, waiting
              periods before harvest, and practical bio-based substitutes compiled from ICAR
              and Krishi Vigyan Kendra guidance.
            </p>

            {/* Quick Crop & Pest Launcher */}
            <form
              onSubmit={handleQuickLookup}
              className="mt-8 bg-surface border border-border rounded-xl p-5 sm:p-6 max-w-xl"
            >
              <p className="text-sm font-semibold text-ink mb-4">Find a crop advisory</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="home-crop-select"
                    className="block text-xs font-medium text-ink-muted mb-1.5"
                  >
                    Crop
                  </label>
                  <select
                    id="home-crop-select"
                    value={selectedCrop}
                    onChange={(e) => handleCropChange(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-border bg-canvas text-sm text-ink focus:bg-surface"
                  >
                    {uniqueCrops.map((crop) => (
                      <option key={crop} value={crop}>
                        {crop}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="home-pest-select"
                    className="block text-xs font-medium text-ink-muted mb-1.5"
                  >
                    Pest or Disease
                  </label>
                  <select
                    id="home-pest-select"
                    value={selectedAdvisoryId}
                    onChange={(e) => setSelectedAdvisoryId(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-border bg-canvas text-sm text-ink focus:bg-surface"
                  >
                    {pestsForCrop.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.pestOrDisease}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-forest text-surface text-sm font-medium hover:bg-forest-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Advisory
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('organic')}
                  className="text-sm font-medium text-forest hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore organic guides
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-5">
            <BotanicalHeroPlate />
          </div>
        </div>

        {/* Full-width 4-column reference strip below hero split */}
        <div className="mt-10 pt-8 border-t border-border grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-mono text-2xl font-medium text-ink tabular-nums">
              {advisories.length}
            </p>
            <p className="text-sm text-ink-secondary mt-1">Crop-pest advisories indexed</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium text-ink tabular-nums">
              {uniqueCrops.length}
            </p>
            <p className="text-sm text-ink-secondary mt-1">Major Indian food &amp; cash crops</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium text-ink tabular-nums">
              {articles.length}
            </p>
            <p className="text-sm text-ink-secondary mt-1">Organic &amp; IPM field guides</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-medium text-ink tabular-nums">100%</p>
            <p className="text-sm text-ink-secondary mt-1">Paired with bio-based alternatives</p>
          </div>
        </div>
      </section>

      {/* Core Capabilities — Editorial Numbered Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-10">
          <h2 className="text-3xl font-medium text-ink">
            Built to reduce guesswork, wrong dosage, and unsafe spraying.
          </h2>
          <p className="text-base text-ink-secondary mt-3 leading-relaxed">
            Instead of relying on word of mouth at the shop counter, farmers can review verified
            thresholds, safe application steps, and organic alternatives side by side.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-surface border border-border rounded-xl p-7">
            <p className="font-mono text-xs text-ink-muted tabular-nums">01.</p>
            <h3 className="text-xl font-medium text-ink mt-2">
              Crop-Wise Pesticide Advisory
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed mt-2.5">
              Select a crop and pest or disease to review symptoms, economic threshold level
              (ETL), recommended chemical option, timing, and spray interval.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('advisory')}
              className="mt-5 text-sm font-medium text-forest hover:underline underline-offset-4 cursor-pointer"
            >
              Open advisory tool
            </button>
          </div>

          <div className="bg-surface border border-border rounded-xl p-7">
            <p className="font-mono text-xs text-ink-muted tabular-nums">02.</p>
            <h3 className="text-xl font-medium text-ink mt-2">
              Dosage &amp; Harvest Safety Calculator
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed mt-2.5">
              Calculate exact product volume for your knapsack tank size or plot acreage, and
              always check the mandatory pre-harvest waiting period (PHI) before picking.
            </p>
            <button
              type="button"
              onClick={() => onOpenAdvisory(advisories[0]?.id || '')}
              className="mt-5 text-sm font-medium text-forest hover:underline underline-offset-4 cursor-pointer"
            >
              Try dosage calculator
            </button>
          </div>

          <div className="bg-surface border border-border rounded-xl p-7">
            <p className="font-mono text-xs text-ink-muted tabular-nums">03.</p>
            <h3 className="text-xl font-medium text-ink mt-2">
              Organic &amp; Bio-Based Substitutes
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed mt-2.5">
              Practical preparation guides for Neem Seed Kernel Extract (NSKE 5%), Trichoderma
              viride, Beauveria bassiana, vermicompost, crop rotation, and sticky traps.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('organic')}
              className="mt-5 text-sm font-medium text-forest hover:underline underline-offset-4 cursor-pointer"
            >
              Read organic guides
            </button>
          </div>

          <div className="bg-surface border border-border rounded-xl p-7">
            <p className="font-mono text-xs text-ink-muted tabular-nums">04.</p>
            <h3 className="text-xl font-medium text-ink mt-2">
              Farmer Log &amp; Admin Management
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed mt-2.5">
              Farmers can save advisories, track spray dates with safe-harvest reminders, and
              submit questions; administrators maintain advisories, guides, and replies.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('account')}
              className="mt-5 text-sm font-medium text-forest hover:underline underline-offset-4 cursor-pointer"
            >
              Open farmer workspace
            </button>
          </div>
        </div>
      </section>

      {/* Side-by-side comparison — Chemical vs Organic */}
      <section className="bg-surface-muted border-y border-border py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-10">
            <h2 className="text-3xl font-medium text-ink">
              Making informed choices between chemical and organic care
            </h2>
            <p className="text-base text-ink-secondary mt-3">
              Every advisory entry places both approaches side by side so growers can protect
              current harvests while moving gradually toward soil-safe farming.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-surface border border-border rounded-xl p-7">
              <p className="text-xs font-medium text-forest">Preferred First Step</p>
              <h3 className="text-2xl font-medium text-ink mt-1.5">
                Organic &amp; Bio-Based Management
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-ink-secondary leading-relaxed border-t border-border pt-5">
                <li>Builds living soil carbon through compost and vermicompost.</li>
                <li>Preserves honeybees, spiders, ladybird beetles, and earthworms.</li>
                <li>Zero toxic residues on vegetables, fruits, and drinking groundwater.</li>
                <li>Delays pest resistance while lowering recurring input purchases.</li>
              </ul>
            </div>

            <div className="bg-surface border border-border rounded-xl p-7">
              <p className="text-xs font-medium text-amber-safe">Last Resort · Threshold Only</p>
              <h3 className="text-2xl font-medium text-ink mt-1.5">
                Responsible Chemical Application
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-ink-secondary leading-relaxed border-t border-border pt-5">
                <li>Use only after pest count crosses Economic Threshold Level (ETL).</li>
                <li>Measure exact recommended dose per litre — never overdose.</li>
                <li>Wear gloves, mask, long sleeves, and spray along wind direction.</li>
                <li>Strictly wait out the pre-harvest interval (PHI) before picking.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Organic Awareness Articles */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl font-medium text-ink">Organic farming library</h2>
            <p className="text-base text-ink-secondary mt-2">
              Step-by-step recipes and field methods you can prepare locally.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('organic')}
            className="text-sm font-medium text-forest hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            View all {articles.length} guides
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredGuides.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => onOpenArticle(article.id)}
              className="text-left bg-surface border border-border rounded-xl p-6 hover:border-border-strong transition-colors flex flex-col justify-between cursor-pointer"
            >
              <div>
                <p className="text-xs text-ink-muted">
                  <span>{article.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="tabular-nums">{article.readMinutes} min read</span>
                </p>
                <h3 className="text-xl font-medium text-ink mt-2.5 leading-snug">
                  {article.title}
                </h3>
                <p className="text-sm text-ink-secondary leading-relaxed mt-2.5">
                  {article.summary}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-forest mt-6">
                Read guide
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Quiet Project Attribution Banner */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="bg-surface border border-border rounded-xl p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-ink-muted">
              Community Project 25EC38 · Sambhram Institute of Technology
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium text-ink mt-2">
              Developed for safer, healthier, and more sustainable agriculture.
            </h2>
            <p className="text-sm text-ink-secondary mt-2 leading-relaxed">
              Department of Information Science &amp; Engineering, affiliated to Visvesvaraya
              Technological University (VTU), Belagavi.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="px-5 py-2.5 rounded-lg border border-border-strong text-sm font-medium text-ink hover:bg-surface-muted transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Read Project Synopsis
          </button>
        </div>
      </section>
    </div>
  );
}
