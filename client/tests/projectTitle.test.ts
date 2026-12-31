import { describe, expect, it } from 'vitest';
import { projectTitle } from '../src/utils/projectTitle';
import config from '../src-tauri/tauri.conf.json';

describe('G7 desktop identity', () => {
  it('keeps the startup, taskbar and tray names aligned without changing the project key', () => {
    const project = { name: 'MaaPetit', version: '1.2.3' };
    expect(config.app.windows.find(w => w.label === 'main')?.title).toBe('MaaPetit-G7');
    expect(projectTitle(project)).toEqual({ name: 'MaaPetit-G7', title: 'MaaPetit-G7 1.2.3' });
    expect(projectTitle({ name: project.name }).title).toBe('MaaPetit-G7');
    expect(project.name).toBe('MaaPetit');
  });

  it('respects an explicit localized title and keeps other project names', () => {
    expect(projectTitle({ name: 'MaaPetit', title: '$title' }, { title: '自定义' }))
      .toEqual({ name: 'MaaPetit-G7', title: '自定义' });
    expect(projectTitle({ name: 'Example', version: '2' }))
      .toEqual({ name: 'Example', title: 'Example 2' });
  });
});
