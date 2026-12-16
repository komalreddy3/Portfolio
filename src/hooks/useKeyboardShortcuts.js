import { useEffect } from "react";
import { useAppContext } from "../context/AppContext";

export function useKeyboardShortcuts() {
  const { state, setState, toggleDarkMode, closeTab } = useAppContext();

  useEffect(() => {
    const handleKeyDown = (e) => {
      const targetTag = e.target?.tagName?.toLowerCase();
      const isInput =
        targetTag === "input" ||
        targetTag === "textarea" ||
        e.target?.isContentEditable;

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

      if (mod && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setState((p) => ({
          ...p,
          commandPaletteOpen: !p.commandPaletteOpen || p.commandPaletteMode !== "commands",
          commandPaletteMode: "commands",
        }));
        return;
      }

      if (mod && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "p") {
        e.preventDefault();
        setState((p) => ({
          ...p,
          commandPaletteOpen: !p.commandPaletteOpen || p.commandPaletteMode !== "files",
          commandPaletteMode: "files",
        }));
        return;
      }

      if (e.ctrlKey && !e.shiftKey && !e.altKey && e.key === "`") {
        e.preventDefault();
        setState((p) => ({
          ...p,
          terminalOpen: !p.terminalOpen,
        }));
        return;
      }

      if (mod && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "e") {
        e.preventDefault();
        setState((p) => ({ ...p, explorerOpen: !p.explorerOpen }));
        return;
      }

      if (mod && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "w") {
        if (state.activeTab) {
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

      if (e.key === "t" || e.key === "T") {
        e.preventDefault();
        toggleDarkMode();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    state.commandPaletteOpen,
    state.commandPaletteMode,
    state.profileModalOpen,
    state.shortcutsOpen,
    state.activeTab,
    setState,
    toggleDarkMode,
    closeTab,
  ]);
}
