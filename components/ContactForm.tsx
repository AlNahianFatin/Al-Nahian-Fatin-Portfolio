"use client";
import { useState } from "react";
import { toast } from "sonner";
import { schema } from "../services/messageValidation";
import { CheckCircle2, CircleX, Send } from "lucide-react";

export function ContactForm({ heading, description }: { heading?: string; description?: string }) {
  const [status, setStatus] = useState("");
  const [isSent, setIsSent] = useState(false);

  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<{ name?: string[]; email?: string[]; message?: string[] }>({});

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const parsed = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) {
      setIsSent(false);
      setStatus("You missed something!");

      setTimeout(() => {
        setStatus("");
      }, 2000);

      return setErrors(parsed.error.flatten().fieldErrors);
    }

    setErrors({});
    setBusy(true);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      const data = await res.json();
      if (res.ok) {
        setIsSent(true);
        setStatus(data.message);

        toast.success(data.message);
        form.reset();
      }
      else {
        setIsSent(false);
        setStatus(data.message || "Something went wrong.");

        toast.error(data.message);
      }

      setTimeout(() => {
        setIsSent(false);
        setStatus("");
      }, 2000);
    }
    catch {
      setIsSent(false);
      setStatus("Unable to send your message right now.");

      toast.error("Unable to send your message right now.");
    }
    finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl p-6 sm:p-8" style={{ background: "var(--panel)" }}>
      {heading && <h3 className="display text-2xl">{heading}</h3>}
      {description && <p className="muted mt-2">{description}</p>}

      <label className="mt-5 block font-semibold">Your name
        <input name="name" type="text" className="field font-normal" placeholder="john doe" />
      </label>
      <p role="alert" className="text-sm text-red-600">{errors.name?.[0]}</p>

      <label className="mt-5 block font-semibold">Your email
        <input name="email" type="email" className="field font-normal" placeholder="you@example.com" />
      </label>
      <p role="alert" className="text-sm text-red-600">{errors.email?.[0]}</p>

      <label className="mt-4 block font-semibold">Your Message
        <textarea name="message" rows={6} className="field font-normal" placeholder="Tell me what you're thinking..." />
      </label>
      <p role="alert" className="text-sm text-red-600">{errors.message?.[0]}</p>
      <button disabled={busy} className="btn btn-accent mt-4 w-full disabled:opacity-60">
        {busy ? "Sending..." : <>Send message <Send size={15} /></>}
      </button>

      {
        status &&
        <p className="mt-4 flex items-start gap-2 text-xs font-md text-(--muted)">
          {
            isSent ? <CheckCircle2 size={15} className="mt-0.5 text-cyan-300" /> : <CircleX className="text-red-500" size={15} />
          }{status}
        </p>
      }
    </form>
  );
}
