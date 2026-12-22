import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { clearAllPortfolioStorage, readStorage, writeStorage } from '../utils/storage';

const AppContext = createContext(null);

const DEFAULT_PREFERENCES = {
  reduceMotion: false,
  pauseMarquee: false,
};

const DEFAULT_DRAFT = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function AppProvider({ children }) {
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = readStorage('bookmarks', { projects: [], posts: [] });
    return {
      projects: Array.isArray(saved.projects) ? saved.projects : [],
      posts: Array.isArray(saved.posts) ? saved.posts : [],
    };
  });

  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    const saved = readStorage('recent', []);
    return Array.isArray(saved) ? saved : [];
  });

  const [searchHistory, setSearchHistory] = useState(() => {
    const saved = readStorage('search_history', []);
    return Array.isArray(saved) ? saved : [];
  });

  const [contactMessages, setContactMessages] = useState(() => {
    const saved = readStorage('messages', []);
    return Array.isArray(saved) ? saved : [];
  });

  const [contactDraft, setContactDraft] = useState(() => {
    const saved = readStorage('contact_draft', DEFAULT_DRAFT);
    return { ...DEFAULT_DRAFT, ...(saved && typeof saved === 'object' ? saved : {}) };
  });

  const [preferences, setPreferences] = useState(() => {
    const saved = readStorage('preferences', DEFAULT_PREFERENCES);
    return { ...DEFAULT_PREFERENCES, ...(saved && typeof saved === 'object' ? saved : {}) };
  });

  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    writeStorage('bookmarks', bookmarks);
  }, [bookmarks]);

  useEffect(() => {
    writeStorage('recent', recentlyViewed);
  }, [recentlyViewed]);

  useEffect(() => {
    writeStorage('search_history', searchHistory);
  }, [searchHistory]);

  useEffect(() => {
    writeStorage('messages', contactMessages);
  }, [contactMessages]);

  useEffect(() => {
    writeStorage('contact_draft', contactDraft);
  }, [contactDraft]);

  useEffect(() => {
    writeStorage('preferences', preferences);
  }, [preferences]);

  const showToast = useCallback((message, tone = 'default') => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), message, tone });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast(null);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const toggleProjectBookmark = useCallback(
    (slug, title) => {
      setBookmarks((prev) => {
        const exists = prev.projects.includes(slug);
        const projects = exists
          ? prev.projects.filter((item) => item !== slug)
          : [slug, ...prev.projects];
        showToast(exists ? `Removed "${title}" from saved items` : `Saved "${title}" locally`, exists ? 'default' : 'success');
        return { ...prev, projects };
      });
    },
    [showToast]
  );

  const togglePostBookmark = useCallback(
    (slug, title) => {
      setBookmarks((prev) => {
        const exists = prev.posts.includes(slug);
        const posts = exists
          ? prev.posts.filter((item) => item !== slug)
          : [slug, ...prev.posts];
        showToast(exists ? `Removed "${title}" from saved reading list` : `Saved "${title}" to reading list`, exists ? 'default' : 'success');
        return { ...prev, posts };
      });
    },
    [showToast]
  );

  const recordRecentItem = useCallback((entry) => {
    if (!entry || !entry.slug || !entry.type) {
      return;
    }
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((item) => !(item.type === entry.type && item.slug === entry.slug));
      return [{ ...entry, viewedAt: new Date().toISOString() }, ...filtered].slice(0, 8);
    });
  }, []);

  const addSearchTerm = useCallback((term) => {
    const clean = term.trim();
    if (clean.length < 2) {
      return;
    }
    setSearchHistory((prev) => {
      const filtered = prev.filter((item) => item.toLowerCase() !== clean.toLowerCase());
      return [clean, ...filtered].slice(0, 6);
    });
  }, []);

  const clearSearchHistory = useCallback(() => {
    setSearchHistory([]);
    showToast('Search history cleared');
  }, [showToast]);

  const addContactMessage = useCallback(
    (msg) => {
      const entry = {
        id: `msg_${Date.now()}`,
        ...msg,
        submittedAt: new Date().toISOString(),
      };
      setContactMessages((prev) => [entry, ...prev].slice(0, 10));
      setContactDraft(DEFAULT_DRAFT);
      showToast('Message saved locally (demo mode)', 'success');
      return entry;
    },
    [showToast]
  );

  const removeContactMessage = useCallback((id) => {
    setContactMessages((prev) => prev.filter((m) => m.id !== id));
    showToast('Local message removed');
  }, [showToast]);

  const updatePreference = useCallback((key, value) => {
    setPreferences((prev) => ({ ...prev, [key]: value }));
  }, []);

  const resetAllData = useCallback(() => {
    clearAllPortfolioStorage();
    setBookmarks({ projects: [], posts: [] });
    setRecentlyViewed([]);
    setSearchHistory([]);
    setContactMessages([]);
    setContactDraft(DEFAULT_DRAFT);
    setPreferences(DEFAULT_PREFERENCES);
    showToast('All local browser data cleared');
  }, [showToast]);

  const totalSavedCount = bookmarks.projects.length + bookmarks.posts.length;

  const value = useMemo(
    () => ({
      bookmarks,
      recentlyViewed,
      searchHistory,
      contactMessages,
      contactDraft,
      preferences,
      toast,
      totalSavedCount,
      setContactDraft,
      toggleProjectBookmark,
      togglePostBookmark,
      recordRecentItem,
      addSearchTerm,
      clearSearchHistory,
      addContactMessage,
      removeContactMessage,
      updatePreference,
      resetAllData,
      showToast,
      dismissToast,
    }),
    [
      bookmarks,
      recentlyViewed,
      searchHistory,
      contactMessages,
      contactDraft,
      preferences,
      toast,
      totalSavedCount,
      toggleProjectBookmark,
      togglePostBookmark,
      recordRecentItem,
      addSearchTerm,
      clearSearchHistory,
      addContactMessage,
      removeContactMessage,
      updatePreference,
      resetAllData,
      showToast,
      dismissToast,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
