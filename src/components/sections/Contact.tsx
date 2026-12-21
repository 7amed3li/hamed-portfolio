import { FaGithub, FaLinkedin, FaDev, FaMedium } from "react-icons/fa";
import { SiHashnode } from "react-icons/si";
import { t } from "@/lib/translations";
import { tactileButtonClasses } from "@/components/ui/TactilePrimitives";
import { LazyContactForm } from "@/components/sections/LazyContactForm";
import { Send } from "lucide-react";

export function Contact({ lang }: { lang: "en" | "ar" | "tr" }) {
  const tr = t[lang].contact;

  return (
    <section id="contact" className="py-16 md:py-24 lg:py-28 px-5 sm:px-8 md:px-10 lg:px-12 border-t border-border overflow-x-clip">
      <div className="max-w-7xl mx-auto w-full">
        <div data-gsap="reveal"
          className="mb-8 md:mb-12"
        >
          <p className="section-label mb-4">
            <span className="section-line" />
            {tr.label}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight uppercase leading-tight text-foreground">
            {tr.heading1}{" "}
            <span>{tr.heading2}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {/* Left: info */}
          <div data-gsap="reveal"
            className="space-y-8 sm:space-y-10"
          >
            <p className="text-base leading-relaxed text-muted-foreground">
              {tr.desc}
            </p>

            <div className="space-y-4 sm:space-y-6">
              {tr.info.map(({ label, value, href }) => (
                <div key={label} className="flex gap-4 sm:gap-8 py-4 sm:py-5 border-b border-border min-w-0">
                  <span className="text-xs font-mono uppercase tracking-widest w-20 flex-shrink-0 mt-0.5 text-muted-foreground">{label}</span>
                  {href ? (
                    <a href={href} className="text-sm transition-colors text-foreground hover:text-accent break-all sm:break-normal min-w-0">
                      {value}
                    </a>
                  ) : (
                    <span className="text-sm text-foreground break-words min-w-0">{value}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Geek Touch: Curl Command */}
            <button
              type="button"
              data-copy-curl
              data-copied-label={tr.copied}
              data-copy-label={tr.copyHint}
              className="mt-10 block w-full text-start p-5 rounded-lg bg-[#0a0a0a] border border-border font-mono text-xs text-muted-foreground relative group cursor-pointer hover:border-accent/50 transition-colors"
            >
              <div className="absolute top-0 left-0 w-full h-8 bg-surface-2 border-b border-border rounded-t-lg flex items-center px-4 justify-between">
                <div className="flex gap-2 items-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-border" />
                  <div className="w-2.5 h-2.5 rounded-full bg-border" />
                  <div className="w-2.5 h-2.5 rounded-full bg-border" />
                  <span className="ml-2 text-[10px] uppercase tracking-widest text-muted-foreground">Terminal</span>
                </div>
                <span data-copy-state className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest transition-colors text-accent">{tr.copyHint}</span>
              </div>
              <div className="pt-8 overflow-x-auto">
                <p>
                  <span className="text-accent">curl</span> -X POST https://api.web3forms.com/submit \
                </p>
                <p className="pl-4">
                  -H <span className="text-foreground">&quot;Content-Type: application/json&quot;</span> \
                </p>
                <p className="pl-4">
                  -d <span className="text-foreground">&apos;&#123;&quot;message&quot;: &quot;Let&apos;s build something.&quot;&#125;&apos;</span>
                </p>
              </div>
            </button>

            {/* Social links */}
            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4">
              <a
                href="https://github.com/7amed3li"
                target="_blank"
                rel="noreferrer"
                className={tactileButtonClasses(
                  "outline",
                  "flex items-center justify-center gap-2 px-5 py-3 text-xs tracking-widest"
                )}
              >
                <FaGithub className="w-3.5 h-3.5 shrink-0" aria-hidden="true" focusable="false" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/h-amedmohamed/"
                target="_blank"
                rel="noreferrer"
                className={tactileButtonClasses(
                  "outline",
                  "flex items-center justify-center gap-2 px-5 py-3 text-xs tracking-widest"
                )}
              >
                <FaLinkedin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" focusable="false" />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://dev.to/7amed3li"
                target="_blank"
                rel="noreferrer"
                className={tactileButtonClasses(
                  "outline",
                  "flex items-center justify-center gap-2 px-5 py-3 text-xs tracking-widest"
                )}
              >
                <FaDev className="w-3.5 h-3.5 shrink-0" aria-hidden="true" focusable="false" />
                <span>DEV.to</span>
              </a>
              <a
                href="https://medium.com/@hly804541"
                target="_blank"
                rel="noreferrer"
                className={tactileButtonClasses(
                  "outline",
                  "flex items-center justify-center gap-2 px-5 py-3 text-xs tracking-widest"
                )}
              >
                <FaMedium className="w-3.5 h-3.5 shrink-0" aria-hidden="true" focusable="false" />
                <span>Medium</span>
              </a>
              <a
                href="https://hamed-mohamed.hashnode.dev"
                target="_blank"
                rel="noreferrer"
                className={tactileButtonClasses(
                  "outline",
                  "flex items-center justify-center gap-2 px-5 py-3 text-xs tracking-widest"
                )}
              >
                <SiHashnode className="w-3.5 h-3.5 shrink-0" aria-hidden="true" focusable="false" />
                <span>Hashnode</span>
              </a>
            </div>
          </div>

          {/* Right: form */}
          <div data-gsap="reveal"
          >
            <LazyContactForm
              lang={lang}
              labels={{
                ...tr.form,
                retry: lang === "ar" ? "إعادة المحاولة" : lang === "tr" ? "Tekrar Dene" : "Try Again",
              }}
            >
              {/* Native fallback form: posts straight to Web3Forms and
                  works before (or without) the interactive form loads. */}
              <form action="https://api.web3forms.com/submit" method="POST" className="space-y-6" data-track-event="contact_form_submit" data-track-props={JSON.stringify({ lang, page: "home" })}>
                <input type="hidden" name="access_key" value="863a8b72-97be-464b-b8f9-f26369a6d3de" />
                <input type="hidden" name="subject" value="رسالة جديدة من موقعك" />
                <input type="hidden" name="from_name" value="Hamed Portfolio" />
                <input
                  type="hidden"
                  name="redirect"
                  value={`https://www.hamedmohamed.dev/${lang}?sent=1#contact`}
                />
                {[
                  { id: "name", label: tr.form.nameLabel, type: "text", placeholder: tr.form.namePlaceholder, autoComplete: "name", required: true },
                  { id: "email", label: tr.form.emailLabel, type: "email", placeholder: tr.form.emailPlaceholder, autoComplete: "email", required: true },
                  { id: "whatsapp", label: tr.form.whatsappLabel, type: "tel", placeholder: tr.form.whatsappPlaceholder, autoComplete: "tel", required: false },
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
                      placeholder={placeholder}
                      className="w-full px-4 py-3 text-sm outline-none transition-colors bg-surface border border-border text-foreground focus:border-accent rounded-[6px]"
                    />
                  </div>
                ))}
                <div>
                  <label htmlFor="message" className="block text-xs font-mono uppercase tracking-widest mb-2 text-muted-foreground">
                    {tr.form.messageLabel}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder={tr.form.messagePlaceholder}
                    className="w-full px-4 py-3 text-sm outline-none resize-none transition-colors bg-surface border border-border text-foreground focus:border-accent rounded-[6px]"
                  />
                </div>
                <button
                  type="submit"
                  className={tactileButtonClasses(
                    "primary",
                    "w-full py-4 text-sm flex items-center justify-center gap-2 tracking-widest"
                  )}
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{tr.form.submit}</span>
                </button>
              </form>
            </LazyContactForm>
          </div>
        </div>


      </div>
    </section>
  );
}
