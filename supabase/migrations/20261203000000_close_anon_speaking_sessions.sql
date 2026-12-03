-- ============================================================================
-- 20261203000000_close_anon_speaking_sessions.sql
--
-- TASKS.md T9 — close the anonymous SELECT/INSERT surface on
-- public.speaking_sessions.
--
-- WHY
-- ---
-- 20260812_speaking_sessions_and_scenarios.sql created the table with
-- `USING (true)` / `WITH CHECK (true)` policies ("Public read/insert/update
-- speaking_sessions"), i.e. the anon role could read and write every row.
-- 20260907000000_fix_admin_sessions_rls_and_rpc.sql then re-created the read
-- policy `TO authenticated, anon` and granted `SELECT ... TO anon`, so an
-- unauthenticated visitor could still list session rows (scores, feedback,
-- transcripts) straight from the REST API.
--
-- 20260912000000_harden_admin_rpcs_and_profile_privileges.sql already moved the
-- read policy to `TO authenticated` and revoked anon SELECT, but it left the
-- anon INSERT path and the anon table grants in place, and any environment that
-- still carries the older permissive policies keeps the hole open. This
-- migration is the single, idempotent statement of the intended state.
--
-- WHAT THE APPLICATION ACTUALLY DOES (checked before writing this)
-- ---------------------------------------------------------------
-- src/services/ScenarioService.ts:saveSessionResult() and
-- src/hooks/useSessions.ts:addCoachSession() both resolve the user first and
-- only attach `user_id` when a real UUID user is found. A guest therefore
-- inserts a row with no user_id — that insert is an anon INSERT, it has no
-- policy to satisfy today, and the error is swallowed by a try/catch while the
-- session is still kept in localStorage. So no signed-in flow depends on anon
-- write access, and closing it changes no working path. Guests keep their
-- history locally.
--
-- NOT APPLIED TO ANY DATABASE. File only, per the task rules.
-- ============================================================================

-- 1. Make sure RLS is on. -----------------------------------------------------
ALTER TABLE public.speaking_sessions ENABLE ROW LEVEL SECURITY;

-- 2. Drop every permissive policy this table has carried over its history, so
--    no leftover `USING (true)` rule survives the rewrite. ---------------------
DROP POLICY IF EXISTS "Public read speaking_sessions" ON public.speaking_sessions;
DROP POLICY IF EXISTS "Public insert speaking_sessions" ON public.speaking_sessions;
DROP POLICY IF EXISTS "Public update speaking_sessions" ON public.speaking_sessions;
DROP POLICY IF EXISTS "Users read own speaking sessions" ON public.speaking_sessions;
DROP POLICY IF EXISTS "Users create own speaking sessions" ON public.speaking_sessions;
DROP POLICY IF EXISTS "Users update own speaking sessions" ON public.speaking_sessions;
DROP POLICY IF EXISTS "Users delete own speaking sessions" ON public.speaking_sessions;
DROP POLICY IF EXISTS "Users can read own speaking sessions" ON public.speaking_sessions;
DROP POLICY IF EXISTS "Users can insert own speaking sessions" ON public.speaking_sessions;
DROP POLICY IF EXISTS "Users and admins read speaking sessions" ON public.speaking_sessions;
DROP POLICY IF EXISTS "Users and admins manage speaking sessions" ON public.speaking_sessions;
DROP POLICY IF EXISTS select_own_speaking ON public.speaking_sessions;
DROP POLICY IF EXISTS insert_own_speaking ON public.speaking_sessions;

-- 3. Authenticated-only policies. The owner sees and writes their own rows;
--    administrators keep the oversight access the admin dashboard needs. ------
CREATE POLICY "Users and admins read speaking sessions"
  ON public.speaking_sessions
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Users create own speaking sessions"
  ON public.speaking_sessions
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users update own speaking sessions"
  ON public.speaking_sessions
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users delete own speaking sessions"
  ON public.speaking_sessions
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- 4. Table-level grants: anon gets nothing, on any verb. ----------------------
REVOKE ALL ON public.speaking_sessions FROM anon;
REVOKE ALL ON public.speaking_sessions FROM PUBLIC;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.speaking_sessions TO authenticated;
GRANT ALL ON public.speaking_sessions TO service_role;

-- 5. Verification helper: after applying, this must return zero rows. ---------
--    SELECT polname, polcmd, polroles::regrole[]
--      FROM pg_policy
--     WHERE polrelid = 'public.speaking_sessions'::regclass
--       AND 0 = ANY (SELECT oid FROM pg_roles WHERE rolname = 'anon');
--
--    And this must list only `authenticated` / `service_role`:
--    SELECT grantee, privilege_type
--      FROM information_schema.role_table_grants
--     WHERE table_name = 'speaking_sessions';
