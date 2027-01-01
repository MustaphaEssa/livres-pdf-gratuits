"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { adminLogout } from "@/lib/admin-client";
import { useI18n } from "@/components/i18n-provider";
import {
  BarChart3,
  BookOpen,
  BookOpenText,
  Filter,
  MessageSquare,
  Users,
  Star,
  Settings,
  Download,
  Trash2,
  Inbox,
  Mail,
  Library,
  Copy,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// Clé identifiant la page active dans la navigation
export type AdminNavKey =
  | "dashboard"
  | "lecteurs"
  | "livres"
  | "soumissions"
  | "import"
  | "nettoyage"
  | "doublons"
  | "auteurs"
  | "categories"
  | "collections"
  | "blog"
  | "utilisateurs"
  | "avis"
  | "messages"
  | "parametres";

interface AdminShellProps {
  active: AdminNavKey;
  children: ReactNode;
}

// Coquille commune à toutes les pages d'administration : barre latérale unique
// (desktop + mobile), en-tête avec lien « Voir le site » et déconnexion.
// Centralise la navigation pour éviter les liens incohérents entre les pages.
export function AdminShell({ active, children }: AdminShellProps) {
  const router = useRouter();
  const { t } = useI18n();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await adminLogout();
    router.push("/admin/login");
    router.refresh();
  };

  const navItems: { key: AdminNavKey; href: string; label: string; Icon: typeof BookOpen }[] = [
    { key: "dashboard", href: "/admin/dashboard", label: t.admin.dashboard, Icon: BarChart3 },
    { key: "lecteurs", href: "/admin/lecteurs", label: "Lecteurs", Icon: BookOpenText },
    { key: "livres", href: "/admin/livres", label: t.admin.books, Icon: BookOpen },
    { key: "soumissions", href: "/admin/soumissions", label: "Soumissions", Icon: Inbox },
    { key: "import", href: "/admin/import", label: "Import", Icon: Download },
    { key: "nettoyage", href: "/admin/nettoyage", label: "Nettoyage", Icon: Trash2 },
    { key: "doublons", href: "/admin/doublons", label: "Doublons", Icon: Copy },
    { key: "auteurs", href: "/admin/auteurs", label: "Auteurs", Icon: Users },
    { key: "categories", href: "/admin/categories", label: t.admin.categories, Icon: Filter },
    { key: "collections", href: "/admin/collections", label: "Collections", Icon: Library },
    { key: "blog", href: "/admin/blog", label: t.admin.blog, Icon: MessageSquare },
    { key: "utilisateurs", href: "/admin/utilisateurs", label: "Utilisateurs", Icon: Users },
    { key: "avis", href: "/admin/avis", label: "Avis", Icon: Star },
    { key: "messages", href: "/admin/messages", label: "Messages", Icon: Mail },
    { key: "parametres", href: "/admin/parametres", label: "Paramètres", Icon: Settings },
  ];

  const nav = (
    <nav className="space-y-1 lg:space-y-2">
      {navItems.map(({ key, href, label, Icon }) => (
        <Link
          key={key}
          href={href}
          onClick={() => setSidebarOpen(false)}
          aria-current={key === active ? "page" : undefined}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg ${
            key === active
              ? "bg-[#fca311] text-[#14213D] font-semibold"
              : "text-slate-200 hover:bg-white/10"
          }`}
        >
          <Icon className="h-5 w-5" />
          {label}
        </Link>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900">
      {/* Sidebar mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="fixed left-0 top-0 bottom-0 w-64 max-w-[85vw] bg-[#14213D] text-white p-4 overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <Link href="/admin/dashboard" className="flex items-center gap-2">
                <BookOpen className="h-8 w-8 text-[#fca311]" />
                <span className="text-xl font-bold">Admin</span>
              </Link>
              <button onClick={() => setSidebarOpen(false)} className="p-2 -mr-2" aria-label="Fermer le menu">
                <X className="h-6 w-6" />
              </button>
            </div>
            {nav}
          </aside>
        </div>
      )}

      {/* Sidebar desktop */}
      <aside className="hidden lg:block lg:fixed left-0 top-0 bottom-0 w-64 bg-[#14213D] text-white p-4 overflow-y-auto">
        <Link href="/admin/dashboard" className="flex items-center gap-2 mb-8">
          <BookOpen className="h-8 w-8 text-[#fca311]" />
          <span className="text-xl font-bold">Admin</span>
        </Link>
        {nav}
      </aside>

      <div className="lg:ml-64 min-w-0">
        {/* En-tête */}
        <header className="sticky top-0 z-40 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-4 py-3">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
              aria-label="Ouvrir le menu"
              aria-expanded={sidebarOpen}
            >
              <Menu className="h-6 w-6" />
            </button>
            <div className="flex items-center gap-4 ml-auto">
              <Link href="/" className="py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-[#fca311]">
                {t.admin.viewSite}
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-red-500 hover:text-red-600 hover:bg-red-50"
              >
                <LogOut className="h-4 w-4 mr-2" />
                {t.admin.logout}
              </Button>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
