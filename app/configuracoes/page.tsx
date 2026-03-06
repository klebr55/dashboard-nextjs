import Link from "next/link";
import { Lock } from "lucide-react";

export default function ConfiguracoesPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 p-6 text-slate-100">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-72 w-72 rounded-full bg-blue-600/20 blur-[50px]" />
      </div>

      <section className="relative z-10 w-full max-w-2xl rounded-2xl border border-gov-blue/60 bg-slate-900/85 p-8 shadow-[0_18px_55px_rgba(2,6,23,0.65)] backdrop-blur-xl">
        <div className="mb-6 inline-flex rounded-xl border border-gov-blue/70 bg-gov-blue/25 p-3 text-slate-100">
          <Lock size={22} strokeWidth={2} />
        </div>

        <h1 className="text-2xl font-semibold text-slate-100">
          Acesso Restrito
        </h1>

        <p className="mt-4 text-sm leading-7 text-slate-300">
          O modulo de Configuracoes requer credenciais de nivel DGA-8 ou
          superior associadas ao Active Directory da SEFAZ-MT.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex rounded-lg border border-gov-blue/70 bg-gov-blue/30 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-cyan-300/30 hover:bg-cyan-300/10 hover:text-cyan-100"
        >
          Voltar ao Dashboard
        </Link>
      </section>
    </main>
  );
}
