export type Lang = 'ru' | 'en';

export const REPO_URL =
  import.meta.env.PUBLIC_REPO_URL || 'https://github.com/MerinPrime/logic-arrows-info';

export function issueUrl(template: 'map' | 'mod' | 'project' | 'tech' | 'bug'): string {
  return `${REPO_URL}/issues/new?template=${template}.yml`;
}

export const GAME_URL = 'https://logic-arrows.io';
