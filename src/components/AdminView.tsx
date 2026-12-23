import React, { useState } from 'react';
import { Download, LogOut, Pencil, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import {
  CropAdvisory,
  FarmerQuery,
  IssueType,
  OrganicArticle,
  OrganicCategory,
  RiskLevel,
  UserAccount,
} from '../types';
import { exportDatabaseJSON, formatReadableDate } from '../utils/storage';

interface AdminViewProps {
  currentUser: UserAccount | null;
  advisories: CropAdvisory[];
  articles: OrganicArticle[];
  queries: FarmerQuery[];
  users: UserAccount[];
  onOpenAuth: () => void;
  onLogout: () => void;
  onAddAdvisory: (item: CropAdvisory) => void;
  onUpdateAdvisory: (item: CropAdvisory) => void;
  onDeleteAdvisory: (id: string) => void;
  onAddArticle: (item: OrganicArticle) => void;
  onDeleteArticle: (id: string) => void;
  onReplyQuery: (queryId: string, reply: string) => void;
  onResetDatabase: () => void;
}

const EMPTY_ADVISORY: Omit<CropAdvisory, 'id' | 'updatedAt'> = {
  crop: 'Tomato',
  season: 'All Seasons',
  pestOrDisease: '',
  issueType: 'Insect Pest',
  riskLevel: 'Moderate',
  symptoms: '',
  etlThreshold: '',
  chemicalTreatment: '',
  activeIngredient: '',
  dosagePerLiter: 1,
  dosageUnit: 'mL',
  waterPerAcreLiters: 200,
  applicationTiming: '',
  sprayIntervalDays: 14,
  waitingPeriodDays: 7,
  ppePrecautions: [
    'Wear gloves, long sleeves, and face mask while mixing and spraying.',
    'Respect the waiting period before harvesting.',
  ],
  overuseWarning: '',
  organicAlternative: '',
  organicPreparation: '',
  organicApplication: '',
  culturalPractice: '',
  sourceCitation: 'ICAR / KVK Advisory',
};

export function AdminView({
  currentUser,
  advisories,
  articles,
  queries,
  users,
  onOpenAuth,
  onLogout,
  onAddAdvisory,
  onUpdateAdvisory,
  onDeleteAdvisory,
  onAddArticle,
  onDeleteArticle,
  onReplyQuery,
  onResetDatabase,
}: AdminViewProps) {
  const [tab, setTab] = useState<'advisories' | 'articles' | 'queries' | 'farmers'>(
    'advisories'
  );
  const [editingAdv, setEditingAdv] = useState<CropAdvisory | null>(null);
  const [showAdvForm, setShowAdvForm] = useState(false);
  const [formAdv, setFormAdv] = useState<Omit<CropAdvisory, 'id' | 'updatedAt'>>(EMPTY_ADVISORY);

  const [showArtForm, setShowArtForm] = useState(false);
  const [artTitle, setArtTitle] = useState('');
  const [artCat, setArtCat] = useState<OrganicCategory>('Bio-Sprays');
  const [artSummary, setArtSummary] = useState('');
  const [artSteps, setArtSteps] = useState('');
  const [artMaterials, setArtMaterials] = useState('');
  const [artSchedule, setArtSchedule] = useState('');

  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [confirmReset, setConfirmReset] = useState(false);

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="max-w-3xl mx-auto px-6 lg:px-10 py-16 text-center">
        <div className="bg-surface border border-border rounded-xl p-10 space-y-5">
          <h1 className="text-3xl font-medium text-ink">Admin Management Panel</h1>
          <p className="text-base text-ink-secondary max-w-lg mx-auto leading-relaxed">
            Administrators can add and update crop-pest advisories, publish organic farming
            awareness guides, and reply to farmer queries. Sign in with an administrator account
            to continue.
          </p>
          <p className="text-xs text-ink-muted">
            Demo admin credentials inside the Sign In modal:{' '}
            <span className="font-mono text-ink">admin@krishisathi.edu.in</span> /{' '}
            <span className="font-mono text-ink">admin123</span>
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-5 py-2.5 rounded-lg bg-forest text-surface text-sm font-medium hover:bg-forest-hover transition-colors cursor-pointer"
            >
              Sign In as Admin
            </button>
          </div>
        </div>
      </div>
    );
  }

  const openQueriesCount = queries.filter((q) => q.status === 'Open').length;
  const farmerUsers = users.filter((u) => u.role === 'farmer');

  const startNewAdvisory = () => {
    setEditingAdv(null);
    setFormAdv(EMPTY_ADVISORY);
    setShowAdvForm(true);
  };

  const startEditAdvisory = (item: CropAdvisory) => {
    setEditingAdv(item);
    const { id: _id, updatedAt: _u, ...rest } = item;
    setFormAdv(rest);
    setShowAdvForm(true);
  };

  const handleSaveAdvisory = (e: React.FormEvent) => {
    e.preventDefault();
    const today = new Date().toISOString().slice(0, 10);
    if (editingAdv) {
      onUpdateAdvisory({ ...formAdv, id: editingAdv.id, updatedAt: today });
    } else {
      onAddAdvisory({ ...formAdv, id: `adv-${Date.now()}`, updatedAt: today });
    }
    setShowAdvForm(false);
    setEditingAdv(null);
  };

  const handleCreateArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitle.trim() || !artSummary.trim()) return;
    const newArt: OrganicArticle = {
      id: `org-${Date.now()}`,
      title: artTitle.trim(),
      category: artCat,
      readMinutes: 4,
      summary: artSummary.trim(),
      materials: artMaterials
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      steps: artSteps
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      applicationSchedule: artSchedule.trim() || 'Apply during cool evening hours.',
      keyBenefits: ['Reduces chemical reliance', 'Safe for beneficial soil organisms'],
      sourceCitation: 'Admin Curated — KrishiSathi',
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    onAddArticle(newArt);
    setArtTitle('');
    setArtSummary('');
    setArtMaterials('');
    setArtSteps('');
    setArtSchedule('');
    setShowArtForm(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 lg:py-12 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-xs text-ink-muted">Administrator Console</p>
          <h1 className="text-3xl font-medium text-ink mt-1">Content &amp; Query Management</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              exportDatabaseJSON({ advisories, articles, queries, users })
            }
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border bg-surface text-xs font-medium text-ink hover:bg-surface-muted transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export Backup JSON
          </button>
          {confirmReset ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetDatabase();
                  setConfirmReset(false);
                }}
                className="px-3.5 py-2 rounded-lg bg-danger text-surface text-xs font-medium cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 rounded-lg border border-border text-xs text-ink-secondary cursor-pointer"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border bg-surface text-xs font-medium text-ink-secondary hover:text-danger transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Seed Data
            </button>
          )}
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border bg-surface text-xs font-medium text-ink-secondary hover:text-ink transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Summary Figures */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-surface border border-border rounded-xl p-5">
          <p className="text-xs text-ink-muted">Pesticide Advisories</p>
          <p className="font-mono text-2xl font-medium text-ink tabular-nums mt-1">
            {advisories.length}
          </p>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5">
          <p className="text-xs text-ink-muted">Organic Guides</p>
          <p className="font-mono text-2xl font-medium text-ink tabular-nums mt-1">
            {articles.length}
          </p>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5">
          <p className="text-xs text-ink-muted">Open Farmer Queries</p>
          <p className="font-mono text-2xl font-medium text-amber-safe tabular-nums mt-1">
            {openQueriesCount}
          </p>
        </div>
        <div className="bg-surface border border-border rounded-xl p-5">
          <p className="text-xs text-ink-muted">Registered Farmers</p>
          <p className="font-mono text-2xl font-medium text-ink tabular-nums mt-1">
            {farmerUsers.length}
          </p>
        </div>
      </div>

      {/* Management Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-surface-muted rounded-lg">
          {[
            { id: 'advisories', label: 'Advisories' },
            { id: 'articles', label: 'Organic Guides' },
            { id: 'queries', label: `Farmer Queries (${openQueriesCount})` },
            { id: 'farmers', label: 'Registered Farmers' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                tab === t.id ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'advisories' && (
          <button
            type="button"
            onClick={startNewAdvisory}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-forest text-surface text-xs font-medium hover:bg-forest-hover transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Advisory
          </button>
        )}

        {tab === 'articles' && (
          <button
            type="button"
            onClick={() => setShowArtForm(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-forest text-surface text-xs font-medium hover:bg-forest-hover transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Publish Organic Guide
          </button>
        )}
      </div>

      {/* Advisories Table */}
      {tab === 'advisories' && (
        <div className="bg-surface border border-border rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-ink-muted">
                <th className="py-3.5 px-5 font-medium">Crop &amp; Pest</th>
                <th className="py-3.5 px-5 font-medium">Chemical Treatment</th>
                <th className="py-3.5 px-5 font-medium">Dose</th>
                <th className="py-3.5 px-5 font-medium">PHI</th>
                <th className="py-3.5 px-5 font-medium">Organic Option</th>
                <th className="py-3.5 px-5 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {advisories.map((item) => (
                <tr key={item.id} className="align-top">
                  <td className="py-4 px-5">
                    <p className="font-medium text-ink">{item.pestOrDisease}</p>
                    <p className="text-xs text-ink-muted">
                      {item.crop} · {item.issueType}
                    </p>
                  </td>
                  <td className="py-4 px-5 text-ink-secondary">{item.chemicalTreatment}</td>
                  <td className="py-4 px-5 font-mono text-xs tabular-nums whitespace-nowrap">
                    {item.dosagePerLiter} {item.dosageUnit}/L
                  </td>
                  <td className="py-4 px-5 font-mono text-xs tabular-nums whitespace-nowrap">
                    {item.waitingPeriodDays}d
                  </td>
                  <td className="py-4 px-5 text-xs text-ink-secondary max-w-xs">
                    {item.organicAlternative}
                  </td>
                  <td className="py-4 px-5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => startEditAdvisory(item)}
                      aria-label={`Edit ${item.pestOrDisease}`}
                      className="p-1.5 text-ink-muted hover:text-forest transition-colors cursor-pointer mr-1"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteAdvisory(item.id)}
                      aria-label={`Delete ${item.pestOrDisease}`}
                      className="p-1.5 text-ink-muted hover:text-danger transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Articles List */}
      {tab === 'articles' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {articles.map((art) => (
            <div
              key={art.id}
              className="bg-surface border border-border rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <p className="text-xs text-ink-muted">
                  {art.category} · Updated {formatReadableDate(art.updatedAt)}
                </p>
                <h3 className="text-lg font-medium text-ink mt-1.5">{art.title}</h3>
                <p className="text-xs text-ink-secondary leading-relaxed mt-2">{art.summary}</p>
              </div>
              <div className="flex justify-end pt-3 border-t border-border">
                <button
                  type="button"
                  onClick={() => onDeleteArticle(art.id)}
                  className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-danger transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Queries Queue */}
      {tab === 'queries' && (
        <div className="space-y-4">
          {queries.map((q) => (
            <article key={q.id} className="bg-surface border border-border rounded-xl p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                <div>
                  <p className="text-xs text-ink-muted">
                    {q.farmerName} ({q.location}) · {q.crop} · {formatReadableDate(q.createdAt)}
                  </p>
                  <h3 className="text-lg font-medium text-ink mt-1">{q.subject}</h3>
                </div>
                <span
                  className={`text-xs font-medium ${
                    q.status === 'Answered' ? 'text-forest' : 'text-amber-safe'
                  }`}
                >
                  {q.status}
                </span>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">{q.message}</p>

              {q.adminReply ? (
                <div className="bg-forest-soft/60 border border-forest/20 rounded-lg p-4">
                  <p className="text-xs font-semibold text-forest mb-1">Sent Reply</p>
                  <p className="text-sm text-ink-secondary leading-relaxed">{q.adminReply}</p>
                </div>
              ) : (
                <div className="space-y-2.5 pt-2 border-t border-border">
                  <textarea
                    rows={3}
                    value={replyDrafts[q.id] || ''}
                    onChange={(e) =>
                      setReplyDrafts((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    placeholder="Write official advisory guidance prioritizing organic steps first..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-canvas text-sm text-ink focus:bg-surface"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const text = (replyDrafts[q.id] || '').trim();
                      if (!text) return;
                      onReplyQuery(q.id, text);
                      setReplyDrafts((prev) => ({ ...prev, [q.id]: '' }));
                    }}
                    className="px-4 py-2 rounded-lg bg-forest text-surface text-xs font-medium hover:bg-forest-hover transition-colors cursor-pointer"
                  >
                    Send Reply &amp; Mark Answered
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {/* Registered Farmers Table */}
      {tab === 'farmers' && (
        <div className="bg-surface border border-border rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-xs text-ink-muted">
                <th className="py-3.5 px-5 font-medium">Farmer Name</th>
                <th className="py-3.5 px-5 font-medium">Location</th>
                <th className="py-3.5 px-5 font-medium">Farm Size</th>
                <th className="py-3.5 px-5 font-medium">Primary Crops</th>
                <th className="py-3.5 px-5 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {farmerUsers.map((u) => (
                <tr key={u.id}>
                  <td className="py-4 px-5">
                    <p className="font-medium text-ink">{u.name}</p>
                    <p className="text-xs text-ink-muted">{u.email}</p>
                  </td>
                  <td className="py-4 px-5 text-ink-secondary">
                    {u.location}, {u.state}
                  </td>
                  <td className="py-4 px-5 font-mono text-xs tabular-nums">
                    {u.farmSizeAcres} acres
                  </td>
                  <td className="py-4 px-5 text-xs text-ink-secondary">
                    {u.primaryCrops.join(', ')}
                  </td>
                  <td className="py-4 px-5 font-mono text-xs text-ink-muted tabular-nums">
                    {formatReadableDate(u.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add / Edit Advisory Modal */}
      {showAdvForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-surface border border-border rounded-xl p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-medium text-ink">
                {editingAdv ? 'Edit Advisory' : 'Add Crop Advisory'}
              </h2>
              <button
                type="button"
                onClick={() => setShowAdvForm(false)}
                className="p-2 rounded-lg text-ink-muted hover:bg-surface-muted cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveAdvisory} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-ink mb-1">Crop</label>
                  <input
                    type="text"
                    required
                    value={formAdv.crop}
                    onChange={(e) => setFormAdv({ ...formAdv, crop: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-canvas text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink mb-1">
                    Pest or Disease
                  </label>
                  <input
                    type="text"
                    required
                    value={formAdv.pestOrDisease}
                    onChange={(e) =>
                      setFormAdv({ ...formAdv, pestOrDisease: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-border bg-canvas text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-ink mb-1">Issue Type</label>
                  <select
                    value={formAdv.issueType}
                    onChange={(e) =>
                      setFormAdv({ ...formAdv, issueType: e.target.value as IssueType })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-border bg-canvas text-sm"
                  >
                    <option value="Insect Pest">Insect Pest</option>
                    <option value="Fungal Disease">Fungal Disease</option>
                    <option value="Viral Vector">Viral Vector</option>
                    <option value="Bacterial Disease">Bacterial Disease</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink mb-1">Risk Level</label>
                  <select
                    value={formAdv.riskLevel}
                    onChange={(e) =>
                      setFormAdv({ ...formAdv, riskLevel: e.target.value as RiskLevel })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-border bg-canvas text-sm"
                  >
                    <option value="Low">Low</option>
                    <option value="Moderate">Moderate</option>
                    <option value="High">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink mb-1">PHI Wait (Days)</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={formAdv.waitingPeriodDays}
                    onChange={(e) =>
                      setFormAdv({
                        ...formAdv,
                        waitingPeriodDays: parseInt(e.target.value, 10) || 0,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-border bg-canvas text-sm font-mono tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-ink mb-1">Symptoms</label>
                <textarea
                  rows={2}
                  required
                  value={formAdv.symptoms}
                  onChange={(e) => setFormAdv({ ...formAdv, symptoms: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-canvas text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-ink mb-1">
                    Chemical Treatment
                  </label>
                  <input
                    type="text"
                    required
                    value={formAdv.chemicalTreatment}
                    onChange={(e) =>
                      setFormAdv({ ...formAdv, chemicalTreatment: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-border bg-canvas text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink mb-1">
                    Dosage per Litre
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      step="0.05"
                      min="0.05"
                      required
                      value={formAdv.dosagePerLiter}
                      onChange={(e) =>
                        setFormAdv({
                          ...formAdv,
                          dosagePerLiter: parseFloat(e.target.value) || 0.5,
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg border border-border bg-canvas text-sm font-mono tabular-nums"
                    />
                    <select
                      value={formAdv.dosageUnit}
                      onChange={(e) =>
                        setFormAdv({
                          ...formAdv,
                          dosageUnit: e.target.value as 'mL' | 'g',
                        })
                      }
                      className="px-2 py-2 rounded-lg border border-border bg-canvas text-sm"
                    >
                      <option value="mL">mL</option>
                      <option value="g">g</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-ink mb-1">
                  Organic Alternative
                </label>
                <input
                  type="text"
                  required
                  value={formAdv.organicAlternative}
                  onChange={(e) =>
                    setFormAdv({ ...formAdv, organicAlternative: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-border bg-canvas text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink mb-1">
                  Organic Preparation &amp; Application
                </label>
                <textarea
                  rows={2}
                  required
                  value={formAdv.organicPreparation}
                  onChange={(e) =>
                    setFormAdv({ ...formAdv, organicPreparation: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-border bg-canvas text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-ink mb-1">
                  Overuse Warning
                </label>
                <textarea
                  rows={2}
                  required
                  value={formAdv.overuseWarning}
                  onChange={(e) =>
                    setFormAdv({ ...formAdv, overuseWarning: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-border bg-canvas text-sm"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => setShowAdvForm(false)}
                  className="px-4 py-2 rounded-lg border border-border text-sm text-ink-secondary cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-forest text-surface text-sm font-medium hover:bg-forest-hover cursor-pointer"
                >
                  {editingAdv ? 'Save Changes' : 'Create Advisory'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* New Organic Guide Modal */}
      {showArtForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-surface border border-border rounded-xl p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-medium text-ink">Publish Organic Guide</h2>
              <button
                type="button"
                onClick={() => setShowArtForm(false)}
                className="p-2 rounded-lg text-ink-muted hover:bg-surface-muted cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateArticle} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-ink mb-1">Guide Title</label>
                <input
                  type="text"
                  required
                  value={artTitle}
                  onChange={(e) => setArtTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-canvas text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink mb-1">Category</label>
                <select
                  value={artCat}
                  onChange={(e) => setArtCat(e.target.value as OrganicCategory)}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-canvas text-sm"
                >
                  <option value="Bio-Sprays">Bio-Sprays</option>
                  <option value="Bio-Pesticides">Bio-Pesticides</option>
                  <option value="Soil Health">Soil Health</option>
                  <option value="Crop Planning">Crop Planning</option>
                  <option value="IPM">IPM</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-ink mb-1">Summary</label>
                <textarea
                  rows={2}
                  required
                  value={artSummary}
                  onChange={(e) => setArtSummary(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-canvas text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink mb-1">
                  Materials (one per line)
                </label>
                <textarea
                  rows={3}
                  value={artMaterials}
                  onChange={(e) => setArtMaterials(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-canvas text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink mb-1">
                  Preparation Steps (one per line)
                </label>
                <textarea
                  rows={4}
                  value={artSteps}
                  onChange={(e) => setArtSteps(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-canvas text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink mb-1">
                  Application Schedule
                </label>
                <input
                  type="text"
                  value={artSchedule}
                  onChange={(e) => setArtSchedule(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-canvas text-sm"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => setShowArtForm(false)}
                  className="px-4 py-2 rounded-lg border border-border text-sm text-ink-secondary cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-forest text-surface text-sm font-medium hover:bg-forest-hover cursor-pointer"
                >
                  Publish Guide
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
