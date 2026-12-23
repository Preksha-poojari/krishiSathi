import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, LogOut, Trash2 } from 'lucide-react';
import {
  CropAdvisory,
  FarmerQuery,
  SprayLogEntry,
  UserAccount,
} from '../types';
import { INDIAN_CROPS } from '../data/seedData';
import { formatReadableDate } from '../utils/storage';

interface FarmerAccountViewProps {
  currentUser: UserAccount | null;
  advisories: CropAdvisory[];
  savedIds: string[];
  sprayLogs: SprayLogEntry[];
  queries: FarmerQuery[];
  prefillQuery: { crop: string; subject: string } | null;
  onClearPrefill: () => void;
  onOpenAuth: (mode?: 'login' | 'register') => void;
  onLogout: () => void;
  onOpenAdvisory: (id: string) => void;
  onRemoveSaved: (id: string) => void;
  onDeleteSprayLog: (logId: string) => void;
  onSubmitQuery: (query: Omit<FarmerQuery, 'id' | 'status' | 'createdAt'>) => void;
  onUpdateProfile: (updates: Partial<UserAccount>) => void;
}

export function FarmerAccountView({
  currentUser,
  advisories,
  savedIds,
  sprayLogs,
  queries,
  prefillQuery,
  onClearPrefill,
  onOpenAuth,
  onLogout,
  onOpenAdvisory,
  onRemoveSaved,
  onDeleteSprayLog,
  onSubmitQuery,
  onUpdateProfile,
}: FarmerAccountViewProps) {
  const [tab, setTab] = useState<'saved' | 'logs' | 'queries' | 'profile'>(
    prefillQuery ? 'queries' : 'saved'
  );

  // Query form state
  const [crop, setCrop] = useState(prefillQuery?.crop || currentUser?.primaryCrops[0] || INDIAN_CROPS[0]);
  const [subject, setSubject] = useState(prefillQuery?.subject || '');
  const [message, setMessage] = useState('');
  const [queryNotice, setQueryNotice] = useState('');

  // Profile edit state
  const [editName, setEditName] = useState(currentUser?.name || '');
  const [editPhone, setEditPhone] = useState(currentUser?.phone || '');
  const [editLocation, setEditLocation] = useState(currentUser?.location || '');
  const [editAcres, setEditAcres] = useState(String(currentUser?.farmSizeAcres || 1));
  const [profileNotice, setProfileNotice] = useState('');

  useEffect(() => {
    if (prefillQuery) {
      setCrop(prefillQuery.crop);
      setSubject(prefillQuery.subject);
      setTab('queries');
      onClearPrefill();
    }
  }, [prefillQuery, onClearPrefill]);

  useEffect(() => {
    if (currentUser) {
      setEditName(currentUser.name);
      setEditPhone(currentUser.phone);
      setEditLocation(currentUser.location);
      setEditAcres(String(currentUser.farmSizeAcres));
    }
  }, [currentUser]);

  const savedAdvisories = useMemo(
    () => advisories.filter((a) => savedIds.includes(a.id)),
    [advisories, savedIds]
  );

  const userLogs = useMemo(
    () =>
      currentUser
        ? sprayLogs.filter((l) => l.userId === currentUser.id)
        : [],
    [sprayLogs, currentUser]
  );

  const userQueries = useMemo(
    () =>
      currentUser
        ? queries.filter((q) => q.userId === currentUser.id)
        : [],
    [queries, currentUser]
  );

  if (!currentUser) {
    return (
      <div className="max-w-3xl mx-auto px-6 lg:px-10 py-16 text-center">
        <div className="bg-surface border border-border rounded-xl p-10 space-y-5">
          <h1 className="text-3xl font-medium text-ink">Farmer Workspace</h1>
          <p className="text-base text-ink-secondary max-w-lg mx-auto leading-relaxed">
            Sign in or register your farm details to save crop advisories, log spray dates with
            pre-harvest safety reminders, and submit questions to our advisory desk.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="px-5 py-2.5 rounded-lg bg-forest text-surface text-sm font-medium hover:bg-forest-hover transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('register')}
              className="px-5 py-2.5 rounded-lg border border-border-strong text-sm font-medium text-ink hover:bg-surface-muted transition-colors cursor-pointer"
            >
              Register Farmer Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    onSubmitQuery({
      userId: currentUser.id,
      farmerName: currentUser.name,
      location: currentUser.location,
      crop,
      subject: subject.trim(),
      message: message.trim(),
    });
    setSubject('');
    setMessage('');
    setQueryNotice('Your question has been submitted to the advisory desk.');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name: editName.trim() || currentUser.name,
      phone: editPhone.trim(),
      location: editLocation.trim() || currentUser.location,
      farmSizeAcres: Math.max(0.1, parseFloat(editAcres) || 1),
    });
    setProfileNotice('Profile details updated.');
  };

  const todayISO = new Date().toISOString().slice(0, 10);

  return (
    <div className="max-w-6xl mx-auto px-6 lg:px-10 py-10 lg:py-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-xs text-ink-muted">
            {currentUser.location}, {currentUser.state}
            <span aria-hidden="true"> · </span>
            <span className="tabular-nums">{currentUser.farmSizeAcres} acres</span>
          </p>
          <h1 className="text-3xl font-medium text-ink mt-1">{currentUser.name}</h1>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink transition-colors w-fit cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-surface-muted rounded-lg w-fit">
        {[
          { id: 'saved', label: `Saved Advisories (${savedAdvisories.length})` },
          { id: 'logs', label: `Spray & Harvest Log (${userLogs.length})` },
          { id: 'queries', label: `Ask Expert (${userQueries.length})` },
          { id: 'profile', label: 'Farm Profile' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTab(t.id as typeof tab);
              setQueryNotice('');
              setProfileNotice('');
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              tab === t.id ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'saved' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {savedAdvisories.length === 0 ? (
            <div className="md:col-span-2 bg-surface border border-border rounded-xl p-10 text-center">
              <p className="text-sm text-ink-secondary">
                No saved advisories yet. Open any crop advisory and click Save for quick field
                reference.
              </p>
            </div>
          ) : (
            savedAdvisories.map((item) => (
              <div
                key={item.id}
                className="bg-surface border border-border rounded-xl p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="text-xs text-ink-muted">
                    {item.crop} · {item.issueType}
                  </p>
                  <h2 className="text-xl font-medium text-ink mt-1">{item.pestOrDisease}</h2>
                  <p className="text-xs text-ink-secondary mt-2 tabular-nums">
                    Dose: {item.dosagePerLiter} {item.dosageUnit}/L · Wait: {item.waitingPeriodDays}{' '}
                    days
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <button
                    type="button"
                    onClick={() => onOpenAdvisory(item.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:underline underline-offset-4 cursor-pointer"
                  >
                    Open advisory
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveSaved(item.id)}
                    aria-label={`Remove ${item.pestOrDisease} from saved`}
                    className="text-xs text-ink-muted hover:text-danger transition-colors cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'logs' && (
        <div className="bg-surface border border-border rounded-xl overflow-x-auto">
          {userLogs.length === 0 ? (
            <div className="p-10 text-center text-sm text-ink-secondary">
              No spray or organic applications logged yet. Log directly from any advisory card
              to calculate safe harvest dates automatically.
            </div>
          ) : (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-ink-muted">
                  <th className="py-3.5 px-5 font-medium">Date Applied</th>
                  <th className="py-3.5 px-5 font-medium">Crop / Issue</th>
                  <th className="py-3.5 px-5 font-medium">Treatment</th>
                  <th className="py-3.5 px-5 font-medium">Method</th>
                  <th className="py-3.5 px-5 font-medium">Safe Harvest Date</th>
                  <th className="py-3.5 px-5 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {userLogs.map((log) => {
                  const isSafe = log.safeHarvestDate <= todayISO;
                  return (
                    <tr key={log.id} className="align-top">
                      <td className="py-4 px-5 font-mono text-xs text-ink tabular-nums whitespace-nowrap">
                        {formatReadableDate(log.dateApplied)}
                      </td>
                      <td className="py-4 px-5">
                        <p className="font-medium text-ink">{log.crop}</p>
                        <p className="text-xs text-ink-muted">{log.pestOrDisease}</p>
                      </td>
                      <td className="py-4 px-5 text-ink-secondary">{log.treatmentUsed}</td>
                      <td className="py-4 px-5 text-xs text-ink-secondary whitespace-nowrap">
                        {log.treatmentType}
                      </td>
                      <td className="py-4 px-5 whitespace-nowrap">
                        <p
                          className={`font-mono text-xs font-medium tabular-nums ${
                            isSafe ? 'text-forest' : 'text-amber-safe'
                          }`}
                        >
                          {formatReadableDate(log.safeHarvestDate)}
                        </p>
                        <p className="text-xs text-ink-muted mt-0.5">
                          {isSafe
                            ? 'Ready to harvest'
                            : `Wait ${log.waitingPeriodDays}d PHI`}
                        </p>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteSprayLog(log.id)}
                          aria-label="Delete log entry"
                          className="p-1.5 text-ink-muted hover:text-danger transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}

      {tab === 'queries' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleQuerySubmit}
            className="lg:col-span-5 bg-surface border border-border rounded-xl p-6 space-y-4"
          >
            <h2 className="text-xl font-medium text-ink">Ask an Advisory Expert</h2>
            <p className="text-xs text-ink-muted leading-relaxed">
              Describe symptoms, crop age, or safety questions. Administrators reply directly
              inside your account panel.
            </p>

            {queryNotice && (
              <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-forest-soft text-forest text-xs font-medium">
                <Check className="w-3.5 h-3.5 shrink-0" />
                <span>{queryNotice}</span>
              </div>
            )}

            <div>
              <label htmlFor="qry-crop" className="block text-xs font-medium text-ink mb-1.5">
                Crop
              </label>
              <select
                id="qry-crop"
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-canvas text-sm text-ink focus:bg-surface"
              >
                {INDIAN_CROPS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="qry-subject" className="block text-xs font-medium text-ink mb-1.5">
                Short Subject
              </label>
              <input
                id="qry-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g., Brown spots on lower leaves"
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-canvas text-sm text-ink focus:bg-surface"
              />
            </div>

            <div>
              <label htmlFor="qry-message" className="block text-xs font-medium text-ink mb-1.5">
                Details &amp; Field Observations
              </label>
              <textarea
                id="qry-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Include crop stage, recent weather, and any spray already used..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-canvas text-sm text-ink focus:bg-surface"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg bg-forest text-surface text-sm font-medium hover:bg-forest-hover transition-colors cursor-pointer"
            >
              Submit Question
            </button>
          </form>

          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-xl font-medium text-ink">Your Submitted Questions</h2>
            {userQueries.length === 0 ? (
              <div className="bg-surface border border-border rounded-xl p-8 text-sm text-ink-secondary">
                No questions submitted yet.
              </div>
            ) : (
              userQueries.map((q) => (
                <article
                  key={q.id}
                  className="bg-surface border border-border rounded-xl p-6 space-y-3"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-ink-muted">
                        {q.crop} · {formatReadableDate(q.createdAt)} · {q.status}
                      </p>
                      <h3 className="text-lg font-medium text-ink mt-1">{q.subject}</h3>
                    </div>
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">{q.message}</p>

                  {q.adminReply ? (
                    <div className="mt-3 pt-4 border-t border-border bg-forest-soft/50 rounded-lg p-4">
                      <p className="text-xs font-semibold text-forest mb-1">
                        Official Advisory Reply ({q.repliedAt ? formatReadableDate(q.repliedAt) : ''})
                      </p>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {q.adminReply}
                      </p>
                    </div>
                  ) : (
                    <p className="text-xs text-amber-safe pt-2 border-t border-border">
                      Pending review by administrator.
                    </p>
                  )}
                </article>
              ))
            )}
          </div>
        </div>
      )}

      {tab === 'profile' && (
        <form
          onSubmit={handleSaveProfile}
          className="max-w-xl bg-surface border border-border rounded-xl p-6 sm:p-8 space-y-4"
        >
          <h2 className="text-xl font-medium text-ink">Update Farm Details</h2>

          {profileNotice && (
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-forest-soft text-forest text-xs font-medium">
              <Check className="w-3.5 h-3.5 shrink-0" />
              <span>{profileNotice}</span>
            </div>
          )}

          <div>
            <label htmlFor="prof-name" className="block text-xs font-medium text-ink mb-1.5">
              Full Name
            </label>
            <input
              id="prof-name"
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-canvas text-sm text-ink focus:bg-surface"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="prof-phone" className="block text-xs font-medium text-ink mb-1.5">
                Mobile Number
              </label>
              <input
                id="prof-phone"
                type="text"
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-canvas text-sm text-ink focus:bg-surface"
              />
            </div>
            <div>
              <label htmlFor="prof-acres" className="block text-xs font-medium text-ink mb-1.5">
                Farm Size (acres)
              </label>
              <input
                id="prof-acres"
                type="number"
                step="0.5"
                min="0.1"
                value={editAcres}
                onChange={(e) => setEditAcres(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-canvas text-sm font-mono tabular-nums text-ink focus:bg-surface"
              />
            </div>
          </div>

          <div>
            <label htmlFor="prof-loc" className="block text-xs font-medium text-ink mb-1.5">
              Village / District
            </label>
            <input
              id="prof-loc"
              type="text"
              value={editLocation}
              onChange={(e) => setEditLocation(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-canvas text-sm text-ink focus:bg-surface"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-lg bg-forest text-surface text-sm font-medium hover:bg-forest-hover transition-colors cursor-pointer"
          >
            Save Changes
          </button>
        </form>
      )}
    </div>
  );
}
