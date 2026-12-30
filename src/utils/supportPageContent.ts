import { readFileSync } from 'node:fs';
import path from 'node:path';
import { renderPageMarkdown } from './renderPageMarkdown';
import { stripFrontmatter } from './contentPages';

export interface SupportSegment {
  kind: 'markdown' | 'card';
  html: string;
}

export interface SupportCardColumn {
  labelHtml: string;
  cardHtml: string;
  footerHtml?: string;
}

export interface SupportPageLayout {
  before: SupportSegment[];
  columns: SupportCardColumn[];
  after: SupportSegment[];
}

function isH2OnlyHtml(html: string): boolean {
  return /^<h2\b[\s\S]*<\/h2>\s*$/i.test(html.trim());
}

/** When intro copy and `## Section` share one markdown chunk before a card, split the trailing h2. */
function peelTrailingH2(html: string): { body: string; labelHtml: string } {
  const match = html.trim().match(/^([\s\S]*?)(<h2\b[\s\S]*?<\/h2>)\s*$/i);
  if (!match) {
    return { body: html, labelHtml: '' };
  }
  return { body: (match[1] ?? '').trim(), labelHtml: (match[2] ?? '').trim() };
}

function projectRoot(): string {
  return process.cwd();
}

function supportCardInnerToMarkdown(inner: string): string {
  return inner
    .trim()
    .split('\n')
    .map((line) => `> ${line}`)
    .join('\n');
}

function parseSupportCardAttributes(raw: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const re = /(\w+)="([^"]*)"/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(raw))) {
    attrs[match[1]!] = match[2]!;
  }
  return attrs;
}

function supportCardAttrsToMarkdown(attrs: Record<string, string>): string {
  const title = attrs.title ?? '';
  const description = attrs.description ?? '';
  const link = attrs.link ?? '/';
  const linkText = attrs.linkText ?? 'Open';
  return `> **${title}**\n>\n> ${description}\n>\n> [${linkText}](${link})`;
}

type BodyToken =
  | { kind: 'markdown'; source: string }
  | { kind: 'card'; html: string };

function tokenizeSupportBody(body: string): BodyToken[] {
  const tokens: BodyToken[] = [];
  const re = /<support-card\s+([^/]*)\/>|<card>\s*([\s\S]*?)\s*<\/card>/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = re.exec(body))) {
    if (match.index > lastIndex) {
      const markdown = body.slice(lastIndex, match.index).trim();
      if (markdown) {
        tokens.push({ kind: 'markdown', source: markdown });
      }
    }

    if (match[1] !== undefined) {
      const attrs = parseSupportCardAttributes(match[1]);
      tokens.push({
        kind: 'card',
        html: renderPageMarkdown(supportCardAttrsToMarkdown(attrs)),
      });
    } else {
      tokens.push({
        kind: 'card',
        html: renderPageMarkdown(supportCardInnerToMarkdown(match[2] ?? '')),
      });
    }

    lastIndex = re.lastIndex;
  }

  const tail = body.slice(lastIndex).trim();
  if (tail) {
    tokens.push({ kind: 'markdown', source: tail });
  }

  return tokens;
}

export function parseSupportPageSegments(): SupportSegment[] {
  const filePath = path.join(projectRoot(), 'content/pages/support.md');
  const raw = readFileSync(filePath, 'utf8');
  const body = stripFrontmatter(raw);

  return tokenizeSupportBody(body).map((token) =>
    token.kind === 'card'
      ? { kind: 'card', html: token.html }
      : { kind: 'markdown', html: renderPageMarkdown(token.source) },
  );
}

/** Groups intro markdown, horizontal card columns (h2 + card), and footer markdown. */
export function layoutSupportPageSegments(segments: SupportSegment[]): SupportPageLayout {
  const before: SupportSegment[] = [];
  const columns: SupportCardColumn[] = [];
  const after: SupportSegment[] = [];
  let pendingLabelHtml = '';

  for (let i = 0; i < segments.length; i += 1) {
    const segment = segments[i]!;
    const next = segments[i + 1];

    if (segment.kind === 'markdown' && next?.kind === 'card') {
      if (isH2OnlyHtml(segment.html)) {
        pendingLabelHtml = segment.html;
        continue;
      }

      const peeled = peelTrailingH2(segment.html);
      if (peeled.labelHtml) {
        if (peeled.body) {
          before.push({ kind: 'markdown', html: peeled.body });
        }
        pendingLabelHtml = peeled.labelHtml;
        continue;
      }
    }

    if (segment.kind === 'card') {
      let footerHtml: string | undefined;
      const following = segments[i + 1];
      if (following?.kind === 'markdown' && !isH2OnlyHtml(following.html)) {
        footerHtml = following.html;
        i += 1;
      }

      columns.push({
        labelHtml: pendingLabelHtml,
        cardHtml: segment.html,
        footerHtml,
      });
      pendingLabelHtml = '';
      continue;
    }

    if (pendingLabelHtml) {
      before.push({ kind: 'markdown', html: pendingLabelHtml });
      pendingLabelHtml = '';
    }

    if (columns.length > 0) {
      after.push(segment);
    } else {
      before.push(segment);
    }
  }

  if (pendingLabelHtml) {
    before.push({ kind: 'markdown', html: pendingLabelHtml });
  }

  return { before, columns, after };
}

export function readPageMarkdownSource(filename: string): string {
  const filePath = path.join(projectRoot(), 'content/pages', filename);
  return readFileSync(filePath, 'utf8');
}