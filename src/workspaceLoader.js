let WorkspacePage = null;
let pending = null;

export const loadWorkspace = () =>
  (pending ??= import("./pages/WorkspacePage").then((m) => (WorkspacePage = m.default)));

export const loadedWorkspace = () => WorkspacePage;
