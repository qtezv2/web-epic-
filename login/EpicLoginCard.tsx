"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EpicLogo } from "./EpicLogo";
import { EmailStep } from "./EmailStep";
import { PasswordStep } from "./PasswordStep";

type Step = "email" | "password";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LOGIN_DELAY_MS = 1400;

type EpicLoginCardProps = {
  onLoginSuccess?: () => void;
};

export function EpicLoginCard({ onLoginSuccess }: EpicLoginCardProps) {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [showPasswordError, setShowPasswordError] = useState(false);
  const [loading, setLoading] = useState(false);

  const validateEmail = (value: string): boolean => {
    if (!value.trim()) {
      setEmailError("Obligatorio");
      return false;
    }
    if (!EMAIL_REGEX.test(value.trim())) {
      setEmailError("Introduce un correo electrónico válido.");
      return false;
    }
    setEmailError("");
    return true;
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) return;

    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setShowPasswordError(false);
      setStep("password");
    }, 400);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setShowPasswordError(true);
      return;
    }

    setShowPasswordError(false);
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      onLoginSuccess?.();
    }, LOGIN_DELAY_MS);
  };

  const handleBack = () => {
    setStep("email");
    setPassword("");
    setShowPasswordError(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-[440px] mx-auto px-10 py-10 bg-epic-card rounded-[12px]"
    >
      <AnimatePresence mode="wait">
        {step === "email" ? (
          <motion.div
            key="email-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <EpicLogo />
            <h1 className="text-center text-[22px] font-bold leading-tight text-epic-text mb-8">
              Iniciar sesión en Epic Games
            </h1>
            <EmailStep
              email={email}
              error={emailError}
              loading={loading}
              onEmailChange={(v) => {
                setEmail(v);
                if (emailError) setEmailError("");
              }}
              onSubmit={handleEmailSubmit}
            />
          </motion.div>
        ) : (
          <PasswordStep
            email={email.trim()}
            password={password}
            rememberMe={rememberMe}
            loading={loading}
            showPasswordError={showPasswordError}
            onPasswordChange={(v) => {
              setPassword(v);
              if (showPasswordError && v.trim()) setShowPasswordError(false);
            }}
            onRememberMeChange={setRememberMe}
            onBack={handleBack}
            onSubmit={handlePasswordSubmit}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
