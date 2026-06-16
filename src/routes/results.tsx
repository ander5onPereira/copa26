import { MatchCard } from "@/components/MatchCard";
import { matches, phaseLabels, stadiums, type Phase } from "@/data/bracket";
import { getCountryById } from "@/data/countries";
import { countries2 } from "@/data/countries2";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";

const phaseOptions: ("ALL" | Phase)[] = ["ALL", "GRUPOS", "R32", "R16", "QF", "SF", "3RD", "FINAL"];
const groupOptions = ["ALL", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"] as const;

type GroupOption = (typeof groupOptions)[number];

export default function Results() {
  const [phase, setPhase] = useState<"ALL" | Phase>("ALL");
  const [group, setGroup] = useState<GroupOption>("ALL");
  const [country, setCountry] = useState("ALL");
  const [stadium, setStadium] = useState("ALL");
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    return matches.filter((m) => {
      if (phase !== "ALL" && m.phase !== phase) return false;
      if (phase === "GRUPOS" && group !== "ALL" && !m.id.startsWith(`${group}-`)) return false;
      if (country !== "ALL" && m.flagCode1 !== country && m.flagCode2 !== country) return false;
      if (stadium !== "ALL" && m.stadium !== stadium) return false;
      if (q) {
        const lower = q.toLowerCase();
        const h = getCountryById(m.homeId)?.name.toLowerCase() ?? "";
        const a = getCountryById(m.awayId)?.name.toLowerCase() ?? "";
        if (!h.includes(lower) && !a.includes(lower) && !m.stadium.toLowerCase().includes(lower))
          return false;
      }
      return true;
    });
  }, [phase, group, country, stadium, q]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8">
        <h1 className="text-4xl sm:text-5xl font-display font-extrabold">Resultados</h1>
        <p className="text-muted-foreground mt-2">
          Filtre por fase, seleção, estádio ou pesquise em tempo real.
        </p>
      </div>

      {/* Filters */}
      <div className="glass rounded-2xl p-4 sm:p-5 mb-8 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <div className="rounded-md bg-linear-to-r from-brasil-green via-brasil-yellow to-brasil-green p-px border border-transparent focus-within:border-brasil-green focus-within:border-opacity-60 focus-within:ring-2 focus-within:ring-(--brasil-green)/30">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar por seleção ou estádio..."
              className="w-full pl-10 pr-4 py-3 rounded-md bg-surface-2 border border-transparent focus:outline-none focus:ring-2 focus:ring-(--brasil-green)/20 transition text-foreground"
            />
          </div>
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          <Select label="Fase" value={phase} onChange={(v) => setPhase(v as Phase | "ALL")}>
            {phaseOptions.map((p) => (
              <option key={p} value={p}>
                {p === "ALL" ? "Todas as fases" : phaseLabels[p]}
              </option>
            ))}
          </Select>
          {phase === "GRUPOS" && (
            <Select label="Grupo" value={group} onChange={(v) => setGroup(v as GroupOption)}>
              {groupOptions.map((g) => (
                <option key={g} value={g}>
                  {g === "ALL" ? "Todos os grupos" : `Grupo ${g}`}
                </option>
              ))}
            </Select>
          )}
          <Select label="Seleção" value={country} onChange={setCountry}>
            <option value="ALL">Todas as seleções</option>
            {countries2.map((c) => (
              <option key={c.flagCode} value={c.flagCode}>
                {c.shortName}
              </option>
            ))}
          </Select>
          <Select label="Estádio" value={stadium} onChange={setStadium}>
            <option value="ALL">Todos os estádios</option>
            {stadiums.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="text-sm text-muted-foreground mb-4">{filtered.length} partida(s)</div>
      <div className="grid sm:grid-cols-2 gap-4">
        {filtered.map((m) => (
          <MatchCard key={m.id} match={m} />
        ))}
      </div>
      {/* {console.log({ filtered })} */}
      {filtered.length === 0 && (
        <div className="glass rounded-2xl p-12 text-center text-muted-foreground">
          Nenhuma partida encontrada.
        </div>
      )}
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-widest text-muted-foreground font-semibold">
        {label}
      </span>
      <div className="mt-1 rounded-md bg-linear-to-r  from-brasil-green via-brasil-yellow to-brasil-green p-px border border-transparent focus-within:border-brasil-green focus-within:border-opacity-60 focus-within:ring-2 focus-within:ring-(--brasil-green)/30">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2.5 rounded-md bg-surface-2 border border-transparent focus:outline-none focus:ring-2 focus:ring-(--brasil-green)/20 transition text-sm text-foreground"
        >
          {children}
        </select>
      </div>
    </label>
  );
}
