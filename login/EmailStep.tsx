"use client";

import { motion } from "framer-motion";

type EmailStepProps = {
  email: string;
  error: string;
  loading: boolean;
  onEmailChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
};

export function EmailStep({
  email,
  error,
  loading,
  onEmailChange,
  onSubmit,
}: EmailStepProps) {
  return (
    <motion.div
      key="email-step"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <form onSubmit={onSubmit} className="w-full">
        <input
          id="email"
          type="email"
          autoComplete="email"
          autoFocus
          placeholder="Dirección de correo electrónico"
          value={email}
          onChange={(e) => onEmailChange(e.target.value)}
          disabled={loading}
          className={`epic-input mb-4 ${error ? "epic-input--error" : ""}`}
          aria-invalid={!!error}
          aria-describedby={error ? "email-error" : undefined}
        />
        {error && (
          <p
            id="email-error"
            className="mb-4 -mt-2 text-[13px] text-epic-error"
            role="alert"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading || !email.trim()}
          className="epic-btn-primary"
        >
          {loading ? "Continuando…" : "Continuar"}
        </button>
      </form>

      <p className="mt-5 text-center text-[13px] text-epic-muted leading-snug">
        ¿Es la primera vez que estás aquí?{" "}
        <a href="#" className="epic-link font-normal">
          Crear una cuenta
        </a>
      </p>

      <div className="mt-10 flex flex-col items-center gap-3">
        <a href="#" className="epic-link text-[13px]">
          ¿Tienes problemas para iniciar sesión?
        </a>
        <a href="#" className="epic-link text-[13px]">
          Política de privacidad
        </a>
      </div>
    </motion.div>
  );
}
