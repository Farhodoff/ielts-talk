import { ensurePasswordRecoverySession } from '../services/PasswordRecoveryService';
import { isPasswordRecoveryLocation } from '../utils/passwordRecovery';
import { Loader2, Lock, Mail, User, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import ForgotPasswordModal from '../components/auth/ForgotPasswordModal';
import { AppLogo } from '../components/AppLogo';
import { motion, AnimatePresence } from 'framer-motion';
import { safeLocalStorage } from '../utils/storage/safeLocalStorage';

const formatAuthError = (err: unknown): string => {
  if (!err) return 'Xatolik yuz berdi';
  const message =
    err instanceof Error
      ? err.message
      : typeof (err as { message?: unknown })?.message === 'string'
        ? (err as { message: string }).message
        : String(err);
  const lower = message.toLowerCase();

  if (lower.includes('invalid login credentials') || lower.includes('invalid credentials')) {
    return "Email yoki parol noto'g'ri kiritildi. Iltimos, ma'lumotlarni qaytadan tekshirib kiring.";
  }
  if (lower.includes('email not confirmed')) {
    return 'Email manzilingiz hali tasdiqlanmagan. Pochtangizga yuborilgan tasdiqlash xatini oching.';
  }
  if (lower.includes('provider is not enabled') || lower.includes('unsupported provider')) {
    return "Google bilan kirish hozircha Supabase'da yoqilmagan.";
  }
  if (lower.includes('user already registered') || lower.includes('already registered')) {
    return "Bu email manzil bilan allaqachon hisob ochilgan. 'Kirish' bo'limi orqali parolingiz bilan kiring.";
  }
  if (lower.includes('password should be at least') || lower.includes('password is too short')) {
    return "Parol kamida 6 ta belgidan iborat bo'lishi kerak.";
  }
  if (
    lower.includes('rate limit') ||
    lower.includes('over_email_send_rate_limit') ||
    lower.includes('security purposes')
  ) {
    return "Xavfsizlik chegarasi: juda ko'p urinish bo'ldi. Iltimos, biroz kuting (soatiga 3 tagacha limit mavjud).";
  }
  if (lower.includes('user not found') || lower.includes('user_not_found')) {
    return 'Bu email manziliga tegishli hisob topilmadi. Iltimos, emailni tekshirib qayta kiriting.';
  }
  if (lower.includes('network') || lower.includes('failed to fetch')) {
    return 'Internet ulanishida uzilish yuz berdi. Iltimos, tarmoq aloqangizni tekshiring.';
  }
  if (lower.includes('signup requires a valid password')) {
    return 'Iltimos, haqiqiy va xavfsiz parol kiriting.';
  }
  return message;
};

const AuthPage: React.FC<{ recovery?: boolean }> = ({ recovery = false }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const isRegisterPath =
    location.pathname === '/register' ||
    location.pathname === '/signup' ||
    searchParams.get('mode') === 'register' ||
    searchParams.get('mode') === 'signup';

  const [isLogin, setIsLogin] = useState(() => !isRegisterPath);
  const [isResetPassword, setIsResetPassword] = useState(
    () => recovery || isPasswordRecoveryLocation(window.location),
  );

  useEffect(() => {
    if (isRegisterPath) {
      setIsLogin(false);
    } else if (location.pathname === '/login' || searchParams.get('mode') === 'login') {
      setIsLogin(true);
    }

    if (recovery || isPasswordRecoveryLocation(window.location)) {
      setIsResetPassword(true);
    }
  }, [location.pathname, searchParams, isRegisterPath, recovery]);

  const [resetSuccess, setResetSuccess] = useState(false);
  const [recoveryReady, setRecoveryReady] = useState(false);
  const [recoveryProblem, setRecoveryProblem] = useState('');
  const [recoveryAttempt, setRecoveryAttempt] = useState(0);

  useEffect(() => {
    if (!isResetPassword) return;
    let active = true;
    setRecoveryReady(false);
    setRecoveryProblem('');
    ensurePasswordRecoverySession().then(
      () => {
        if (active) setRecoveryReady(true);
      },
      (err: unknown) => {
        if (active)
          setRecoveryProblem(
            err instanceof Error ? err.message : 'Tiklash sessiyasi ochilmadi. Yangi havola oling.',
          );
      },
    );
    return () => {
      active = false;
    };
  }, [isResetPassword, recoveryAttempt]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(true);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');

  // Password visibility toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Forgot password modal state
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  const handleGoogleLogin = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/ielts`,
        },
      });
      if (oauthError) throw oauthError;
    } catch (authError: unknown) {
      setError(formatAuthError(authError));
      setGoogleLoading(false);
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!isLogin || isResetPassword) {
      if (password !== confirmPassword) {
        setError('Kiritilgan parollar bir-biriga mos kelmadi');
        return;
      }
      if (!isResetPassword && !agreedToTerms) {
        setError('Foydalanish shartlari va Maxfiylik siyosatiga rozilik bildiring');
        return;
      }
    }

    setLoading(true);

    try {
      if (isResetPassword) {
        await ensurePasswordRecoverySession();
        const { error: resetErr } = await supabase.auth.updateUser({
          password,
        });
        if (resetErr) throw resetErr;
        setResetSuccess(true);
        return;
      }

      if (isLogin) {
        const { data: signInData, error: signInErr } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (signInErr) throw signInErr;

        if (signInData?.session?.user) {
          safeLocalStorage.setJSON('ielts_talk_user_cache', signInData.session.user);
          if (signInData.session.user.email) {
            safeLocalStorage.setItem('ielts_talk_user_email', signInData.session.user.email);
          }
          window.location.href = '/ielts';
          return;
        }
      } else {
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: {
              full_name: fullName.trim(),
              avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(fullName.trim() || email.trim())}`,
            },
          },
        });
        if (signUpError) throw signUpError;

        if (signUpData?.session?.user) {
          safeLocalStorage.setJSON('ielts_talk_user_cache', signUpData.session.user);
          if (signUpData.session.user.email) {
            safeLocalStorage.setItem('ielts_talk_user_email', signUpData.session.user.email);
          }
          window.location.href = '/ielts';
          return;
        }

        // Try automatic sign in
        try {
          const { data: loginData, error: loginErr } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
          });
          if (!loginErr && loginData?.session?.user) {
            safeLocalStorage.setJSON('ielts_talk_user_cache', loginData.session.user);
            if (loginData.session.user.email) {
              safeLocalStorage.setItem('ielts_talk_user_email', loginData.session.user.email);
            }
            window.location.href = '/ielts';
            return;
          }
        } catch {
          // Supabase email confirm flow
        }

        setIsRegistered(true);
      }
    } catch (authError: unknown) {
      if (
        isResetPassword &&
        authError instanceof Error &&
        /auth session missing|session.*expired|refresh token/i.test(authError.message)
      ) {
        setRecoveryReady(false);
        setRecoveryProblem('Tiklash sessiyasi tugagan. Yangi tiklash havolasini oling.');
      }
      setError(formatAuthError(authError));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen select-none items-center justify-center overflow-hidden bg-background p-4 font-sans text-foreground sm:p-6 md:p-8">
      {/* Ambient Sumi-e & Hanko Background Glows */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/10 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#C9A961]/10 blur-[130px]" />

      {/* Auth Card Container */}
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-[490px] rounded-3xl border border-border bg-card p-6 shadow-2xl sm:p-8 md:p-10"
      >
        {resetSuccess ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4 py-6 text-center"
          >
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/15 text-emerald-400 shadow-lg shadow-emerald-500/10">
              <Lock size={32} />
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
              Parol yangilandi!
            </h2>
            <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted-foreground">
              Yangi parolingiz muvaffaqiyatli saqlandi. Ilovaga qaytishingiz mumkin.
            </p>
            <div className="pt-4">
              <button
                onClick={() => {
                  window.location.assign('/ielts');
                }}
                className="flex h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-md shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Ilovaga qaytish
              </button>
            </div>
          </motion.div>
        ) : isRegistered ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4 py-6 text-center"
          >
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#C9A961]/30 bg-[#C9A961]/15 text-[#C9A961] shadow-lg shadow-[#C9A961]/10">
              <Mail size={32} />
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
              Emailingizni tekshiring!
            </h2>
            <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted-foreground">
              Biz <span className="font-semibold text-foreground">{email}</span> manziliga
              tasdiqlash xatini yubordik. Akkauntingizni faollashtirish uchun xatdagi link ustiga
              bosing va tizimga kiring.
            </p>
            <div className="space-y-2.5 pt-4">
              <button
                onClick={() => {
                  setIsRegistered(false);
                  setIsLogin(true);
                  navigate('/login', { replace: true });
                }}
                className="flex h-12 w-full cursor-pointer items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-md shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Kirish sahifasiga qaytish
              </button>
            </div>
          </motion.div>
        ) : (
          <>
            {/* Top Back Link */}
            <button
              type="button"
              onClick={() => navigate('/')}
              className="group mb-6 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-0.5" />
              <span>Bosh sahifaga qaytish</span>
            </button>

            {/* Brand Logo & Tagline */}
            <div className="mb-6 flex flex-col items-center text-center">
              {/* Torii Gate Brand Logo */}
              <div className="mb-4 cursor-pointer" onClick={() => navigate('/')}>
                <AppLogo size="lg" />
              </div>

              {/* Main Mode Heading */}
              <div className="mt-2 space-y-1">
                <h1 className="font-display text-2xl font-black tracking-tight text-foreground sm:text-[28px]">
                  {isResetPassword
                    ? "Yangi parol o'rnatish"
                    : isLogin
                      ? 'Hisobingizga kiring'
                      : "Ro'yxatdan o'tish"}
                </h1>
                <p className="mx-auto max-w-xs text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                  {isResetPassword
                    ? 'Akkauntingiz uchun yangi xavfsiz parol kiriting.'
                    : isLogin
                      ? "O'quv jarayoningizni davom ettirish uchun hisobingizga kiring"
                      : "Yangi hisob yarating va bepul o'rganishni boshlang"}
                </p>
              </div>
            </div>

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -6 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -6 }}
                  className="mb-4 flex items-center gap-2 rounded-xl border border-destructive/20 bg-destructive/10 p-3 text-xs text-destructive"
                >
                  <span className="shrink-0 text-sm">⚠️</span>
                  <span className="leading-snug">{error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            {isResetPassword && !recoveryReady && (
              <div
                className="space-y-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4"
                role="status"
              >
                <div className="flex items-start gap-2.5">
                  <span className="text-lg">ℹ️</span>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-foreground">
                      {recoveryProblem || 'Tiklash havolasi tekshirilmoqda…'}
                    </p>
                    {recoveryProblem && recoveryProblem.toLowerCase().includes('topilmadi') && (
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        Parolni yangilash uchun avval emailingizga tiklash havolasini yuborishingiz
                        va xatdagi havola orqali kirishingiz kerak.
                      </p>
                    )}
                  </div>
                </div>

                {recoveryProblem && (
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      className="cursor-pointer rounded-xl border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground transition-all hover:bg-secondary"
                      onClick={() => setRecoveryAttempt((attempt) => attempt + 1)}
                    >
                      Qayta tekshirish
                    </button>
                    <button
                      type="button"
                      className="flex cursor-pointer items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground shadow-sm transition-all hover:bg-primary/90"
                      onClick={() => setShowForgotPassword(true)}
                    >
                      <Mail size={14} />
                      <span>Yangi tiklash havolasini olish</span>
                    </button>
                  </div>
                )}
              </div>
            )}
            <form onSubmit={handleAuth} className="space-y-4">
              {/* Full Name field (Register only) */}
              {!isLogin && !isResetPassword && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-1.5"
                >
                  <label className="block text-xs font-semibold text-foreground">To'liq ism</label>
                  <div className="relative">
                    <User
                      size={18}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ism Familiyangizni kiriting"
                      required
                      className="h-12 w-full rounded-xl border border-border bg-background pl-11 pr-4 text-sm text-foreground shadow-xs outline-none transition-all placeholder:text-muted-foreground/60 hover:border-border/80 focus:border-primary"
                    />
                  </div>
                </motion.div>
              )}

              {/* Email field */}
              {!isResetPassword && (
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-foreground">
                    Email manzil
                  </label>
                  <div className="relative">
                    <Mail
                      size={18}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email manzilingizni kiriting"
                      autoComplete="email"
                      required
                      className="h-12 w-full rounded-xl border border-border bg-background pl-11 pr-4 text-sm text-foreground shadow-xs outline-none transition-all placeholder:text-muted-foreground/60 hover:border-border/80 focus:border-primary"
                    />
                  </div>
                </div>
              )}

              {/* Password field */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-foreground">
                  {isResetPassword ? 'Yangi parol' : 'Parol'}
                </label>
                <div className="relative">
                  <Lock
                    size={18}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={
                      isLogin || isResetPassword
                        ? 'Parolingizni kiriting'
                        : "Kamida 6 ta belgidan iborat bo'lsin"
                    }
                    autoComplete={isLogin && !isResetPassword ? 'current-password' : 'new-password'}
                    required
                    minLength={6}
                    className="h-12 w-full rounded-xl border border-border bg-background pl-11 pr-11 text-sm text-foreground shadow-xs outline-none transition-all placeholder:text-muted-foreground/60 hover:border-border/80 focus:border-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground transition-colors hover:text-foreground"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Confirm password for registration and recovery */}
              {(!isLogin || isResetPassword) && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-1.5"
                >
                  <label className="block text-xs font-semibold text-foreground">
                    Parolni tasdiqlang
                  </label>
                  <div className="relative">
                    <Lock
                      size={18}
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Parolingizni qayta kiriting"
                      autoComplete="new-password"
                      required
                      minLength={6}
                      className="h-12 w-full rounded-xl border border-border bg-background pl-11 pr-11 text-sm text-foreground shadow-xs outline-none transition-all placeholder:text-muted-foreground/60 hover:border-border/80 focus:border-primary"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground transition-colors hover:text-foreground"
                      tabIndex={-1}
                    >
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Terms & Privacy checkbox (Register only) */}
              {!isLogin && !isResetPassword && (
                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="mt-0.5 h-4 w-4 cursor-pointer rounded border-border bg-background text-primary accent-primary focus:ring-primary focus:ring-offset-0"
                  />
                  <label
                    htmlFor="terms"
                    className="cursor-pointer select-none text-xs leading-relaxed text-muted-foreground"
                  >
                    Men <span className="text-primary hover:underline">Foydalanish shartlari</span>{' '}
                    va <span className="text-primary hover:underline">Maxfiylik siyosati</span>{' '}
                    bilan tanishib chiqdim va roziman
                  </label>
                </div>
              )}

              {/* Forgot Password Link (Login only) */}
              {isLogin && !isResetPassword && (
                <div className="pt-0.5 text-right">
                  <button
                    type="button"
                    onClick={() => setShowForgotPassword(true)}
                    className="cursor-pointer text-xs text-muted-foreground transition-colors hover:text-primary sm:text-sm"
                  >
                    Parolni unutdingizmi?
                  </button>
                </div>
              )}

              {/* Submit Button */}
              <div className="space-y-3 pt-2">
                <button
                  type="submit"
                  disabled={loading || (isResetPassword && !recoveryReady)}
                  className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-md shadow-primary/25 transition-all hover:bg-primary/90 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : isResetPassword ? (
                    'Parolni yangilash'
                  ) : isLogin ? (
                    'Kirish'
                  ) : (
                    "Ro'yxatdan o'tish"
                  )}
                </button>

                {!isResetPassword && (
                  <>
                    <div className="relative flex items-center justify-center py-1">
                      <div className="w-full border-t border-border" />
                      <span className="bg-card px-3 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                        yoki
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleGoogleLogin}
                      disabled={loading || googleLoading}
                      className="flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-border bg-secondary/70 text-xs font-bold text-foreground shadow-xs transition-all hover:border-primary/40 hover:bg-secondary active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
                    >
                      {googleLoading ? (
                        <Loader2 size={18} className="animate-spin" />
                      ) : (
                        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                          <path
                            fill="#4285F4"
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                          />
                          <path
                            fill="#34A853"
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                          />
                          <path
                            fill="#EA4335"
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                          />
                        </svg>
                      )}
                      <span>Google bilan kirish</span>
                    </button>
                  </>
                )}
              </div>
            </form>

            {/* Bottom Switch Link */}
            {isResetPassword ? (
              <div className="mt-8 flex items-center justify-center gap-2 text-xs sm:text-sm">
                <span className="h-[1px] w-6 bg-border sm:w-10" />
                <button
                  type="button"
                  onClick={() => {
                    setIsResetPassword(false);
                    setIsLogin(true);
                    setError('');
                    navigate('/login', { replace: true });
                  }}
                  className="cursor-pointer font-bold text-primary transition-colors hover:underline"
                >
                  Kirish sahifasiga qaytish
                </button>
                <span className="h-[1px] w-6 bg-border sm:w-10" />
              </div>
            ) : (
              <div className="mt-8 flex items-center justify-center gap-2 text-xs sm:text-sm">
                <span className="h-[1px] w-6 bg-border sm:w-10" />
                <span className="text-muted-foreground">
                  {isLogin ? "Akkauntingiz yo'qmi?" : 'Akkauntingiz bormi?'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const nextState = !isLogin;
                    setIsLogin(nextState);
                    setError('');
                    navigate(nextState ? '/login' : '/register', { replace: true });
                  }}
                  className="cursor-pointer font-bold text-primary transition-colors hover:underline"
                >
                  {isLogin ? "Ro'yxatdan o'tish" : 'Kirish'}
                </button>
                <span className="h-[1px] w-6 bg-border sm:w-10" />
              </div>
            )}
          </>
        )}
      </motion.div>

      {/* Forgot Password Modal */}
      <ForgotPasswordModal
        isOpen={showForgotPassword}
        onClose={() => setShowForgotPassword(false)}
      />
    </div>
  );
};

export default AuthPage;
