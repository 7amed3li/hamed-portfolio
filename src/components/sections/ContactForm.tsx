"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { tactileButtonClasses } from "@/components/ui/TactilePrimitives";

export interface ContactFormLabels {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  whatsappLabel: string;
  whatsappPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submit: string;
  submitting: string;
  successTitle: string;
  successSub: string;
  errorTitle: string;
  errorSub: string;
  retry: string;
}

export function ContactForm({ labels, lang }: { labels: ContactFormLabels; lang: string }) {
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("submitting");

    const formData = new FormData(e.currentTarget);
    const data = {
      access_key: "863a8b72-97be-464b-b8f9-f26369a6d3de",
      name: formData.get("name"),
      email: formData.get("email"),
      whatsapp: formData.get("whatsapp") || "",
      message: formData.get("message"),
      subject: "رسالة جديدة من موقعك",
      from_name: "Hamed Portfolio",
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      setFormState(response.ok ? "success" : "error");
    } catch {
      setFormState("error");
    }
  };

  if (formState === "success") {
    return (
      <div className="h-full flex items-center justify-center flex-col gap-4 text-center py-16">
        <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 border border-accent bg-accent/10">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M4 10l4 4 8-8" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="text-xl font-bold accent-text">{labels.successTitle}</h3>
        <p className="text-sm text-muted-foreground">{labels.successSub}</p>
      </div>
    );
  }

  if (formState === "error") {
    return (
      <div className="h-full flex items-center justify-center flex-col gap-4 text-center py-16">
        <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 border border-red-500 bg-red-500/10">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" className="text-red-500" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-red-500">{labels.errorTitle}</h3>
        <p className="text-sm text-muted-foreground mb-6">{labels.errorSub}</p>
        <button
          onClick={() => setFormState("idle")}
          className={tactileButtonClasses("outline", "px-6 py-2.5 text-xs tracking-widest")}
        >
          {labels.retry}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" data-track-event="contact_form_submit" data-track-props={JSON.stringify({ lang, page: "home" })}>
      {[
        { id: "name", label: labels.nameLabel, type: "text", placeholder: labels.namePlaceholder, autoComplete: "name", required: true },
        { id: "email", label: labels.emailLabel, type: "email", placeholder: labels.emailPlaceholder, autoComplete: "email", required: true },
        { id: "whatsapp", label: labels.whatsappLabel, type: "tel", placeholder: labels.whatsappPlaceholder, autoComplete: "tel", required: false },
      ].map(({ id, label, type, placeholder, autoComplete, required }) => (
        <div key={id}>
          <label htmlFor={id} className="block text-xs font-mono uppercase tracking-widest mb-2 text-muted-foreground">
            {label}
          </label>
          <input
            id={id}
            name={id}
            type={type}
            required={required}
            autoComplete={autoComplete}
            disabled={formState === "submitting"}
            placeholder={placeholder}
            className="w-full px-4 py-3 text-sm outline-none transition-colors bg-surface border border-border text-foreground focus:border-accent disabled:opacity-50 disabled:cursor-not-allowed rounded-[6px]"
          />
        </div>
      ))}
      <div>
        <label htmlFor="message" className="block text-xs font-mono uppercase tracking-widest mb-2 text-muted-foreground">
          {labels.messageLabel}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          disabled={formState === "submitting"}
          placeholder={labels.messagePlaceholder}
          className="w-full px-4 py-3 text-sm outline-none resize-none transition-colors bg-surface border border-border text-foreground focus:border-accent disabled:opacity-50 disabled:cursor-not-allowed rounded-[6px]"
        />
      </div>
      <button
        type="submit"
        disabled={formState === "submitting"}
        className={tactileButtonClasses(
          "primary",
          "w-full py-4 text-sm flex items-center justify-center gap-2 tracking-widest disabled:opacity-70 disabled:cursor-not-allowed"
        )}
      >
        {formState === "submitting" ? (
          <span className="flex items-center gap-3">
            <svg className="animate-spin h-4 w-4 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {labels.submitting}
          </span>
        ) : (
          <>
            <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{labels.submit}</span>
          </>
        )}
      </button>
    </form>
  );
}
