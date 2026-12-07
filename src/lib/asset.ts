export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.replace(/\/+$/, '');
  if (path.startsWith('#')) {
    return `${cleanBase}/${path}`;
  }
  return `${cleanBase}/${path.replace(/^\/+/, '')}`;
}
