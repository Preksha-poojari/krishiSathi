import {
  CropAdvisory,
  FarmerQuery,
  OrganicArticle,
  SprayLogEntry,
  UserAccount,
} from '../types';
import {
  SEED_ADVISORIES,
  SEED_ARTICLES,
  SEED_QUERIES,
  SEED_USERS,
} from '../data/seedData';

const KEYS = {
  advisories: 'krishisathi_advisories_v1',
  articles: 'krishisathi_articles_v1',
  users: 'krishisathi_users_v1',
  queries: 'krishisathi_queries_v1',
  saved: 'krishisathi_saved_v1',
  sprayLogs: 'krishisathi_spraylogs_v1',
  session: 'krishisathi_session_v1',
};

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJSON<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota full or disabled; ignore gracefully.
  }
}

export function loadAdvisories(): CropAdvisory[] {
  return readJSON<CropAdvisory[]>(KEYS.advisories, SEED_ADVISORIES);
}
export function saveAdvisories(data: CropAdvisory[]): void {
  writeJSON(KEYS.advisories, data);
}

export function loadArticles(): OrganicArticle[] {
  return readJSON<OrganicArticle[]>(KEYS.articles, SEED_ARTICLES);
}
export function saveArticles(data: OrganicArticle[]): void {
  writeJSON(KEYS.articles, data);
}

export function loadUsers(): UserAccount[] {
  return readJSON<UserAccount[]>(KEYS.users, SEED_USERS);
}
export function saveUsers(data: UserAccount[]): void {
  writeJSON(KEYS.users, data);
}

export function loadQueries(): FarmerQuery[] {
  return readJSON<FarmerQuery[]>(KEYS.queries, SEED_QUERIES);
}
export function saveQueries(data: FarmerQuery[]): void {
  writeJSON(KEYS.queries, data);
}

export function loadSavedIds(): Record<string, string[]> {
  return readJSON<Record<string, string[]>>(KEYS.saved, {
    'user-farmer-1': ['adv-tomato-fruitborer', 'adv-brinjal-shootborer'],
  });
}
export function saveSavedIds(data: Record<string, string[]>): void {
  writeJSON(KEYS.saved, data);
}

export function loadSprayLogs(): SprayLogEntry[] {
  return readJSON<SprayLogEntry[]>(KEYS.sprayLogs, [
    {
      id: 'log-seed-1',
      userId: 'user-farmer-1',
      advisoryId: 'adv-tomato-fruitborer',
      crop: 'Tomato',
      pestOrDisease: 'Fruit Borer (Helicoverpa armigera)',
      treatmentUsed: 'HaNPV Bio-Pesticide + Neem Spray',
      treatmentType: 'Organic',
      dateApplied: new Date(Date.now() - 4 * 86400000).toISOString().slice(0, 10),
      areaAcres: 1.5,
      waitingPeriodDays: 0,
      safeHarvestDate: new Date(Date.now() - 4 * 86400000).toISOString().slice(0, 10),
      notes: 'Applied after 5:00 PM along with 5 pheromone traps.',
    },
  ]);
}
export function saveSprayLogs(data: SprayLogEntry[]): void {
  writeJSON(KEYS.sprayLogs, data);
}

export function loadSessionUserId(): string | null {
  return readJSON<string | null>(KEYS.session, null);
}
export function saveSessionUserId(userId: string | null): void {
  writeJSON(KEYS.session, userId);
}

export function addDaysISO(isoDate: string, days: number): string {
  const dt = new Date(isoDate + 'T00:00:00');
  dt.setDate(dt.getDate() + days);
  return dt.toISOString().slice(0, 10);
}

export function formatReadableDate(isoDate: string): string {
  try {
    const dt = new Date(isoDate + 'T00:00:00');
    return dt.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return isoDate;
  }
}

export function resetAllData(): void {
  Object.values(KEYS).forEach((k) => {
    try {
      window.localStorage.removeItem(k);
    } catch {
      // ignore
    }
  });
}

export function exportDatabaseJSON(payload: {
  advisories: CropAdvisory[];
  articles: OrganicArticle[];
  queries: FarmerQuery[];
  users: UserAccount[];
}): void {
  const sanitized = {
    ...payload,
    exportedAt: new Date().toISOString(),
    users: payload.users.map(({ password: _p, ...rest }) => rest),
  };
  const blob = new Blob([JSON.stringify(sanitized, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `krishisathi-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
