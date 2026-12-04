import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { getNode } from "../virtualFS";

export const AppContext = createContext(null);

const STORAGE_KEY = "kr_workspace_state";

const DEFAULT_STATE = {
  mode: "workspace", // "workspace" | "recruiter"
  darkMode: true,
  cwd: "/",
  terminalOutput: [],
  commandHistory: [],
  explorerOpen: true,
  terminalOpen: true,
  openTabs: ["/README.md"],
  activeTab: "/README.md",
  recentFiles: ["/README.md"],
  activeGitBranch: "main",
  selectedCommitHash: "8f21a9c",
  diffFromId: "devtron-intern",
  diffToId: "appzoy",
  commandPaletteOpen: false,
  commandPaletteMode: "commands", // "commands" | "files"
  profileModalOpen: false,
  shortcutsOpen: false,
};

function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    const validTabs = Array.isArray(parsed.openTabs)
      ? parsed.openTabs.filter((p) => {
          const n = getNode(p);
          return n !== null && n !== "DIR";
        })
      : null;

    return {
      mode: parsed.mode === "recruiter" ? "recruiter" : "workspace",
      darkMode: typeof parsed.darkMode === "boolean" ? parsed.darkMode : true,
      terminalOpen: typeof parsed.terminalOpen === "boolean" ? parsed.terminalOpen : true,
      openTabs: validTabs && validTabs.length > 0 ? validTabs : ["/README.md"],
      activeTab:
        parsed.activeTab && getNode(parsed.activeTab) && getNode(parsed.activeTab) !== "DIR"
          ? parsed.activeTab
          : validTabs && validTabs.length > 0
          ? validTabs[0]
          : "/README.md",
      recentFiles: Array.isArray(parsed.recentFiles)
        ? parsed.recentFiles
            .filter((p) => {
              const n = getNode(p);
              return n !== null && n !== "DIR";
            })
            .slice(0, 6)
        : ["/README.md"],
    };
  } catch {
    return {};
  }
}

export function AppContextProvider({ children }) {
  const [state, _setState] = useState(() => ({
    ...DEFAULT_STATE,
    ...loadPersisted(),
  }));

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      state.darkMode ? "dark" : "light"
    );
  }, [state.darkMode]);

  useEffect(() => {
    try {
      const toSave = {
        mode: state.mode,
        darkMode: state.darkMode,
        terminalOpen: state.terminalOpen,
        openTabs: state.openTabs,
        activeTab: state.activeTab,
        recentFiles: state.recentFiles,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {
      // Ignore storage quota errors
    }
  }, [
    state.mode,
    state.darkMode,
    state.terminalOpen,
    state.openTabs,
    state.activeTab,
    state.recentFiles,
  ]);

  const setState = useCallback((updater) => {
    _setState((prev) =>
      typeof updater === "function" ? updater(prev) : { ...prev, ...updater }
    );
  }, []);

  const toggleDarkMode = useCallback(() => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  }, [setState]);

  const setMode = useCallback((m) => {
    setState((prev) => ({ ...prev, mode: m === "recruiter" ? "recruiter" : "workspace" }));
  }, [setState]);

  const openFile = useCallback((path) => {
    const node = getNode(path);
    if (!node || node === "DIR") return;
    setState((prev) => {
      const openTabs = prev.openTabs.includes(path)
        ? prev.openTabs
        : [...prev.openTabs, path];
      const recentFiles = [
        path,
        ...prev.recentFiles.filter((p) => p !== path),
      ].slice(0, 6);
      return {
        ...prev,
        mode: "workspace",
        openTabs,
        activeTab: path,
        recentFiles,
      };
    });
  }, [setState]);

  const closeTab = useCallback((path) => {
    setState((prev) => {
      const idx = prev.openTabs.indexOf(path);
      if (idx === -1) return prev;
      const nextTabs = prev.openTabs.filter((p) => p !== path);
      let nextActive = prev.activeTab;
      if (prev.activeTab === path) {
        nextActive = nextTabs[idx] || nextTabs[idx - 1] || null;
      }
      return {
        ...prev,
        openTabs: nextTabs,
        activeTab: nextActive,
      };
    });
  }, [setState]);

  const setActiveTab = useCallback((path) => {
    setState((prev) => ({ ...prev, activeTab: path }));
  }, [setState]);

  return (
    <AppContext.Provider
      value={{
        state,
        setState,
        toggleDarkMode,
        setMode,
        openFile,
        closeTab,
        setActiveTab,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used inside AppContextProvider");
  return ctx;
}
