"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  businessTypes,
  categories,
  markets,
  quantities,
  requirementTypes,
} from "@/lib/data/oem-white-label-data";

const MAX_FILE_MB = 10;

const box =
  "block w-full rounded-xl border border-leaf-dark/15 bg-white px-4 pb-2.5 pt-2 text-sm text-ink shadow-sm transition focus-within:border-ember focus-within:ring-2 focus-within:ring-ember/20";
const control =
  "mt-0.5 w-full bg-transparent text-sm font-semibold text-ink outline-none placeholder:font-normal placeholder:text-muted/70";

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`${box} ${className}`}>
      <span className="block text-xs text-muted">{label} *</span>
      {children}
    </label>
  );
}

function Input({
  label,
  name,
  type = "text",
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <Field label={label}>
      <input
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        className={control}
      />
    </Field>
  );
}

function Select({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <Field label={label}>
      <select
        name={name}
        required
        defaultValue=""
        className={`${control} cursor-pointer`}
      >
        <option value="" disabled>
          Select
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Field>
  );
}

export default function InquiryForm() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function onFile(file?: File | null) {
    setFileError(null);
    if (!file) return setFileName(null);
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setFileError(`File must be under ${MAX_FILE_MB} MB.`);
      setFileName(null);
      if (fileRef.current) fileRef.current.value = "";
      return;
    }
    setFileName(file.name);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setErrorMsg(null);
    const form = e.currentTarget;
    try {
      const res = await fetch("/api/oem-inquiry", {
        method: "POST",
        body: new FormData(form),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        setErrorMsg(body?.error ?? "Something went wrong. Please try again or email us directly.");
        setStatus("error");
        return;
      }
      setStatus("sent");
      form.reset();
      if (fileRef.current) fileRef.current.value = "";
      setFileName(null);
      router.push("/thank-you");
    } catch {
      setErrorMsg("Something went wrong. Please try again or email us directly.");
      setStatus("error");
    }
  }

  return (
    <section id="inquiry" className="section-y scroll-mt-20 bg-cream">
      <div className="container-page">
        <Reveal y={16}>
          <SectionHeading
            eyebrow="Get in Touch"
            title={
              <>
                Let&apos;s Build{" "}
                <span className="text-ember">Your Product Line</span>
              </>
            }
            text="Share your requirements and our team will get back to you."
          />
        </Reveal>

        <Reveal y={24} delay={0.1}>
          <form onSubmit={onSubmit} className="mt-8" noValidate={false}>
            {/* Honeypot */}
            <div className="absolute left-[-9999px]" aria-hidden="true">
              <label>
                Website
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Input label="Your Name" name="name" autoComplete="name" />
              <Input
                label="Company Name"
                name="company"
                autoComplete="organization"
              />
              <Select
                label="Business Type"
                name="businessType"
                options={businessTypes}
              />
              <Select
                label="Country / Market"
                name="market"
                options={markets}
              />

              <Input
                label="Email Address"
                name="email"
                type="email"
                autoComplete="email"
              />
              <Input
                label="Phone / WhatsApp"
                name="phone"
                type="tel"
                autoComplete="tel"
              />
              <Select
                label="Product Category"
                name="category"
                options={categories.map((c) => c.title)}
              />
              <Select
                label="Requirement Type"
                name="requirementType"
                options={requirementTypes}
              />

              <Select
                label="Estimated Quantity"
                name="quantity"
                options={quantities}
              />
              <Field label="Message" className="md:col-span-2 lg:row-span-2">
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us about your requirements…"
                  className={`${control} min-h-28 resize-y`}
                />
              </Field>

              <div className="min-w-0 lg:row-span-2">
                <input
                  ref={fileRef}
                  id="oem-file"
                  name="attachment"
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx"
                  className="sr-only"
                  onChange={(e) => onFile(e.target.files?.[0])}
                />
                <label
                  htmlFor="oem-file"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const f = e.dataTransfer.files?.[0];
                    if (f && fileRef.current) {
                      const dt = new DataTransfer();
                      dt.items.add(f);
                      fileRef.current.files = dt.files;
                      onFile(f);
                    }
                  }}
                  className="flex h-full min-h-40 w-full cursor-pointer flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border border-dashed border-leaf-dark/30 bg-sand/50 p-4 text-center transition hover:border-ember hover:bg-ember-soft/40 focus-within:border-ember"
                >
                  <Icon
                    name="uploadCloud"
                    className="h-9 w-9 shrink-0 text-leaf-dark"
                    strokeWidth={1.4}
                  />
                  <span className="mt-1 max-w-full break-words text-sm font-extrabold leading-snug text-leaf-dark [overflow-wrap:anywhere]">
                    {fileName ?? "Upload Requirement / Reference"}
                  </span>
                  <span className="text-xs text-muted">
                    Drag &amp; drop files here or click to upload (PDF, Images,
                    etc.)
                  </span>
                </label>
                {fileError && (
                  <p role="alert" className="mt-1 text-xs text-ember-dark">
                    {fileError}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center gap-3">
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-primary px-10"
              >
                {status === "sending"
                  ? "Sending…"
                  : "Submit Manufacturing Inquiry"}
                <Icon name="arrow" className="h-4 w-4" />
              </button>
              <p aria-live="polite" className="min-h-5 text-sm">
                {status === "sent" && (
                  <span className="font-semibold text-leaf">
                    Thank you! Our team will get back to you shortly.
                  </span>
                )}
                {status === "error" && (
                  <span className="font-semibold text-ember-dark">
                    {errorMsg ?? "Something went wrong. Please try again or email us directly."}
                  </span>
                )}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
