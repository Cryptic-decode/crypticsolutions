"use client";

import { CheckCircle2, Download, Loader2 } from "lucide-react";
import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  SWEDEN_GUIDE_DOWNLOAD_URL,
  swedenGuideStageLabels,
} from "@/lib/sweden-study-guide";

const fieldClassName =
  "mt-2 min-h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

const initialForm = {
  fullName: "",
  email: "",
  applicationStage: "exploring",
  acceptedTerms: false,
  middleName: "",
};

export function SwedenGuideRegistrationForm() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [alreadyRegistered, setAlreadyRegistered] = useState(false);
  const [error, setError] = useState("");

  const update = <K extends keyof typeof form>(
    key: K,
    value: (typeof form)[K],
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
    setError("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/sweden-study-guide/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.error || "We could not unlock the guide. Please try again.",
        );
      }

      setAlreadyRegistered(result.alreadyRegistered === true);
      setSubmitted(true);
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "We could not unlock the guide. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        className="rounded-2xl border border-primary/25 bg-primary/[0.06] p-7 sm:p-9"
        role="status"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-6 text-2xl font-semibold tracking-[-0.03em]">
          Your guide is ready
        </h3>
        <p className="mt-3 max-w-xl leading-7 text-muted-foreground">
          {alreadyRegistered
            ? "You have registered with this email before. You can download the latest guide below."
            : "Your details have been saved. Download the guide and begin planning your application."}
        </p>
        <Button asChild className="mt-6 h-12 px-5">
          <a href={SWEDEN_GUIDE_DOWNLOAD_URL}>
            <Download /> Download the free guide
          </a>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} aria-busy={submitting}>
      <fieldset
        disabled={submitting}
        className="min-w-0 space-y-6 border-0 p-0 transition-opacity disabled:cursor-wait disabled:opacity-65"
      >
        <div>
          <Label htmlFor="swedenGuideFullName">Full name</Label>
          <Input
            id="swedenGuideFullName"
            autoComplete="name"
            value={form.fullName}
            onChange={(event) => update("fullName", event.target.value)}
            placeholder="Your full name"
            className="mt-2 h-12"
            required
          />
        </div>

        <div>
          <Label htmlFor="swedenGuideEmail">Email address</Label>
          <Input
            id="swedenGuideEmail"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="you@example.com"
            className="mt-2 h-12"
            required
          />
        </div>

        <div>
          <Label htmlFor="swedenGuideStage">Where are you in your journey?</Label>
          <select
            id="swedenGuideStage"
            value={form.applicationStage}
            onChange={(event) => update("applicationStage", event.target.value)}
            className={fieldClassName}
          >
            {Object.entries(swedenGuideStageLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <label className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
          <input
            type="checkbox"
            checked={form.acceptedTerms}
            onChange={(event) => update("acceptedTerms", event.target.checked)}
            className="mt-1 h-4 w-4 rounded border-input accent-primary"
            required
          />
          <span>
            I agree that Cryptic Solutions may store my details to provide access
            to this guide.
          </span>
        </label>

        <div className="sr-only" aria-hidden="true">
          <Label htmlFor="swedenGuideMiddleName">Middle name</Label>
          <Input
            id="swedenGuideMiddleName"
            tabIndex={-1}
            autoComplete="off"
            value={form.middleName}
            onChange={(event) => update("middleName", event.target.value)}
          />
        </div>

        {error && (
          <p
            className="rounded-lg border border-destructive/25 bg-destructive/10 p-3 text-sm text-destructive"
            role="alert"
          >
            {error}
          </p>
        )}

        <Button type="submit" className="h-12 w-full" disabled={submitting}>
          {submitting ? (
            <>
              <Loader2 className="animate-spin" /> Preparing your guide
            </>
          ) : (
            "Get the free guide"
          )}
        </Button>
      </fieldset>
    </form>
  );
}
