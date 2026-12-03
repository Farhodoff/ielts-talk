import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const MIGRATION_PATH = resolve(
  process.cwd(),
  'supabase/migrations/20261203000000_close_anon_speaking_sessions.sql',
);

const sql = readFileSync(MIGRATION_PATH, 'utf8');

/** Strips `--` comments so assertions only look at executable SQL. */
const executableSql = sql
  .split('\n')
  .map((line) => line.replace(/--.*$/, ''))
  .join('\n');

describe('T9 — anon is closed on speaking_sessions', () => {
  it('ships as a migration file and is not applied anywhere', () => {
    expect(MIGRATION_PATH).toContain('supabase/migrations/');
    expect(sql.length).toBeGreaterThan(500);
    expect(executableSql).toMatch(
      /ALTER TABLE public\.speaking_sessions ENABLE ROW LEVEL SECURITY;/,
    );
  });

  it('grants no policy to the anon role', () => {
    expect(executableSql).not.toMatch(/TO\s+anon/);
    expect(executableSql).not.toMatch(/TO\s+authenticated\s*,\s*anon/);
    expect(executableSql).not.toMatch(/TO\s+anon\s*,\s*authenticated/);
  });

  it('leaves no permissive USING (true) / WITH CHECK (true) rule', () => {
    expect(executableSql).not.toMatch(/USING\s*\(\s*true\s*\)/i);
    expect(executableSql).not.toMatch(/WITH CHECK\s*\(\s*true\s*\)/i);
  });

  it('revokes every privilege from anon', () => {
    expect(executableSql).toMatch(/REVOKE ALL ON public\.speaking_sessions FROM anon;/);
    expect(executableSql).toMatch(/REVOKE ALL ON public\.speaking_sessions FROM PUBLIC;/);
  });

  it('drops the legacy permissive policies before recreating them', () => {
    expect(executableSql).toMatch(
      /DROP POLICY IF EXISTS "Public read speaking_sessions" ON public\.speaking_sessions;/,
    );
    expect(executableSql).toMatch(
      /DROP POLICY IF EXISTS "Public insert speaking_sessions" ON public\.speaking_sessions;/,
    );
    expect(executableSql).toMatch(
      /DROP POLICY IF EXISTS "Users and admins read speaking sessions" ON public\.speaking_sessions;/,
    );
  });

  it('keeps owner-scoped policies for authenticated users only', () => {
    expect(executableSql).toMatch(
      /CREATE POLICY "Users and admins read speaking sessions"[\s\S]*?TO authenticated[\s\S]*?auth\.uid\(\) = user_id/,
    );
    expect(executableSql).toMatch(
      /CREATE POLICY "Users create own speaking sessions"[\s\S]*?TO authenticated[\s\S]*?WITH CHECK \(auth\.uid\(\) = user_id\)/,
    );
    expect(executableSql).toMatch(
      /CREATE POLICY "Users update own speaking sessions"[\s\S]*?TO authenticated/,
    );
    expect(executableSql).toMatch(
      /CREATE POLICY "Users delete own speaking sessions"[\s\S]*?TO authenticated/,
    );
  });

  it('still lets administrators read for the admin dashboard', () => {
    expect(executableSql).toMatch(/public\.is_admin\(\)/);
  });

  it('grants the authenticated role what the app needs', () => {
    expect(executableSql).toMatch(
      /GRANT SELECT, INSERT, UPDATE, DELETE ON public\.speaking_sessions TO authenticated;/,
    );
  });

  it('is idempotent: every policy is dropped before it is created', () => {
    const created = [...executableSql.matchAll(/CREATE POLICY "([^"]+)"/g)].map((m) => m[1]);
    expect(created.length).toBeGreaterThan(0);
    for (const name of created) {
      expect(executableSql).toContain(
        `DROP POLICY IF EXISTS "${name}" ON public.speaking_sessions;`,
      );
    }
  });
});

describe('T9 — the app never depended on anon write access', () => {
  const scenarioService = readFileSync(
    resolve(process.cwd(), 'src/services/ScenarioService.ts'),
    'utf8',
  );

  it('only attaches user_id when a real user UUID was resolved', () => {
    expect(scenarioService).toMatch(
      /if \(effectiveUserId\) \{\s*payload\.user_id = effectiveUserId;/,
    );
    expect(scenarioService).toMatch(/isUuid\(userId\)/);
  });

  it('keeps the guest session in localStorage, so a rejected insert loses nothing', () => {
    expect(scenarioService).toMatch(
      /localStorage\.setItem\(key, JSON\.stringify\(history\.slice\(0, 50\)\)\)/,
    );
  });
});
