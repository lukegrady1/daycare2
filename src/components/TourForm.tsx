"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import clsx from "clsx";

const schema = z.object({
  parentName: z.string().min(2, "Please enter your name."),
  email: z.string().email("Enter a valid email."),
  phone: z.string().min(7, "Enter a phone we can reach you at."),
  childName: z.string().min(1, "Child's first name."),
  childAge: z.string().min(1, "Pick an age range."),
  startDate: z.string().min(1, "When are you hoping to start?"),
  preferredTime: z.string().min(1, "Pick a tour time that works."),
  questions: z.string().max(800).optional(),
  honey: z.string().max(0).optional(), // honeypot
});

type FormValues = z.infer<typeof schema>;

const ages = ["6 weeks – 12 months", "12 – 30 months", "2.5 – 4 years", "4 – 5 years"];
const startWindows = ["ASAP", "Within 3 months", "3 – 6 months", "Fall 2026", "Just exploring"];
const tourSlots = [
  "Tue 10:00 a.m.",
  "Tue 10:45 a.m.",
  "Thu 10:00 a.m.",
  "Thu 10:45 a.m.",
  "Other — let&rsquo;s find a time",
];

const stepFields: (keyof FormValues)[][] = [
  ["parentName", "email", "phone"],
  ["childName", "childAge", "startDate"],
  ["preferredTime", "questions"],
];

export function TourForm() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<FormValues>({
    mode: "onTouched",
  });

  async function next() {
    const fields = stepFields[step];
    // Lightweight per-step validation by checking refs
    const valid = await trigger(fields as Parameters<typeof trigger>[0]);
    if (valid) setStep((s) => Math.min(s + 1, stepFields.length - 1));
  }

  async function onSubmit(data: FormValues) {
    if (data.honey) return;
    // Validate via zod (since react-hook-form isn't wired with zodResolver here)
    const parsed = schema.safeParse(data);
    if (!parsed.success) return;
    setSubmitting(true);
    // No backend wired — simulate a request.
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center py-16">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-persimmon">Confirmation</p>
        <h2 className="font-display text-4xl md:text-5xl mt-6 leading-[1.05]">
          Thank you. <em>We&rsquo;ll be in touch.</em>
        </h2>
        <p className="text-ink-soft text-base mt-6 max-w-[44ch] mx-auto">
          Within one business day. Most replies come from Maren herself.
        </p>
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-ink-soft mt-10">
          Reference · LC-{Math.floor(Math.random() * 90000) + 10000}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="">
      {/* Progress */}
      <div className="flex items-center gap-3 mb-10">
        {stepFields.map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <span
              className={clsx(
                "w-2.5 h-2.5 rounded-full",
                i <= step ? "bg-persimmon" : "bg-bone-soft/40 border border-ink-soft/30",
              )}
            />
            {i < stepFields.length - 1 && (
              <span className="w-10 h-px bg-[var(--color-border-light)]" />
            )}
          </div>
        ))}
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ink-soft ml-3">
          Step {step + 1} of {stepFields.length}
        </span>
      </div>

      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        {...register("honey")}
        className="hidden"
      />

      {step === 0 && (
        <div className="space-y-7">
          <Field label="Your name" error={errors.parentName?.message}>
            <input
              {...register("parentName")}
              className={inputClass}
              placeholder="Sam Andersen"
              autoComplete="name"
            />
          </Field>
          <Field label="Email" error={errors.email?.message}>
            <input
              {...register("email")}
              className={inputClass}
              type="email"
              placeholder="you@email.com"
              autoComplete="email"
            />
          </Field>
          <Field label="Phone" error={errors.phone?.message}>
            <input
              {...register("phone")}
              className={inputClass}
              type="tel"
              placeholder="(555) 555-0101"
              autoComplete="tel"
            />
          </Field>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-7">
          <Field label="Child&rsquo;s first name" error={errors.childName?.message}>
            <input {...register("childName")} className={inputClass} placeholder="Theo" />
          </Field>
          <Field label="Age range" error={errors.childAge?.message}>
            <select {...register("childAge")} className={inputClass}>
              <option value="">Select…</option>
              {ages.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Hoping to start" error={errors.startDate?.message}>
            <select {...register("startDate")} className={inputClass}>
              <option value="">Select…</option>
              {startWindows.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </Field>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-7">
          <Field label="Preferred tour time" error={errors.preferredTime?.message}>
            <select {...register("preferredTime")} className={inputClass}>
              <option value="">Select…</option>
              {tourSlots.map((s) => (
                <option key={s} value={s}>
                  {s.replace("&rsquo;", "'")}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Anything you want us to know?" error={errors.questions?.message}>
            <textarea
              {...register("questions")}
              rows={4}
              className={clsx(inputClass, "resize-none pt-3")}
              placeholder="Optional — questions, context, anything you'd like Maren to read first."
            />
          </Field>
        </div>
      )}

      <div className="flex justify-between mt-12 items-center">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className="font-mono text-xs uppercase tracking-[0.22em] text-ink-soft hover:text-ink"
          >
            ← Back
          </button>
        ) : (
          <span />
        )}

        {step < stepFields.length - 1 ? (
          <button
            type="button"
            onClick={next}
            className="bg-persimmon text-forest px-7 py-3.5 text-base font-medium hover:bg-persimmon-deep transition-colors"
          >
            Continue →
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className="bg-persimmon text-forest px-7 py-3.5 text-base font-medium hover:bg-persimmon-deep transition-colors disabled:opacity-60"
          >
            {submitting ? "Sending…" : "Send"}
          </button>
        )}
      </div>
    </form>
  );
}

const inputClass =
  "w-full bg-transparent border-0 border-b border-[var(--color-border-light)] py-2.5 text-base text-ink placeholder:text-ink-soft/60 focus:outline-none focus:border-persimmon transition-colors";

function Field({
  label,
  children,
  error,
}: {
  label: string;
  children: React.ReactNode;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-ink-soft block mb-2">
        {label.replace("&rsquo;", "'")}
      </span>
      {children}
      {error && (
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-persimmon mt-2 inline-block">
          {error}
        </span>
      )}
    </label>
  );
}
