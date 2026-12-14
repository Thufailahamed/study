"use client";

import { brand } from "@study/config";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { ArrowLeft, ArrowRight, CircleAlert, CircleCheck, Eye, EyeOff, Languages, LockKeyhole, Mail, User } from "lucide-react";
import { api, write } from "@/lib/api";
import { ThemeToggle } from "@/components/theme";

type Mode = "login" | "signup";
type Fields = { name: string; email: string; password: string };

function strength(password: string) {
  if (!password) return 0;
  let score = password.length >= 10 ? 1 : 0;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password) || password.length >= 16) score++;
  return Math.max(1, score);
}

const authPhoto = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=72`;

function Aside({ mode }: { mode: Mode }) {
  const login = mode === "login";
  return <aside className="auth-aside" aria-hidden="true">
    <img src={authPhoto(login ? "1514369118554-e20d93546b30" : "1776571661811-c311d42634d9")} alt="" />
    <div className="auth-note">
      <svg width="52" height="52" viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="none" stroke="#e6f8dc" strokeWidth="9" /><circle cx="32" cy="32" r="26" fill="none" stroke="#3fae2a" strokeWidth="9" strokeLinecap="round" strokeDasharray="163" strokeDashoffset="36" transform="rotate(-90 32 32)" /></svg>
      <div><b>78%</b><small>of this week’s study goal done</small></div>
    </div>
    <div className="auth-aside-copy">
      <h2>{login ? "Pick up right where you left off." : "Small steps. Big possibilities."}</h2>
      <p>Lessons, practice, flashcards and an AI tutor that cites its sources—mapped to the A/L syllabus.</p>
      <div className="auth-tags">
        <span><i className="dot green" />Biology</span><span><i className="dot pink" />Chemistry</span>
        <span><i className="dot blue" />Physics</span><span><i className="dot orange" />Combined Maths</span>
        <span><i className="dot violet" /><Languages size={14} />English · සිංහල · தமிழ்</span>
      </div>
    </div>
  </aside>;
}

export function AuthPage({ mode }: { mode: Mode }) {
  const signup = mode === "signup";
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
  const client = useQueryClient();
  const router = useRouter();
  const { register, handleSubmit, watch, formState: { isSubmitting, errors } } = useForm<Fields>();
  const password = watch("password") ?? "";
  const score = strength(password);

  const submit = handleSubmit(async (fields) => {
    setError("");
    setMessage("");
    try {
      const result = await api<{ token: string | null; twoFactorRedirect?: boolean }>(signup ? "/auth/sign-up/email" : "/auth/sign-in/email",
        write("POST", signup ? { ...fields, name: fields.name.trim() } : { email: fields.email, password: fields.password }));
      if (result.twoFactorRedirect) {
        setError("This account requires an additional verification step. Use your configured sign-in flow.");
        return;
      }
      if (signup && !result.token) {
        setMessage("Check your email for a verification link.");
        return;
      }
      await client.invalidateQueries({ queryKey: ["student"] });
      router.replace(signup ? "/study/planner" : "/dashboard");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Try again in a moment.");
    }
  });

  return <div className="auth">
    <div className="auth-main">
      <div className="auth-top">
        <Link href="/" className="mk-logo" aria-label={`${brand} home`}><img src="/mark.svg" alt="" width="32" height="32" /><span>{brand}</span></Link>
        <div className="auth-top-actions">
          <span>{signup ? "Already have an account?" : "New here?"}</span>
          <Link href={signup ? "/login" : "/signup"}>{signup ? "Sign in" : "Create account"}</Link>
          <ThemeToggle />
        </div>
      </div>

      <main className="auth-form-wrap">
        <Link href="/" className="auth-back"><ArrowLeft size={16} />Back to home</Link>
        <h1>{signup ? "Create your account" : "Sign in to " + brand}</h1>
        <p className="auth-sub">{signup ? "Save your progress, schedule flashcard reviews and plan your way to exam day." : "Welcome back. Your lessons, notes and progress are waiting."}</p>

        <form className="auth-form" onSubmit={submit} noValidate>
          {signup && <div className="auth-field"><span><label htmlFor="auth-name">Preferred name</label></span>
            <div className="auth-input"><User size={18} />
              <input id="auth-name" autoComplete="name" placeholder="What should we call you?" maxLength={80} aria-invalid={!!errors.name}
                {...register("name", { required: "Enter your name.", validate: (value) => value.trim().length > 0 || "Enter your name." })} />
            </div>
            {errors.name && <small className="auth-hint" role="alert">{errors.name.message}</small>}
          </div>}

          <div className="auth-field"><span><label htmlFor="auth-email">Email address</label></span>
            <div className="auth-input"><Mail size={18} />
              <input id="auth-email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} aria-invalid={!!errors.email}
                {...register("email", { required: "Enter your email address.", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address." } })} />
            </div>
            {errors.email && <small className="auth-hint" role="alert">{errors.email.message}</small>}
          </div>

          <div className="auth-field"><span><label htmlFor="auth-password">Password</label></span>
            <div className="auth-input"><LockKeyhole size={18} />
              <input id="auth-password" type={show ? "text" : "password"} autoComplete={signup ? "new-password" : "current-password"} placeholder={signup ? "At least 10 characters" : "Your password"} maxLength={128} aria-invalid={!!errors.password}
                {...register("password", { required: "Enter your password.", ...(signup ? { minLength: { value: 10, message: "Use at least 10 characters." } } : {}) })} />
              <button type="button" className="auth-eye" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </div>
            {signup && <div className="auth-meter" data-score={score} aria-hidden="true"><i /><i /><i /><i /></div>}
            {errors.password ? <small className="auth-hint" role="alert">{errors.password.message}</small>
              : signup && <small className="auth-hint">Use 10 or more characters. Mixing cases, numbers and symbols makes it stronger.</small>}
          </div>

          {error && <p className="auth-alert error" role="alert"><CircleAlert size={17} />{error}</p>}
          {message && <p className="auth-alert ok" role="status"><CircleCheck size={17} />{message}</p>}

          <button className="mk-btn mk-btn-dark auth-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? <><span className="auth-spinner" />Please wait…</> : <>{signup ? "Create account" : "Sign in"}<ArrowRight size={18} /></>}
          </button>
          {signup && <p className="auth-legal">By creating an account you agree to use {brand} for personal study.</p>}
        </form>

        <p className="auth-switch">{signup ? "Already have an account? " : "Don’t have an account? "}
          <Link href={signup ? "/login" : "/signup"}>{signup ? "Sign in" : "Create one"}</Link></p>
      </main>

      <div className="auth-foot"><span>© {new Date().getFullYear()} {brand}</span><Link href="/study/help">Help &amp; sources</Link></div>
    </div>
    <Aside mode={mode} />
  </div>;
}
