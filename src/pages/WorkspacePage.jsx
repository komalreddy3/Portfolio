import React from "react";
import { AppContextProvider } from "../context/AppContext";
import { useKeyboardShortcuts } from "../hooks/useKeyboardShortcuts";
import TopHUD from "../components/common/TopHUD";
import Workspace from "../components/layout/Workspace";
import IdentityModal from "../components/common/IdentityModal";
import CommandPalette from "../components/common/CommandPalette";
import "../workspace/workspace.css";

function WorkspaceApp() {
  useKeyboardShortcuts();

  return (
    <div className="app-root workspace-app-root">
      <TopHUD />
      <Workspace />
      <IdentityModal />
      <CommandPalette />
    </div>
  );
}

export default function WorkspacePage() {
  return (
    <div className="ws-root">
      <AppContextProvider>
        <WorkspaceApp />
      </AppContextProvider>
    </div>
  );
}
