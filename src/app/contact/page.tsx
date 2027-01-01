"use client";

import { useEffect, useState } from "react";
import DesignHeader from "@/components/design/header";
import DesignFooter from "@/components/design/footer";
import MobileTabbar from "@/components/design/mobile-tabbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { useSiteSettings } from "@/components/settings-provider";
import { socialLinks } from "@/lib/social";

export default function ContactPage() {
  const { t } = useI18n();
  const settings = useSiteSettings();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  // Objet prérempli par les liens « Signaler une erreur » (/contact?sujet=…)
  useEffect(() => {
    const subject = new URLSearchParams(window.location.search).get("sujet")?.slice(0, 200);
    if (subject) setFormData((data) => ({ ...data, subject }));
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const website = new FormData(e.currentTarget).get("website");
    setSending(true);
    setFailed(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, website }),
      });
      if (res.ok) setSubmitted(true);
      else setFailed(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="ma">
      <DesignHeader />
      
      <main className="page-main" id="contenu">
        <div className="container mx-auto px-4 py-16">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              {t.contact.title}
            </h1>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              {t.contact.subtitle}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Contact Form */}
            <div>
              <Card>
                <CardContent className="p-6">
                  {submitted ? (
                    <div className="text-center py-8">
                      <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                        {t.contact.sentTitle}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400">
                        {t.contact.sentText}
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                          {t.contact.name}
                        </label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder={t.contact.namePlaceholder}
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                          {t.contact.email}
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="votre@email.com"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                          {t.contact.subject}
                        </label>
                        <Input
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          placeholder={t.contact.subjectPlaceholder}
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                          {t.contact.message}
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder={t.contact.messagePlaceholder}
                          rows={5}
                          className="flex w-full rounded-md border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2 text-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 disabled:cursor-not-allowed disabled:opacity-50"
                          required
                        />
                      </div>

                      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                      {failed && (
                        <p role="alert" className="text-sm text-red-600">
                          {t.contact.error}{" "}
                          <a href={`mailto:${settings?.email || "contact@livrespdfgratuits.com"}`} className="underline">
                            {settings?.email || "contact@livrespdfgratuits.com"}
                          </a>
                        </p>
                      )}

                      <Button 
                        type="submit" 
                        disabled={sending}
                        className="w-full bg-amber-500 hover:bg-amber-600"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        {t.contact.send}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                    {t.contact.infoTitle}
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Mail className="h-5 w-5 text-amber-500 mt-0.5" />
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{t.contact.email}</p>
                        <p className="text-slate-600 dark:text-slate-400">{settings?.email || "contact@livrespdfgratuits.com"}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-amber-500 mt-0.5" />
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{t.contact.phone}</p>
                        <p className="text-slate-600 dark:text-slate-400">{settings?.telephone || "+212 6XX XXXXXX"}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-amber-500 mt-0.5" />
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{t.contact.address}</p>
                        <p className="text-slate-600 dark:text-slate-400">{settings?.address || t.contact.addressValue}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {socialLinks(settings).length > 0 && (
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                      {t.contact.otherTitle}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">
                      {t.contact.otherText}
                    </p>
                    <div className="flex flex-wrap gap-x-4">
                      {socialLinks(settings).map((s) => (
                        <a
                          key={s.name}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2 text-slate-500 hover:text-amber-600 transition-colors"
                        >
                          {s.name}
                        </a>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>

      <DesignFooter />
      <MobileTabbar />
    </div>
  );
}
