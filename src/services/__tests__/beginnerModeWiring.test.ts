import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (rel: string) => readFileSync(resolve(process.cwd(), rel), 'utf8');

/**
 * These are wiring tests, not behaviour tests: they guard the seam where the
 * T6/T7/T9 code is actually reached from the running app. A unit test that only
 * proves a function works says nothing about whether anything ever calls it.
 */
describe('T6 — the 60-minute block is reachable from the plan page', () => {
  it('PersonalPlanPage renders the daily block card', () => {
    const page = read('src/pages/PersonalPlanPage.tsx');
    expect(page).toContain("from '../components/plan/DailyBlockPlanCard'");
    expect(page).toContain('<DailyBlockPlanCard />');
  });

  it('the card calls generateDailyBlockPlan with the review ladder', () => {
    const card = read('src/components/plan/DailyBlockPlanCard.tsx');
    expect(card).toContain('AdaptivePlanService.generateDailyBlockPlan');
    expect(card).toContain('dueGrammarReviews: GrammarReviewStorage.load');
    expect(card).toContain('completedGrammarTopicIds');
  });

  it('the card needs no AI call to render', () => {
    const card = read('src/components/plan/DailyBlockPlanCard.tsx');
    expect(card).not.toContain('callSelectedAIProvider');
    expect(card).not.toContain('fetch(');
  });
});

describe('T7 — a wrong grammar answer starts the ladder', () => {
  it('IeltsGrammarMaster records the mistake on a wrong answer', () => {
    const component = read('src/components/ielts/IeltsGrammarMaster.tsx');
    expect(component).toContain('GrammarReviewStorage.recordMistake');
    expect(component).toContain('buildGrammarReviewSchedule');
    // the call sits in the wrong-answer branch, next to the hard status
    const wrongBranch = component.slice(
      component.indexOf("setItemStatus(currentItem.topic.id, 'hard')"),
    );
    expect(wrongBranch.indexOf('GrammarReviewStorage.recordMistake')).toBeGreaterThan(-1);
    expect(wrongBranch.indexOf('GrammarReviewStorage.recordMistake')).toBeLessThan(400);
  });

  it('a correct answer does not start a ladder', () => {
    const component = read('src/components/ielts/IeltsGrammarMaster.tsx');
    const correctBranch = component.slice(
      component.indexOf("setItemStatus(currentItem.topic.id, 'mastered')"),
      component.indexOf("setItemStatus(currentItem.topic.id, 'hard')"),
    );
    expect(correctBranch).not.toContain('recordMistake');
  });
});

describe('T9 — the app no longer writes speaking_sessions without an owner', () => {
  it('ScenarioService returns before the insert when there is no user', () => {
    const service = read('src/services/ScenarioService.ts');
    const guard = service.indexOf('if (!effectiveUserId) {');
    const insert = service.indexOf(".from('speaking_sessions').insert(payload)");
    expect(guard).toBeGreaterThan(-1);
    expect(insert).toBeGreaterThan(guard);
  });

  it('useSessions refuses the speaking_sessions insert without a uuid owner', () => {
    const hook = read('src/hooks/useSessions.ts');
    expect(hook).toContain('if (!activeUserId || !isUuid(activeUserId)) {');
    const guard = hook.indexOf('if (!activeUserId || !isUuid(activeUserId)) {');
    const insert = hook.indexOf(".from('speaking_sessions').insert(speakingPayload)");
    expect(insert).toBeGreaterThan(guard);
  });

  it('the migration file closes anon on speaking_sessions', () => {
    const sql = read('supabase/migrations/20261203000000_close_anon_speaking_sessions.sql');
    expect(sql).toMatch(/REVOKE[\s\S]*FROM\s+anon/i);
    expect(sql).toMatch(/speaking_sessions/i);
    expect(sql).toMatch(/TO\s+authenticated/i);
  });
});
