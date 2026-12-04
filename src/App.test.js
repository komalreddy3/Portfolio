import '@testing-library/jest-dom';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { AppContextProvider } from './context/AppContext';
import App from './App';
import { getNode, listDirectory } from './virtualFS';
import { runCommand, commandRegistry } from './commands/registry';

describe('Virtual File System (VFS)', () => {
  test('has root directory and core portfolio/git files', () => {
    expect(getNode('/')).toBe('DIR');
    expect(getNode('/README.md')).toBeTruthy();
    expect(getNode('/contact.md')).toBeTruthy();
    expect(getNode('/profile/about.md')).toBeTruthy();
    expect(getNode('/profile/skills.md')).toBeTruthy();
    expect(getNode('/profile/education.md')).toBeTruthy();
    expect(getNode('/git/graph')).toBe('SPECIAL_VIEW:GIT_GRAPH');
    expect(getNode('/git/diff')).toBe('SPECIAL_VIEW:GIT_DIFF');
  });

  test('lists directories and handles non-existent paths', () => {
    const rootFiles = listDirectory('/');
    const paths = rootFiles.map((f) => f.path);
    expect(paths).toContain('/README.md');
    expect(paths).toContain('/experience');
    expect(paths).toContain('/projects');
    expect(paths).toContain('/profile');
    expect(paths).toContain('/git');
    expect(getNode('/non_existent_file.xyz')).toBeNull();
  });
});

describe('Terminal & Simulated Git Command Registry', () => {
  test('registers all standard and git commands', () => {
    const requiredCmds = [
      'help',
      'whoami',
      'ls',
      'cd',
      'cat',
      'pwd',
      'skills',
      'projects',
      'experience',
      'education',
      'contact',
      'git',
      'history',
      'clear',
    ];
    requiredCmds.forEach((cmd) => {
      expect(commandRegistry[cmd]).toBeDefined();
    });
  });

  test('executes whoami and git simulated commands', () => {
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

    runCommand('whoami', { state, setState });
    expect(state.terminalOutput.some((l) => l.text.includes('Komal Reddy'))).toBe(true);

    runCommand('git status', { state, setState });
    expect(state.terminalOutput.some((l) => l.text.includes('On branch main'))).toBe(true);

    runCommand('git log --graph --oneline', { state, setState });
    expect(state.activeTab).toBe('/git/graph');

    runCommand('git diff', { state, setState });
    expect(state.activeTab).toBe('/git/diff');
  });
});

describe('Developer Workspace & Recruiter UI Integration', () => {
  test('renders top navigation, workspace, and opens identity modal on avatar click', () => {
    render(
      <AppContextProvider>
        <App />
      </AppContextProvider>
    );

    expect(screen.getByText('Komal Reddy')).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Workspace/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Recruiter/i })).toBeInTheDocument();

    const identityBtn = screen.getByLabelText(/Open developer identity modal/i);
    fireEvent.click(identityBtn);
    expect(screen.getByText(/cat \/etc\/developer\/identity/i)).toBeInTheDocument();
  });

  test('switches between Workspace and Recruiter views with education details', () => {
    render(
      <AppContextProvider>
        <App />
      </AppContextProvider>
    );

    const recruiterTab = screen.getByRole('tab', { name: /Recruiter/i });
    fireEvent.click(recruiterTab);
    expect(screen.getByText('Core Engineering Focus')).toBeInTheDocument();
    expect(screen.getAllByText(/9\.43/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Institute Gold Medal/i).length).toBeGreaterThan(0);

    const workspaceTab = screen.getByRole('tab', { name: /Workspace/i });
    fireEvent.click(workspaceTab);
    expect(screen.getByRole('main', { name: /Developer Workspace/i })).toBeInTheDocument();
  });

  test('opens command palette with Ctrl+K and toggles theme', () => {
    render(
      <AppContextProvider>
        <App />
      </AppContextProvider>
    );

    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    expect(screen.getByPlaceholderText(/Search commands/i)).toBeInTheDocument();

    const themeBtn = screen.getByLabelText(/Switch to (dark|light) mode/i);
    fireEvent.click(themeBtn);
    expect(document.documentElement.getAttribute('data-theme')).toBeTruthy();
  });
});
