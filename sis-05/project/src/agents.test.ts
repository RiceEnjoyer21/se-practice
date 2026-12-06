// R1 (sis-05 risk register): AGENTS.md must forbid the destructive and unreviewed commands an agent
// on this Windows machine could otherwise run "within the task". Reads the file as text, no I/O at run time.
import { describe, expect, it } from 'vitest';
import agents from '../AGENTS.md?raw';

function section(title: string): string {
  const start = agents.indexOf(`## ${title}`);
  if (start < 0) return '';
  const next = agents.indexOf('\n## ', start + 1);
  return next < 0 ? agents.slice(start) : agents.slice(start, next);
}

describe('R1 AGENTS.md forbidden actions', () => {
  const forbidden = section('Forbidden actions');

  it('R1 has a Forbidden actions section', () => {
    expect(forbidden).not.toBe('');
  });

  for (const command of [
    'rm -rf',
    'git reset --hard',
    'git push --force',
    'git clean',
    'git checkout -- .',
    'Remove-Item -Recurse',
    'npx',
    '--host',
  ]) {
    it(`R1 forbids \`${command}\``, () => {
      expect(forbidden).toContain(command);
    });
  }

  it('R1 has no "outside this task" loophole for deleting files', () => {
    expect(forbidden).not.toMatch(/outside this task/i);
  });
});
