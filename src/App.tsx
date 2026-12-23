import React, { useEffect, useMemo, useState } from 'react';
import {
  AppView,
  CropAdvisory,
  FarmerQuery,
  OrganicArticle,
  SprayLogEntry,
  UserAccount,
} from './types';
import {
  loadAdvisories,
  loadArticles,
  loadQueries,
  loadSavedIds,
  loadSessionUserId,
  loadSprayLogs,
  loadUsers,
  resetAllData,
  saveAdvisories,
  saveArticles,
  saveQueries,
  saveSavedIds,
  saveSessionUserId,
  saveSprayLogs,
  saveUsers,
} from './utils/storage';
import {
  SEED_ADVISORIES,
  SEED_ARTICLES,
  SEED_QUERIES,
  SEED_USERS,
} from './data/seedData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { HomeView } from './components/HomeView';
import { AdvisoryView } from './components/AdvisoryView';
import { OrganicView } from './components/OrganicView';
import { FarmerAccountView } from './components/FarmerAccountView';
import { AdminView } from './components/AdminView';
import { AboutView } from './components/AboutView';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [advisories, setAdvisories] = useState<CropAdvisory[]>(() => loadAdvisories());
  const [articles, setArticles] = useState<OrganicArticle[]>(() => loadArticles());
  const [users, setUsers] = useState<UserAccount[]>(() => loadUsers());
  const [queries, setQueries] = useState<FarmerQuery[]>(() => loadQueries());
  const [savedByUser, setSavedByUser] = useState<Record<string, string[]>>(() =>
    loadSavedIds()
  );
  const [sprayLogs, setSprayLogs] = useState<SprayLogEntry[]>(() => loadSprayLogs());
  const [sessionUserId, setSessionUserId] = useState<string | null>(() =>
    loadSessionUserId()
  );

  const [selectedAdvisoryId, setSelectedAdvisoryId] = useState<string | null>(null);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [prefillQuery, setPrefillQuery] = useState<{ crop: string; subject: string } | null>(
    null
  );
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');

  useEffect(() => saveAdvisories(advisories), [advisories]);
  useEffect(() => saveArticles(articles), [articles]);
  useEffect(() => saveUsers(users), [users]);
  useEffect(() => saveQueries(queries), [queries]);
  useEffect(() => saveSavedIds(savedByUser), [savedByUser]);
  useEffect(() => saveSprayLogs(sprayLogs), [sprayLogs]);
  useEffect(() => saveSessionUserId(sessionUserId), [sessionUserId]);

  const currentUser = useMemo(
    () => users.find((u) => u.id === sessionUserId) || null,
    [users, sessionUserId]
  );

  const currentSavedIds = useMemo(
    () => (currentUser ? savedByUser[currentUser.id] || [] : []),
    [currentUser, savedByUser]
  );

  const navigate = (next: AppView) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAuth = (mode: 'login' | 'register' = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const handleLoginSuccess = (user: UserAccount) => {
    setSessionUserId(user.id);
    if (user.role === 'admin') {
      navigate('admin');
    }
  };

  const handleRegisterFarmer = (user: UserAccount) => {
    setUsers((prev) => [...prev, user]);
    setSessionUserId(user.id);
    navigate('account');
  };

  const handleToggleSave = (advisoryId: string) => {
    if (!currentUser) return;
    setSavedByUser((prev) => {
      const existing = prev[currentUser.id] || [];
      const next = existing.includes(advisoryId)
        ? existing.filter((id) => id !== advisoryId)
        : [...existing, advisoryId];
      return { ...prev, [currentUser.id]: next };
    });
  };

  const handleLogSpray = (entry: SprayLogEntry) => {
    setSprayLogs((prev) => [entry, ...prev]);
  };

  const handleDeleteSprayLog = (logId: string) => {
    setSprayLogs((prev) => prev.filter((l) => l.id !== logId));
  };

  const handleSubmitQuery = (
    payload: Omit<FarmerQuery, 'id' | 'status' | 'createdAt'>
  ) => {
    const newQuery: FarmerQuery = {
      ...payload,
      id: `qry-${Date.now()}`,
      status: 'Open',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setQueries((prev) => [newQuery, ...prev]);
  };

  const handleReplyQuery = (queryId: string, reply: string) => {
    setQueries((prev) =>
      prev.map((q) =>
        q.id === queryId
          ? {
              ...q,
              status: 'Answered',
              adminReply: reply,
              repliedAt: new Date().toISOString().slice(0, 10),
            }
          : q
      )
    );
  };

  const handleUpdateProfile = (updates: Partial<UserAccount>) => {
    if (!currentUser) return;
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, ...updates } : u))
    );
  };

  const handleResetDatabase = () => {
    resetAllData();
    setAdvisories(SEED_ADVISORIES);
    setArticles(SEED_ARTICLES);
    setUsers(SEED_USERS);
    setQueries(SEED_QUERIES);
    setSavedByUser({ 'user-farmer-1': ['adv-tomato-fruitborer', 'adv-brinjal-shootborer'] });
    setSprayLogs([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header
        currentView={view}
        currentUser={currentUser}
        onNavigate={navigate}
        onOpenAuth={() => openAuth('login')}
      />

      <main className="flex-1">
        {view === 'home' && (
          <HomeView
            advisories={advisories}
            articles={articles}
            onNavigate={navigate}
            onOpenAdvisory={(id) => {
              setSelectedAdvisoryId(id);
              navigate('advisory');
            }}
            onOpenArticle={(id) => {
              setSelectedArticleId(id);
              navigate('organic');
            }}
          />
        )}

        {view === 'advisory' && (
          <AdvisoryView
            advisories={advisories}
            selectedId={selectedAdvisoryId}
            onSelectId={setSelectedAdvisoryId}
            currentUser={currentUser}
            savedIds={currentSavedIds}
            onToggleSave={handleToggleSave}
            onLogSpray={handleLogSpray}
            onAskAboutCrop={(crop, subject) => {
              if (!currentUser) {
                openAuth('login');
                return;
              }
              setPrefillQuery({ crop, subject });
              navigate('account');
            }}
            onRequireAuth={() => openAuth('login')}
          />
        )}

        {view === 'organic' && (
          <OrganicView
            articles={articles}
            selectedArticleId={selectedArticleId}
            onSelectArticleId={setSelectedArticleId}
          />
        )}

        {view === 'account' && (
          <FarmerAccountView
            currentUser={currentUser}
            advisories={advisories}
            savedIds={currentSavedIds}
            sprayLogs={sprayLogs}
            queries={queries}
            prefillQuery={prefillQuery}
            onClearPrefill={() => setPrefillQuery(null)}
            onOpenAuth={openAuth}
            onLogout={() => {
              setSessionUserId(null);
              navigate('home');
            }}
            onOpenAdvisory={(id) => {
              setSelectedAdvisoryId(id);
              navigate('advisory');
            }}
            onRemoveSaved={handleToggleSave}
            onDeleteSprayLog={handleDeleteSprayLog}
            onSubmitQuery={handleSubmitQuery}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {view === 'admin' && (
          <AdminView
            currentUser={currentUser}
            advisories={advisories}
            articles={articles}
            queries={queries}
            users={users}
            onOpenAuth={() => openAuth('login')}
            onLogout={() => {
              setSessionUserId(null);
              navigate('home');
            }}
            onAddAdvisory={(item) => setAdvisories((prev) => [item, ...prev])}
            onUpdateAdvisory={(item) =>
              setAdvisories((prev) => prev.map((a) => (a.id === item.id ? item : a)))
            }
            onDeleteAdvisory={(id) =>
              setAdvisories((prev) => prev.filter((a) => a.id !== id))
            }
            onAddArticle={(item) => setArticles((prev) => [item, ...prev])}
            onDeleteArticle={(id) =>
              setArticles((prev) => prev.filter((a) => a.id !== id))
            }
            onReplyQuery={handleReplyQuery}
            onResetDatabase={handleResetDatabase}
          />
        )}

        {view === 'about' && <AboutView />}
      </main>

      <Footer onNavigate={navigate} />

      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        users={users}
        initialMode={authModalMode}
        onLoginSuccess={handleLoginSuccess}
        onRegisterFarmer={handleRegisterFarmer}
      />
    </div>
  );
}
