import { productName } from '../../src-tauri/tauri.conf.json';
import { resolveI18nText } from '@/services/contentResolver';
import type { ProjectInterface } from '@/types/interface';

export { productName };

// Keep the project key intact for configuration files, presets and migrations.
export function projectTitle(
  project: Pick<ProjectInterface, 'name' | 'title' | 'version'>,
  translations?: Record<string, string>,
) {
  const name = project.name === 'MaaPetit' ? productName : project.name;
  const title = project.title
    ? resolveI18nText(project.title, translations)
    : project.version ? `${name} ${project.version}` : name;
  return { name, title };
}
