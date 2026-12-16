import '@testing-library/jest-dom';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { AppContextProvider } from './context/AppContext';
import App from './App';
import { getNode, listDirectory } from './virtualFS';
import { runCommand, commandRegistry } from './commands/registry';

beforeAll(() => {
  window.scrollTo = jest.fn();
});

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

describe('Portfolio Homepage & Preserved Developer Workspace', () => {
  test('renders professional portfolio as the primary experience', () => {
    window.location.hash = '#/';
    render(
      <AppContextProvider>
        <App />
      </AppContextProvider>
    );

    expect(screen.getAllByText('Komal Reddy').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Software Engineer').length).toBeGreaterThan(0);
    expect(screen.getByText(/I build software and backend systems that solve real-world problems/i)).toBeInTheDocument();
    expect(screen.getByText(/Medical Imaging & DICOM Processing Pipeline/i)).toBeInTheDocument();
    expect(screen.getByText(/School Attendance Management/i)).toBeInTheDocument();
    expect(screen.getByText(/Explore my workspace/i)).toBeInTheDocument();
  });

  test('navigates to project detail page and engineering reader', () => {
    window.location.hash = '#/projects/attendance-go';
    render(
      <AppContextProvider>
        <App />
      </AppContextProvider>
    );

    expect(screen.getByRole('heading', { name: /School Attendance Management/i })).toBeInTheDocument();
    expect(screen.getByText(/Engineering Decisions/i)).toBeInTheDocument();

    window.location.hash = '#/engineering/reader-layout-preview';
    render(
      <AppContextProvider>
        <App />
      </AppContextProvider>
    );

    expect(screen.getByText(/Article Reader Layout & Formatting Reference/i)).toBeInTheDocument();
  });

  test('navigates to Workspace and preserves identity modal and Recruiter view', () => {
    window.location.hash = '#/workspace';
    render(
      <AppContextProvider>
        <App />
      </AppContextProvider>
    );

    const identityBtn = screen.getByLabelText(/Open developer identity modal/i);
    fireEvent.click(identityBtn);
    expect(screen.getByText(/cat \/etc\/developer\/identity/i)).toBeInTheDocument();
    expect(screen.getAllByText('Software Engineer at AppZoy').length).toBeGreaterThan(0);

    fireEvent.click(screen.getByLabelText(/Close developer identity modal/i));

    const recruiterTab = screen.getByRole('tab', { name: /Recruiter/i });
    fireEvent.click(recruiterTab);
    expect(screen.getByText('What I Focus On')).toBeInTheDocument();
    expect(screen.getAllByText(/9\.43/).length).toBeGreaterThan(0);
    expect(screen.getByText('School Attendance Management')).toBeInTheDocument();
  });
});
