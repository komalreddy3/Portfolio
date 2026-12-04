import { useEffect } from "react";
import { useAppContext } from "../context/AppContext";

export function useKeyboardShortcuts() {
  const { state, setState, setMode, toggleDarkMode, closeTab } = useAppContext();

  useEffect(() => {
    const handleKeyDown = (e) => {
      const targetTag = e.target?.tagName?.toLowerCase();
      const isInput =
        targetTag === "input" ||
        targetTag === "textarea" ||
        e.target?.isContentEditable;

      // Escape closes active modals / palette / shortcuts popover
      if (e.key === "Escape") {
        if (state.commandPaletteOpen) {
          setState((p) => ({ ...p, commandPaletteOpen: false }));
          return;
        }
        if (state.profileModalOpen) {
          setState((p) => ({ ...p, profileModalOpen: false }));
          return;
        }
        if (state.shortcutsOpen) {
          setState((p) => ({ ...p, shortcutsOpen: false }));
          return;
        }
      }

      const mod = e.ctrlKey || e.metaKey;

      // Ctrl/Cmd + K -> Command Palette
      if (mod && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setState((p) => ({
          ...p,
          commandPaletteOpen: !p.commandPaletteOpen || p.commandPaletteMode !== "commands",
          commandPaletteMode: "commands",
        }));
        return;
      }

      // Ctrl/Cmd + P -> Quick File Search
      if (mod && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "p") {
        e.preventDefault();
        setState((p) => ({
          ...p,
          commandPaletteOpen: !p.commandPaletteOpen || p.commandPaletteMode !== "files",
          commandPaletteMode: "files",
        }));
        return;
      }

      // Ctrl + ` -> Toggle Terminal
      if (e.ctrlKey && !e.shiftKey && !e.altKey && e.key === "`") {
        e.preventDefault();
        setState((p) => ({
          ...p,
          mode: "workspace",
          terminalOpen: !p.terminalOpen,
        }));
        return;
      }

      // Ctrl + E -> Toggle Explorer
      if (mod && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "e") {
        e.preventDefault();
        setState((p) => ({ ...p, explorerOpen: !p.explorerOpen }));
        return;
      }

      // Ctrl + W -> Close Active Tab (when in workspace mode and not in an unrelated input)
      if (mod && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "w") {
        if (state.mode === "workspace" && state.activeTab) {
          e.preventDefault();
          closeTab(state.activeTab);
          return;
        }
      }

      if (isInput) return;

      if (e.key === "?") {
        e.preventDefault();
        setState((p) => ({ ...p, shortcutsOpen: !p.shortcutsOpen }));
        return;
      }

      if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        setMode(state.mode === "workspace" ? "recruiter" : "workspace");
        return;
      }

      if (e.key === "t" || e.key === "T") {
        e.preventDefault();
        toggleDarkMode();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    state.mode,
    state.commandPaletteOpen,
    state.commandPaletteMode,
    state.profileModalOpen,
    state.shortcutsOpen,
    state.activeTab,
    setState,
    setMode,
    toggleDarkMode,
    closeTab,
  ]);
}
