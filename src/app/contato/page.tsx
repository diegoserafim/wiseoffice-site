"use client";

import { FormEvent, useState } from "react";

type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
  website: string;
};

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  message: "",
  website: "",
};

const envContactWebhookUrl = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL?.trim();

function resolveContactWebhookUrl(): string {
  if (typeof window === "undefined") {
    return (
      envContactWebhookUrl ||
      "https://gestao.wiseoffice.biz/api/webhooks/site-contact"
    );
  }

  const isLocalhost =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";

  const defaultUrl = isLocalhost
    ? "/api/webhooks/site-contact"
    : "https://gestao.wiseoffice.biz/api/webhooks/site-contact";

  if (!envContactWebhookUrl) {
    return defaultUrl;
  }

  const isRelativeUrl = envContactWebhookUrl.startsWith("/");
  if (!isLocalhost && isRelativeUrl) {
    return "https://gestao.wiseoffice.biz/api/webhooks/site-contact";
  }

  return envContactWebhookUrl;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function ContatoPage() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const contactWebhookUrl = resolveContactWebhookUrl();

      if (!contactWebhookUrl) {
        throw new Error(
          "Formulário indisponível no momento. Contacte-nos em info@wiseoffice.biz.",
        );
      }

      if (formData.website.trim()) {
        setSubmitStatus("success");
        setFormData(initialFormData);
        return;
      }

      if (formData.name.trim().length < 2) {
        throw new Error("Informe um nome válido.");
      }

      if (!isValidEmail(formData.email.trim())) {
        throw new Error("Informe um email válido.");
      }

      if (formData.message.trim().length < 10) {
        throw new Error("Descreva com mais detalhe o seu pedido.");
      }

      const response = await fetch(contactWebhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: formData.phone.trim() || undefined,
          message: formData.message.trim(),
          source: "wiseoffice.biz",
          pageUrl: window.location.href,
          userAgent: navigator.userAgent,
        }),
      });

      if (!response.ok) {
        throw new Error("Não foi possível enviar o contacto.");
      }

      setSubmitStatus("success");
      setFormData(initialFormData);
    } catch (error) {
      setSubmitStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Ocorreu um erro ao enviar o formulário.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="bg-background">
      <section className="mx-auto w-full max-w-5xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Contacto
            </p>
            <h1 className="text-4xl font-semibold text-dark">
              Vamos construir a sua operação inteligente.
            </h1>
            <p className="text-lg text-muted">
              Fale connosco para uma demonstração personalizada. Respondemos em
              24 horas úteis.
            </p>
            <div className="rounded-2xl border border-dark/10 bg-surface p-5 text-sm text-muted">
              <p className="text-sm font-semibold text-dark">
                Canais rápidos
              </p>
              <p className="mt-2">WhatsApp: +351 910 285 578</p>
              <p>Email: info@wiseoffice.biz</p>
              <p>Lisboa, Portugal</p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-dark/10 bg-surface p-6 shadow-sm"
          >
            <div className="grid gap-4">
              <label className="text-xs font-semibold text-muted">
                Nome completo
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={(event) =>
                    setFormData((prev) => ({ ...prev, name: event.target.value }))
                  }
                  placeholder="Ex: Joana Silva"
                  className="mt-2 w-full rounded-xl border border-dark/10 bg-background px-4 py-2 text-sm text-dark placeholder:text-muted focus:border-primary focus:outline-none"
                />
              </label>
              <label className="text-xs font-semibold text-muted">
                Email profissional
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={(event) =>
                    setFormData((prev) => ({ ...prev, email: event.target.value }))
                  }
                  placeholder="nome@empresa.pt"
                  className="mt-2 w-full rounded-xl border border-dark/10 bg-background px-4 py-2 text-sm text-dark placeholder:text-muted focus:border-primary focus:outline-none"
                />
              </label>
              <label className="text-xs font-semibold text-muted">
                Telefone (opcional)
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={(event) =>
                    setFormData((prev) => ({ ...prev, phone: event.target.value }))
                  }
                  placeholder="+351 900 000 000"
                  className="mt-2 w-full rounded-xl border border-dark/10 bg-background px-4 py-2 text-sm text-dark placeholder:text-muted focus:border-primary focus:outline-none"
                />
              </label>
              <label className="text-xs font-semibold text-muted">
                O que pretende automatizar?
                <textarea
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      message: event.target.value,
                    }))
                  }
                  placeholder="Ex: fluxos de aprovação, dashboards, gestão documental"
                  className="mt-2 w-full rounded-xl border border-dark/10 bg-background px-4 py-2 text-sm text-dark placeholder:text-muted focus:border-primary focus:outline-none"
                />
              </label>
              <label className="hidden" aria-hidden="true">
                Website
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={(event) =>
                    setFormData((prev) => ({ ...prev, website: event.target.value }))
                  }
                />
              </label>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 w-full rounded-full bg-primary px-5 py-2 text-sm font-semibold text-dark disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "A enviar..." : "Pedir contacto"}
            </button>
            {submitStatus === "success" ? (
              <p className="mt-3 text-xs text-green-700">
                Pedido enviado com sucesso. Entraremos em contacto em breve.
              </p>
            ) : null}
            {submitStatus === "error" ? (
              <p className="mt-3 text-xs text-red-700">{errorMessage}</p>
            ) : null}
            <p className="mt-3 text-xs text-muted">
              Ao submeter, aceita ser contactado pela equipa WiseOffice.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
