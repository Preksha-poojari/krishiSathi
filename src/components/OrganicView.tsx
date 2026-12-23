import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { OrganicArticle, OrganicCategory } from '../types';
import { IPMPyramidInteractive } from './BotanicalArt';
import { formatReadableDate } from '../utils/storage';

interface OrganicViewProps {
  articles: OrganicArticle[];
  selectedArticleId: string | null;
  onSelectArticleId: (id: string | null) => void;
}

const CATEGORIES: ('All' | OrganicCategory)[] = [
  'All',
  'Bio-Sprays',
  'Bio-Pesticides',
  'Soil Health',
  'Crop Planning',
  'IPM',
];

const IPM_TIER_NOTES = [
  {
    title: '01. Cultural Prevention',
    description:
      'Build a healthy crop first so pests cannot establish easily. Use certified resistant seeds, deep summer ploughing, well-rotted compost, proper plant spacing, and seasonal crop rotation.',
    examples: 'Example: Rotating Tomato with Cowpea or Groundnut; clipping rice seedling tips before transplanting.',
  },
  {
    title: '02. Mechanical & Physical Barriers',
    description:
      'Stop and monitor pests manually before any spray is ever considered. Simple traps show exact insect arrivals and capture flying adults without chemicals.',
    examples: 'Example: Yellow/blue sticky traps (10–12/acre), pheromone traps (5/acre), hand-picking bored shoots.',
  },
  {
    title: '03. Biological & Botanical Controls',
    description:
      'Encourage natural predators and apply farm-made botanical or microbial products that target pests specifically while keeping soil microbes, bees, and harvest safe.',
    examples: 'Example: NSKE 5% neem spray, Trichoderma viride, Beauveria bassiana, Bt, HaNPV, and Trichogramma cards.',
  },
  {
    title: '04. Chemical Pesticide (Last Resort Only)',
    description:
      'Reserve synthetic pesticides solely for severe outbreaks that cross the Economic Threshold Level (ETL). Always measure the exact dose, wear protective gear, and respect the waiting period.',
    examples: 'Example: Targeted low-toxicity molecules rotated each season, strictly following Pre-Harvest Interval (PHI).',
  },
];

