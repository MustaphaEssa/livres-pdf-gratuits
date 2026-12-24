import "../../submit.css";
import { redirect } from "next/navigation";
import Link from "@/i18n/navigation";
import DesignShell from "@/components/design/shell";
import WithdrawButton from "@/components/submit/withdraw-button";
import { localizePath } from "@/i18n/config";
import { getServerI18n } from "@/i18n/server";
import { getSubmitMessages } from "@/i18n/submit";
import { formatDateLocale } from "@/i18n/format";
import { adminPrisma as prisma } from "@/lib/db";
import { isEditable, type SubmissionStatus } from "@/lib/submissions";
import { getUserSession } from "@/lib/user-server";

export async function generateMetadata() {
  const { locale } = await getServerI18n();
  return { title: getSubmitMessages(locale).account.title, robots: { index: false, follow: false } };
}

export default async function MySubmissionsPage() {
  const session = await getUserSession();
  const { locale } = await getServerI18n();
  if (!session) redirect(localizePath(locale, `/auth/connexion?from=${localizePath(locale, "/compte/soumissions")}`));
  const m = getSubmitMessages(locale);
  const items = await prisma.submission.findMany({
    where: { userId: session.sub },
    orderBy: { createdAt: "desc" },
    include: { book: { select: { slug: true, isPublished: true } } },
  });

  return (
    <DesignShell>
      <div className="wrap" style={{ maxWidth: 900, paddingTop: 32, paddingBottom: 72 }}>
        <Link href="/compte">← {m.account.back}</Link>
        <h1 style={{ fontSize: 34, margin: "12px 0 20px" }}>{m.account.title}</h1>
        {items.length === 0 ? (
          <p style={{ color: "var(--muted)", marginBottom: 20 }}>{m.account.empty}</p>
        ) : (
          <ul className="sb-mine">
            {items.map((s) => (
              <li key={s.id} className="sb-row">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/api/soumissions/${s.id}/fichier?type=cover&v=${s.updatedAt.getTime()}`} alt="" />
                <div className="sb-row-main">
                  <h2 style={{ fontSize: 19 }} dir="auto">{s.title}</h2>
                  <p>{s.authorName} · {formatDateLocale(locale, s.createdAt)}</p>
                  <span className="sb-status" data-status={s.status}>{m.status[s.status as SubmissionStatus]}</span>
                  {s.status === "REJECTED" && s.rejectionReason && (
                    <p style={{ marginTop: 8 }}>{m.account.reason} : {s.rejectionReason}</p>
                  )}
                </div>
                <div className="sb-row-actions">
                  {s.book?.isPublished && (
                    <Link className="btn btn-primary" href={`/livre/${s.book.slug}`}>{m.account.view}</Link>
                  )}
                  {isEditable(s.status) && (
                    <>
                      <Link className="btn btn-outline" href={`/compte/soumissions/${s.id}`}>{m.account.edit}</Link>
                      <WithdrawButton id={s.id} label={m.account.remove} confirm={m.account.confirmRemove} />
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
        <p style={{ marginTop: 24 }}>
          <Link className="btn btn-gold" href="/submit-book">{m.cta}</Link>
        </p>
      </div>
    </DesignShell>
  );
}
