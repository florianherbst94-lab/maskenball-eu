"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Registration = {
  id: string;
  firstName: string;
  email: string;
  instagram: string | null;
  createdAt: string;
};

export default function AdminPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchRegistrations() {
      try {
        const res = await fetch("/api/registration");
        const data = await res.json();
        
        if (!res.ok) {
          throw new Error(data.error || "Fehler beim Laden");
        }
        
        setRegistrations(data.registrations);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Ein Fehler ist aufgetreten");
      } finally {
        setIsLoading(false);
      }
    }

    fetchRegistrations();
  }, []);

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-ivory p-6 md:p-12 font-sans relative z-10">
      <div className="max-w-6xl mx-auto relative z-20">
        <div className="flex items-center justify-between mb-12 border-b border-white/10 pb-6">
          <div className="flex items-center gap-6">
            <Image 
              src="/images/logo.png" 
              alt="Maskenball Logo" 
              width={60} 
              height={60} 
            />
            <div>
              <h1 className="text-2xl font-serif tracking-widest text-gold uppercase">Gästeliste Admin</h1>
              <p className="text-white/50 text-sm mt-1">Pre-Registration Übersicht</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-serif text-white">{registrations.length}</p>
            <p className="text-gold/80 text-xs tracking-widest uppercase">Registrierungen</p>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 mb-8 text-sm">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-gold/80 text-xs tracking-widest uppercase">
                  <th className="py-4 px-4 font-normal">Datum</th>
                  <th className="py-4 px-4 font-normal">Vorname</th>
                  <th className="py-4 px-4 font-normal">E-Mail</th>
                  <th className="py-4 px-4 font-normal">Instagram</th>
                </tr>
              </thead>
              <tbody>
                {registrations.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-white/40 italic">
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
        )}
      </div>
    </main>
  );
}
