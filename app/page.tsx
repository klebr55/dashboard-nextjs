"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Link from "next/link";
import {
  BarChart3,
  FileSpreadsheet,
  LayoutDashboard,
  PieChart,
  Settings,
  ShieldCheck,
} from "lucide-react";
import Background3D from "./components/Background3D";

type MetricCard = {
  title: string;
  value: string;
  trend: string;
  detail: string;
};

type DensityMode = "compacto" | "confortavel";
type ScaleMode = "padrao" | "telao";

const DENSITY_STORAGE_KEY = "sefaz-ui-density";
const SCALE_STORAGE_KEY = "sefaz-ui-scale";

const isDensityMode = (value: string): value is DensityMode => {
  return value === "compacto" || value === "confortavel";
};

const isScaleMode = (value: string): value is ScaleMode => {
  return value === "padrao" || value === "telao";
};

const metricCards: MetricCard[] = [
  {
    title: "Arrecadacao Total",
    value: "R$ 4,98 bi",
    trend: "+8,7% no acumulado",
    detail: "Fonte: SIAFEM",
  },
  {
    title: "Meta Mensal",
    value: "R$ 5,40 bi",
    trend: "92,2% atingido",
    detail: "Planejamento 2026",
  },
  {
    title: "IPVA",
    value: "R$ 1,16 bi",
    trend: "+3,1% no mes",
    detail: "Base estadual",
  },
  {
    title: "ICMS",
    value: "R$ 2,74 bi",
    trend: "+5,4% no mes",
    detail: "Atualizado hoje",
  },
];

