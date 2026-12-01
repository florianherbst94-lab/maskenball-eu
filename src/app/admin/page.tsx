import Image from "next/image";
import { prisma } from "@/lib/prisma";

type Registration = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  instagram: string | null;
  createdAt: Date;
};

export const instant = false;

export default async function AdminPage() {
  let registrations: Registration[] = [];
  let error = "";

  // Statistics
  let totalPageViews = 0;
  let pageViewsToday = 0;
  let ticketClicks = 0;
  let conversionRate = 0;

  try {
    const [regs, allEvents] = await Promise.all([
      prisma.registration.findMany({
        orderBy: {
          createdAt: "desc",
        },
      }),
      prisma.analyticsEvent.findMany(),
    ]);

    registrations = regs;

    // Calculate Statistics
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    totalPageViews = allEvents.filter((e) => e.type === "PAGE_VIEW").length;
    pageViewsToday = allEvents.filter(
      (e) => e.type === "PAGE_VIEW" && e.createdAt >= startOfToday
    ).length;
    ticketClicks = allEvents.filter((e) => e.type === "TICKET_CLICK").length;

    if (ticketClicks > 0) {
      conversionRate = (registrations.length / ticketClicks) * 100;
    }
  } catch (err) {
    error = err instanceof Error ? err.message : "Ein Fehler ist aufgetreten";
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-ivory p-6 md:p-12 font-sans relative z-10">
      <div className="max-w-6xl mx-auto relative z-20">
        <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-6">
          <div className="flex items-center gap-6">
            <Image 
              src="/images/logo.png" 
              alt="Maskenball Logo" 
              width={60} 
              height={60} 
            />
            <div>
              <h1 className="text-2xl font-serif tracking-widest text-gold uppercase">Dashboard</h1>
              <p className="text-white/50 text-sm mt-1">Übersicht & Statistiken</p>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 mb-8 text-sm">
            {error}
          </div>
        )}

        {/* Statistics Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white/5 border border-white/10 p-6 rounded-sm">
            <h3 className="text-white/50 text-xs tracking-widest uppercase mb-2">Aufrufe (Gesamt)</h3>
            <p className="text-3xl font-serif text-white">{totalPageViews}</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-sm">
            <h3 className="text-white/50 text-xs tracking-widest uppercase mb-2">Aufrufe (Heute)</h3>
            <p className="text-3xl font-serif text-white">{pageViewsToday}</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-sm">
            <h3 className="text-white/50 text-xs tracking-widest uppercase mb-2">Ticket-Klicks</h3>
            <p className="text-3xl font-serif text-white">{ticketClicks}</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-sm">
            <h3 className="text-white/50 text-xs tracking-widest uppercase mb-2">Conversion Rate</h3>
            <p className="text-3xl font-serif text-gold">
              {conversionRate.toFixed(1)}%
            </p>
            <p className="text-white/30 text-[10px] mt-1">(Registrierungen / Klicks)</p>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-serif tracking-widest text-white uppercase">Gästeliste</h2>
          <div className="text-right">
            <p className="text-2xl font-serif text-white">{registrations.length}</p>
            <p className="text-gold/80 text-xs tracking-widest uppercase">Registrierungen</p>
          </div>
        </div>

        <div className="overflow-x-auto bg-white/5 border border-white/10 rounded-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-gold/80 text-xs tracking-widest uppercase bg-white/5">
                <th className="py-4 px-4 font-normal">Datum</th>
                <th className="py-4 px-4 font-normal">Vorname</th>
                <th className="py-4 px-4 font-normal">Nachname</th>
                <th className="py-4 px-4 font-normal">E-Mail</th>
                <th className="py-4 px-4 font-normal">Instagram</th>
              </tr>
            </thead>
            <tbody>
              {registrations.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-white/40 italic">
                    Noch keine Registrierungen vorhanden.
                  </td>
                </tr>
              ) : (
                registrations.map((reg) => (
                  <tr key={reg.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 text-white/60 text-sm">
                      {new Date(reg.createdAt).toLocaleString("de-DE", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </td>
                    <td className="py-4 px-4 font-medium">{reg.firstName}</td>
                    <td className="py-4 px-4 font-medium">{reg.lastName}</td>
                    <td className="py-4 px-4 text-white/80">{reg.email}</td>
                    <td className="py-4 px-4 text-white/80">
                      {reg.instagram ? (
                        <a 
                          href={`https://instagram.com/${reg.instagram.replace('@', '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gold hover:underline"
                        >
                          {reg.instagram}
                        </a>
                      ) : (
                        <span className="text-white/30">-</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
