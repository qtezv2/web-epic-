"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, Eye, EyeOff, CircleAlert } from "lucide-react";

type PasswordStepProps = {
  email: string;
  password: string;
  rememberMe: boolean;
  loading: boolean;
  showPasswordError: boolean;
  onPasswordChange: (value: string) => void;
  onRememberMeChange: (checked: boolean) => void;
  onBack: () => void;
  onSubmit: (e: React.FormEvent) => void;
};

export function PasswordStep({
  email,
  password,
  rememberMe,
  loading,
  showPasswordError,
  onPasswordChange,
  onRememberMeChange,
  onBack,
  onSubmit,
}: PasswordStepProps) {
  const [showPassword, setShowPassword] = useState(false);
  const hasError = showPasswordError && !password.trim();

  return (
    <motion.div
      key="password-step"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="w-full"
    >
      <button
        type="button"
        onClick={onBack}
        disabled={loading}
        className="inline-flex items-center gap-0.5 mb-6 text-[14px] text-epic-text hover:opacity-80 transition-opacity disabled:opacity-50"
      >
        <ChevronLeft className="w-5 h-5" strokeWidth={2} />
        <span>Volver</span>
      </button>

      <h1 className="text-[22px] font-bold leading-tight text-epic-text mb-3">
        Introduce tu contraseña
      </h1>

      <p className="text-[14px] text-epic-muted leading-relaxed mb-6">
        Estás iniciando sesión con la dirección
        <br />
        <span className="font-bold text-epic-text break-all">{email}</span>
      </p>

      <form onSubmit={onSubmit} className="w-full">
        <label
          htmlFor="password"
          className="block mb-2 text-[14px] text-epic-muted"
        >
          Contraseña
        </label>

        <div className="relative mb-1">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            autoFocus
            value={password}
            onChange={(e) => onPasswordChange(e.target.value)}
            disabled={loading}
            className={`epic-input pr-12 ${hasError ? "epic-input--error" : ""}`}
            aria-invalid={hasError}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            disabled={loading}
            className="absolute right-0 top-0 h-[48px] w-12 flex items-center justify-center text-epic-text hover:opacity-70 transition-opacity disabled:opacity-50"
            aria-label={
              showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
            }
          >
            {showPassword ? (
              <EyeOff className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Eye className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>

        {hasError && (
          <div
            className="flex items-center gap-1.5 mb-4 text-[13px] text-epic-error"
            role="alert"
          >
            <CircleAlert className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span>Obligatorio</span>
          </div>
        )}

        {!hasError && <div className="mb-4" />}

        <a href="#" className="epic-link inline-block text-[14px] mb-6">
          ¿Has olvidado la contraseña?
        </a>

        <label className="flex items-start gap-3 mb-6 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => onRememberMeChange(e.target.checked)}
            disabled={loading}
            className="mt-0.5 w-[18px] h-[18px] shrink-0 rounded-[2px] border border-epic-field-border bg-epic-field-bg accent-epic-primary cursor-pointer disabled:opacity-50"
          />
          <span className="text-[13px] leading-snug text-epic-muted">
            Recuérdame en juegos y aplicaciones que utilizan Epic Games para
            iniciar sesión (opcional)
          </span>
        </label>

        <button
          type="submit"
          disabled={loading || !password.trim()}
          className="epic-btn-primary"
        >
          {loading ? "Iniciando sesión…" : "Iniciar sesión"}
        </button>
      </form>

      <div className="mt-10 flex justify-center">
        <a href="#" className="epic-link text-[13px]">
          Política de privacidad
        </a>
      </div>
    </motion.div>
  );
}
