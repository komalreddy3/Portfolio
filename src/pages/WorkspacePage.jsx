import React from "react";
import { useAppContext } from "../context/AppContext";
import { useKeyboardShortcuts } from "../hooks/useKeyboardShortcuts";
import TopHUD from "../components/common/TopHUD";
import Workspace from "../components/layout/Workspace";
import RecruiterView from "../components/recruiter/RecruiterView";
import IdentityModal from "../components/common/IdentityModal";
import CommandPalette from "../components/common/CommandPalette";

export default function WorkspacePage() {
  const { state } = useAppContext();

  useKeyboardShortcuts();

  return (
    <div className="app-root workspace-app-root">
      <TopHUD />
      {state.mode === "workspace" ? <Workspace /> : <RecruiterView />}
      <IdentityModal />
      <CommandPalette />
    </div>
  );
}
