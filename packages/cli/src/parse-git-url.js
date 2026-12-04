/** @param {string} url */
export function parseGitUrl(url) {
  const normalized = url.trim();
  const isIdentifier = part => /^[A-Za-z0-9_.-]+$/.test(part)
    && part !== '.' && part !== '..' && !part.startsWith('-');
  if (!normalized.startsWith('http://') && !normalized.startsWith('https://') && !normalized.includes('@') && normalized.includes('/')) {
    const parts = normalized.split('/');
    if (parts.length === 2 && parts.every(isIdentifier)) {
      return { owner: parts[0], repo: parts[1] };
    }
  }
  const match = normalized.match(/(?:github\.com[\/:])([^\/]+)\/([^\/]+?)(?:\.git)?\/?$/);
  if (match) {
    const owner = match[1];
    const repo = match[2].replace(/\.git$/, '');
    if (isIdentifier(owner) && isIdentifier(repo)) {
      return { owner, repo };
    }
  }
  throw new Error(`Unsupported Git repository URL or identifier "${url}". Use "owner/repo" or a GitHub HTTPS/SSH URL.`);
}
