import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import HomePage from "./site/HomePage";

import { loadWorkspace, loadedWorkspace } from "./workspaceLoader";

// workspace is a separate chunk
const LazyWorkspace = lazy(() => loadWorkspace().then((Page) => ({ default: Page })));

function WorkspaceRoute() {
  const Page = loadedWorkspace();
  if (Page) return <Page />;
  return (
    <Suspense fallback={<p style={{ padding: 24, fontFamily: "system-ui" }}>Loading the workspace…</p>}>
      <LazyWorkspace />
    </Suspense>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/workspace"
          element={<WorkspaceRoute />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