const sidebarItems = [
  { icon: LayoutDashboard, href: "/" },
  { icon: BarChart3, href: "/indicadores" },
  { icon: PieChart, href: "/analises" },
  { icon: FileSpreadsheet, href: "/relatorios" },
  { icon: Settings, href: "/configuracoes" },
];

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const [density, setDensity] = useState<DensityMode>(() => {
    if (typeof window === "undefined") {
      return "confortavel";
    }

    const storedDensity = localStorage.getItem(DENSITY_STORAGE_KEY);
    return storedDensity && isDensityMode(storedDensity)
      ? storedDensity
      : "confortavel";
  });
  const [scale, setScale] = useState<ScaleMode>(() => {
    if (typeof window === "undefined") {
      return "padrao";
    }

    const storedScale = localStorage.getItem(SCALE_STORAGE_KEY);
    return storedScale && isScaleMode(storedScale) ? storedScale : "padrao";
  });

  const isCompact = density === "compacto";
  const isBigScreen = scale === "telao";

  useEffect(() => {
    const ctx = gsap.context(() => {
      const animatedItems = [
        headerRef.current,
        ...cardRefs.current.filter(Boolean),
      ] as HTMLElement[];

      gsap.fromTo(
        animatedItems,
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
        },
      );
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(DENSITY_STORAGE_KEY, density);
  }, [density]);

  useEffect(() => {
    localStorage.setItem(SCALE_STORAGE_KEY, scale);
  }, [scale]);

  return (
    <div
      ref={rootRef}
      className={`relative min-h-screen overflow-hidden bg-slate-950 text-slate-100 selection:bg-gov-blue/35 ${isBigScreen ? "text-[1.07rem]" : "text-base"}`}
    >
      <Background3D />

      <div className="relative z-10 flex min-h-screen">
        <aside className="fixed inset-y-0 left-0 z-20 hidden w-20 flex-col items-center border-r border-gov-blue/55 bg-slate-950/80 py-6 backdrop-blur-xl lg:flex">
          <div className="mb-2 text-[10px] font-semibold tracking-[0.24em] text-slate-300">
            SEFAZ
          </div>
          <div className="mb-10 flex h-10 w-10 items-center justify-center rounded-xl border border-gov-blue/70 bg-gov-blue/25 text-slate-100 shadow-[0_0_28px_rgba(17,24,75,0.5)]">
            <LayoutDashboard size={20} strokeWidth={2} />
          </div>

          <nav className="flex flex-1 flex-col items-center gap-4">
            {sidebarItems.map((item, index) => {
              const Icon = item.icon;
              const classes =
                "relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-transparent text-slate-400 transition hover:border-cyan-300/30 hover:bg-cyan-300/10 hover:text-cyan-100";

              if (item.href) {
                return (
                  <Link
                    key={`${item.href}-${index}`}
                    href={item.href}
                    className={classes}
                  >
                    {index === 0 ? (
                      <span className="absolute -left-2 h-5 w-0.5 rounded-full bg-gov-blue" />
                    ) : null}
                    <Icon size={19} strokeWidth={1.9} />
                  </Link>
                );
              }

              return (
                <button key={`btn-${index}`} className={classes} type="button">
                  {index === 0 ? (
                    <span className="absolute -left-2 h-5 w-0.5 rounded-full bg-gov-blue" />
                  ) : null}
                  <Icon size={19} strokeWidth={1.9} />
                </button>
              );
            })}
          </nav>
          <div className="rounded-md border border-gov-blue/70 bg-gov-blue/15 px-2 py-1 text-[10px] tracking-[0.2em] text-slate-200">
            MT
          </div>
        </aside>

        <main
          className={`ml-0 flex w-full flex-col px-4 py-4 pb-24 sm:px-6 lg:ml-20 ${isCompact ? "sm:py-4 lg:px-8 lg:py-5 lg:pb-6" : "sm:py-6 lg:px-10 lg:py-8 lg:pb-8"}`}
        >
          <header
            ref={headerRef}
            className={`mb-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-gov-blue/70 bg-slate-900/70 opacity-0 shadow-[0_0_0_1px_rgba(17,24,75,0.52),0_20px_60px_rgba(2,6,23,0.68)] backdrop-blur-xl md:flex-row md:items-center ${isCompact ? "px-4 py-3" : "px-5 py-4"}`}
          >
            <div className="flex flex-col gap-1.5">
              <p className="inline-flex w-fit rounded-full border border-slate-700 bg-slate-800/50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400 backdrop-blur-sm">
                Portal De Inteligencia Fiscal
              </p>
              <h1
                className={`font-bold tracking-[0.01em] text-slate-100 ${isBigScreen ? "text-2xl md:text-4xl lg:text-5xl" : "text-xl md:text-3xl lg:text-4xl"}`}
              >
                Governo De Mato Grosso
              </h1>
              <p
                className={`max-w-3xl border-l-4 border-gov-blue pl-3 font-medium text-slate-300 ${isBigScreen ? "text-base" : "text-sm"}`}
              >
                SEFAZ - Secretaria de Estado de Fazenda
              </p>
            </div>

            <div className="flex w-full items-center justify-between gap-3 md:w-auto md:justify-end">
              <div className="hidden rounded-xl border border-gov-blue/70 bg-slate-950/50 p-2 lg:block">
                <div className="grid gap-2">
                  <div className="grid grid-cols-[88px_1fr] items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                      Densidade
                    </span>
                    <div className="grid w-50 grid-cols-2 rounded-lg border border-gov-blue/70 bg-slate-900/80 p-1">
                      {(["compacto", "confortavel"] as const).map((item) => (
                        <button
                          key={item}
                          onClick={() => {
                            setDensity(item);
                          }}
                          className={`rounded-md px-2.5 py-1 text-center text-[10px] uppercase tracking-[0.12em] transition ${density === item ? "bg-gov-blue/70 text-slate-100" : "text-slate-400 hover:bg-cyan-300/10 hover:text-cyan-100"}`}
                          type="button"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-[88px_1fr] items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                      Escala
                    </span>
                    <div className="grid w-50 grid-cols-2 rounded-lg border border-gov-blue/70 bg-slate-900/80 p-1">
                      {(
                        [
                          { value: "padrao", label: "Padrao" },
                          { value: "telao", label: "Telao" },
                        ] as const
                      ).map((item) => (
                        <button
                          key={item.value}
                          onClick={() => {
                            setScale(item.value);
                          }}
                          className={`rounded-md px-2.5 py-1 text-center text-[10px] uppercase tracking-[0.12em] transition ${scale === item.value ? "bg-gov-blue/70 text-slate-100" : "text-slate-400 hover:bg-cyan-300/10 hover:text-cyan-100"}`}
                          type="button"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-right leading-tight">
                <p
                  className={`font-mono uppercase tracking-[0.12em] text-slate-200 ${isBigScreen ? "text-xs" : "text-[11px]"}`}
                >
                  Ambiente Seguro
                </p>
                <p
                  className={`${isBigScreen ? "text-sm" : "text-xs"} text-slate-300`}
                >
                  Atualizacao em tempo real
                </p>
              </div>
              <div
                className={`flex items-center justify-center rounded-full border border-gov-blue/80 bg-gov-blue/30 font-mono font-semibold text-slate-100 ${isBigScreen ? "h-12 w-12 text-base" : "h-10 w-10 text-sm"}`}
              >
                MT
              </div>
            </div>
          </header>

          <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {metricCards.map((card, index) => (
              <article
                key={card.title}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
                className={`relative overflow-hidden rounded-2xl border border-gov-blue/60 bg-slate-900/65 opacity-0 shadow-[0_10px_35px_rgba(15,23,42,0.65)] backdrop-blur-lg ${isCompact ? "p-4" : "p-5"}`}
              >
                <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gov-blue to-transparent" />
                <p
                  className={`uppercase tracking-[0.22em] text-slate-300 ${isBigScreen ? "text-xs" : "text-[11px]"}`}
                >
                  {card.title}
                </p>
                <p
                  className={`font-semibold text-slate-100 ${isCompact ? "mt-2" : "mt-3"} ${isBigScreen ? "text-3xl lg:text-4xl" : "text-2xl"}`}
                >
                  {card.value}
                </p>
                <p
                  className={`${isBigScreen ? "mt-3 text-base" : "mt-2 text-sm"} text-emerald-300/85`}
                >
                  {card.trend}
                </p>
                <p
                  className={`${isBigScreen ? "mt-3 text-xs" : "mt-2 text-[11px]"} font-mono uppercase tracking-[0.14em] text-slate-400`}
                >
                  {card.detail}
                </p>
              </article>
            ))}
          </section>

          <section
            className={`flex min-h-0 flex-1 flex-col rounded-3xl border border-gov-blue/60 bg-linear-to-br from-slate-900/82 via-slate-900/72 to-gov-blue/35 shadow-[0_22px_80px_rgba(8,47,73,0.45)] backdrop-blur-2xl ${isCompact ? "p-2.5 lg:p-3" : "p-3 lg:p-4"}`}
          >
            <div
              className={`mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gov-blue/70 bg-slate-950/45 ${isCompact ? "px-3 py-2" : "px-4 py-2"}`}
            >
              <p className="inline-flex w-fit rounded-full border border-slate-700 bg-slate-800/50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-400 backdrop-blur-sm">
                Monitor Fiscal Integrado
              </p>
              <p
                className={`inline-flex w-fit rounded-md border border-gov-blue/70 bg-gov-blue/20 px-2.5 py-1 font-mono uppercase tracking-[0.12em] text-slate-200 ${isBigScreen ? "text-xs" : "text-[11px]"}`}
              >
                Power BI Embedded
              </p>
            </div>

            <div className="mb-3 flex items-start gap-3 rounded-lg border border-blue-800/60 bg-blue-950/40 p-3 text-slate-300 md:p-4">
              <ShieldCheck
                className="mt-0.5 shrink-0 text-blue-400"
                size={18}
              />
              <p className="text-xs leading-6 md:text-sm">
                Ambiente de Homologacao / Prototipo. Os dados apresentados neste
                painel sao macroeconomicos, agregados e de dominio publico
                (Publish to Web). Este ambiente nao processa informacoes
                sensiveis ou pessoais, operando em total conformidade com a Lei
                Geral de Protecao de Dados (LGPD).
              </p>
            </div>

            <div className="w-full min-h-137.5 flex-1 overflow-hidden rounded-lg border border-gov-blue/60 bg-slate-950/55 md:h-full">
              <iframe
                title="Power BI Preview"
                src="https://app.powerbi.com/view?r=eyJrIjoiOGQ1NjhmZmQtZTllYy00MjBiLWEwYTgtMGZjMjg2NzI1NDc2IiwidCI6IjNlYzkyOTY5LTVhNTEtNGYxOC04YWM5LWVmOThmYmFmYTk3OCJ9&language=pt-BR&formatLocale=pt-BR"
                className="block h-full w-full rounded-lg"
                loading="lazy"
              />
            </div>
          </section>
        </main>
      </div>

      <nav className="fixed bottom-0 z-50 flex w-full justify-around bg-slate-950 p-4 lg:hidden">
        {sidebarItems.map((item, index) => {
          const Icon = item.icon;
          const classes =
            "flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-transparent text-slate-300 transition hover:border-cyan-300/30 hover:bg-cyan-300/10 hover:text-cyan-100";

          if (item.href) {
            return (
              <Link
                key={`mobile-${item.href}-${index}`}
                href={item.href}
                className={classes}
              >
                <Icon size={20} strokeWidth={1.9} />
              </Link>
            );
          }

          return (
            <button
              key={`mobile-btn-${index}`}
              className={classes}
              type="button"
            >
              <Icon size={20} strokeWidth={1.9} />
            </button>
          );
        })}
      </nav>
    </div>
  );
}
