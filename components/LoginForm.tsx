"use client";

import { useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { Mail, Lock, LogIn } from "lucide-react";
import type { RootState } from "@/store";
import { setUser } from "@/store/slices/authSlice";
import { mockLogin } from "@/lib/mockAuth";
import { getTranslations } from "@/lib/translations";
import { Button } from "@/components/ui/Button";
import { InputWithIcon } from "@/components/ui/InputWithIcon";
import { Label } from "@/components/ui/Label";
import { LanguageSelector } from "@/components/LanguageSelector";

export function LoginForm() {
  const router = useRouter();
  const dispatch = useDispatch();
  const language = useSelector((state: RootState) => state.locale.language);
  const t = getTranslations(language);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);
      if (!email.trim() || !password) {
        setError(t.required);
        return;
      }
      setLoading(true);
      try {
        const user = mockLogin(email.trim(), password);
        if (user) {
          dispatch(setUser(user));
          router.push("/");
        } else {
          setError(t.loginError);
        }
      } finally {
        setLoading(false);
      }
    },
    [email, password, t.required, t.loginError, dispatch, router]
  );

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <LanguageSelector />

      <div className="flex flex-col gap-2">
        <Label htmlFor="email">{t.email}</Label>
        <InputWithIcon
          id="email"
          type="email"
          autoComplete="email"
          placeholder="ornek@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          icon={<Mail className="h-5 w-5" />}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="password">{t.password}</Label>
        <InputWithIcon
          id="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={loading}
          icon={<Lock className="h-5 w-5" />}
        />
      </div>

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400" role="alert">
          {error}
        </p>
      )}

      <Button type="submit" fullWidth disabled={loading} className="mt-1">
        {loading ? (
          "..."
        ) : (
          <span className="flex items-center justify-center gap-2">
            <LogIn className="h-4 w-4" />
            {t.loginButton}
          </span>
        )}
      </Button>
    </form>
  );
}