export function OrganicView({
  articles,
  selectedArticleId,
  onSelectArticleId,
}: OrganicViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<'All' | OrganicCategory>('All');
  const [query, setQuery] = useState('');
  const [ipmTier, setIpmTier] = useState(0);

  const selectedArticle = useMemo(
    () => (selectedArticleId ? articles.find((a) => a.id === selectedArticleId) || null : null),
    [articles, selectedArticleId]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (categoryFilter !== 'All' && a.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      );
    });
  }, [articles, categoryFilter, query]);

  if (selectedArticle) {
    return (
      <div className="max-w-4xl mx-auto px-6 lg:px-10 py-10 lg:py-12">
        <button
          type="button"
          onClick={() => onSelectArticleId(null)}
          className="inline-flex items-center gap-2 text-sm font-medium text-forest hover:underline underline-offset-4 mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Organic Library
        </button>

        <article className="bg-surface border border-border rounded-xl p-7 sm:p-10 space-y-8">
          <header className="border-b border-border pb-6">
            <p className="text-xs text-ink-muted">
              <span>{selectedArticle.category}</span>
              <span aria-hidden="true"> · </span>
              <span className="tabular-nums">{selectedArticle.readMinutes} min read</span>
              <span aria-hidden="true"> · </span>
              <span>Updated {formatReadableDate(selectedArticle.updatedAt)}</span>
            </p>
            <h1 className="text-3xl sm:text-4xl font-medium text-ink mt-2">
              {selectedArticle.title}
            </h1>
            <p className="text-base text-ink-secondary leading-relaxed mt-4 max-w-2xl">
              {selectedArticle.summary}
            </p>
          </header>

          <section>
            <h2 className="text-xl font-medium text-ink mb-3">Materials Required</h2>
            <ul className="space-y-2 text-sm text-ink-secondary leading-relaxed">
              {selectedArticle.materials.map((m, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-ink-muted mt-0.5 tabular-nums">
                    {idx + 1}.
                  </span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="border-t border-border pt-6">
            <h2 className="text-xl font-medium text-ink mb-4">Step-by-Step Preparation</h2>
            <ol className="space-y-4">
              {selectedArticle.steps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <span className="w-7 h-7 rounded-lg bg-forest-soft text-forest font-mono text-xs font-medium inline-flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="text-sm text-ink-secondary leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="bg-forest-soft/60 border border-forest/20 rounded-xl p-6">
            <h2 className="text-base font-semibold text-forest mb-1.5">
              Recommended Application Schedule
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              {selectedArticle.applicationSchedule}
            </p>
          </section>

          <section className="border-t border-border pt-6">
            <h2 className="text-xl font-medium text-ink mb-3">Key Farm Benefits</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-ink-secondary leading-relaxed">
              {selectedArticle.keyBenefits.map((benefit, idx) => (
                <li key={idx} className="bg-canvas border border-border rounded-lg p-4">
                  {benefit}
                </li>
              ))}
            </ul>
          </section>

          <footer className="pt-4 border-t border-border text-xs text-ink-muted">
            Reference: {selectedArticle.sourceCitation}
          </footer>
        </article>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 lg:py-12 space-y-12">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-ink-muted">Sustainable Agriculture Library</p>
        <h1 className="text-3xl sm:text-4xl font-medium text-ink mt-1.5">
          Organic Farming Awareness
        </h1>
        <p className="text-base text-ink-secondary mt-3 leading-relaxed">
          Practical, step-by-step guidance on neem sprays, bio-pesticides, compost, vermicompost,
          crop rotation, and Integrated Pest Management to reduce chemical dependence.
        </p>
      </div>

      {/* Interactive IPM Pyramid Feature */}
      <section className="bg-surface border border-border rounded-xl p-6 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-medium text-ink mb-2">
              Integrated Pest Management (IPM) Pyramid
            </h2>
            <p className="text-sm text-ink-secondary mb-6 leading-relaxed">
              Start at the wide green foundation every season and move upward only when field
              monitoring proves it is necessary.
            </p>
            <IPMPyramidInteractive activeTier={ipmTier} onSelectTier={setIpmTier} />
          </div>

          <div className="lg:col-span-6 bg-canvas border border-border rounded-xl p-6 sm:p-7">
            <p className="text-xs font-medium text-forest">Selected Level</p>
            <h3 className="text-2xl font-medium text-ink mt-1.5">
              {IPM_TIER_NOTES[ipmTier].title}
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed mt-3">
              {IPM_TIER_NOTES[ipmTier].description}
            </p>
            <p className="text-xs text-ink-muted leading-relaxed mt-4 pt-4 border-t border-border">
              {IPM_TIER_NOTES[ipmTier].examples}
            </p>
          </div>
        </div>
      </section>

      {/* Filter Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-forest text-surface'
                  : 'bg-surface border border-border text-ink-secondary hover:text-ink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search organic guides..."
            aria-label="Search organic farming guides"
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-surface text-sm text-ink"
          />
        </div>
      </div>

      {/* Articles Grid */}
      {filtered.length === 0 ? (
        <div className="bg-surface border border-border rounded-xl p-10 text-center">
          <p className="text-sm font-medium text-ink">No matching guides found</p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('All');
              setQuery('');
            }}
            className="mt-4 px-4 py-2 rounded-lg border border-border text-xs font-medium text-ink hover:bg-surface-muted cursor-pointer"
          >
            Show All Guides
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => onSelectArticleId(article.id)}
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
              <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-xs">
                <span className="text-ink-muted truncate max-w-[180px]">
                  {article.sourceCitation}
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-forest whitespace-nowrap shrink-0">
                  Read
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
