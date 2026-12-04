import '@testing-library/jest-dom';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { AppContextProvider } from './context/AppContext';
import App from './App';
import { getNode, listDirectory } from './virtualFS';
import { runCommand, commandRegistry } from './commands/registry';

describe('Virtual File System (VFS)', () => {
  test('has core files, only retained projects, and reverse chronological experience', () => {
    expect(getNode('/')).toBe('DIR');
    expect(getNode('/README.md')).toBeTruthy();
    expect(getNode('/projects/attendance-go.md')).toBeTruthy();
    expect(getNode('/projects/mrs.md')).toBeTruthy();
    expect(getNode('/projects/simon-game.md')).toBeTruthy();

    // Removed projects must not exist
    expect(getNode('/projects/counter-app.md')).toBeNull();
    expect(getNode('/projects/dice-game.md')).toBeNull();
    expect(getNode('/projects/drum-kit.md')).toBeNull();
    expect(getNode('/projects/keeper-app.md')).toBeNull();

    // Experience in reverse chronological order
    const expFiles = listDirectory('/experience').map((f) => f.name);
    expect(expFiles).toEqual(['appzoy.md', 'devtron-sde.md', 'devtron-intern.md']);
  });
});

describe('Terminal & Career Git Command Registry', () => {
  test('executes whoami, git status, git log --reverse, and git diff', () => {
    let state = {
      cwd: '/',
      terminalOutput: [],
      commandHistory: [],
      openTabs: ['/README.md'],
      activeTab: '/README.md',
      recentFiles: ['/README.md'],
      activeGitBranch: 'main',
    };
    const setState = (fn) => {
      state = typeof fn === 'function' ? fn(state) : fn;
    };

    expect(commandRegistry.git).toBeDefined();

    runCommand('whoami', { state, setState });
    expect(state.terminalOutput.some((l) => l.text.includes('Role      : Software Engineer'))).toBe(true);

    runCommand('git status', { state, setState });
    expect(state.terminalOutput.some((l) => l.text.includes('Working tree: clean'))).toBe(true);

    runCommand('git log --oneline --reverse', { state, setState });
    const logLines = state.terminalOutput.filter((l) => l.text.includes('1a08f3d') || l.text.includes('8f21a9c'));
    expect(logLines[0].text).toContain('1a08f3d');

    runCommand('git diff', { state, setState });
    expect(state.activeTab).toBe('/git/diff');
  });
});

describe('Developer Workspace & Recruiter UI Integration', () => {
  test('renders Software Engineer identity and opens /etc/developer/identity modal', () => {
    render(
      <AppContextProvider>
        <App />
      </AppContextProvider>
    );

    expect(screen.getAllByText('Komal Reddy').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Software Engineer').length).toBeGreaterThan(0);

    const identityBtn = screen.getByLabelText(/Open developer identity modal/i);
    fireEvent.click(identityBtn);
    expect(screen.getByText(/cat \/etc\/developer\/identity/i)).toBeInTheDocument();
    expect(screen.getAllByText('Software Engineer at AppZoy').length).toBeGreaterThan(0);
  });

  test('switches to Recruiter view with updated experience, education, and projects', () => {
    render(
      <AppContextProvider>
        <App />
      </AppContextProvider>
    );

    const recruiterTab = screen.getByRole('tab', { name: /Recruiter/i });
    fireEvent.click(recruiterTab);
    expect(screen.getByText('What I Focus On')).toBeInTheDocument();
    expect(screen.getAllByText(/9\.43/).length).toBeGreaterThan(0);
    expect(screen.getByText('School Attendance Management')).toBeInTheDocument();
    expect(screen.queryByText('Counter App')).not.toBeInTheDocument();
  });
});
