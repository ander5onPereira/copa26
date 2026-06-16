import { getFlagUrl } from "@/data/countries";
import { countries2 } from "@/data/countries2";
import Link from "@/lib/compat-link";
import { motion } from "framer-motion";
import { Search, Trophy } from "lucide-react";
import { useMemo, useState } from "react";

export default function Teams() {
  const [q, setQ] = useState("");
  const [continent, setContinent] = useState("ALL");
  const continents = useMemo(
    () => ["ALL", ...Array.from(new Set(countries2.map((c) => c.continent)))],
    [],
  );
  const filtered = useMemo(
    () =>
      countries2.filter(
        (c) =>
          (continent === "ALL" || c.continent === continent) &&
          (c.name.toLowerCase().includes(q.toLowerCase()) ||
            c.shortName.toLowerCase().includes(q.toLowerCase())),
      ),
    [q, continent],
  );
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-8">
        <h1 className="text-4xl sm:text-5xl font-display font-extrabold">Seleções</h1>
        <p className="text-muted-foreground mt-2">
          {countries2.length} seleções participantes da Copa 2026.
        </p>
      </div>

      <div className="glass rounded-2xl p-4 mb-8 grid sm:grid-cols-[1fr_220px] gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <div className="rounded-md bg-linear-to-r from-brasil-green via-brasil-yellow to-brasil-green p-px border border-transparent focus-within:border-brasil-green focus-within:border-opacity-60 focus-within:ring-2 focus-within:ring-(--brasil-green)/30">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar seleção..."
              className="w-full pl-10 pr-4 py-2.5 rounded-md bg-surface-2 border border-transparent focus:outline-none focus:ring-2 focus:ring-(--brasil-green)/20 transition text-foreground"
            />
          </div>
        </div>
        <div className="rounded-md bg-linear-to-r from-brasil-green via-brasil-yellow to-brasil-green p-px border border-transparent focus-within:border-brasil-green focus-within:border-opacity-60 focus-within:ring-2 focus-within:ring-(--brasil-green)/30">
          <select
            value={continent}
            onChange={(e) => setContinent(e.target.value)}
            className="w-full px-3 py-3.5 rounded-[0.875rem] bg-surface-2 border border-transparent focus:outline-none focus:ring-2 focus:ring-(--brasil-green)/20 transition text-sm text-foreground"
          >
            {continents.map((c) => (
              <option key={c} value={c} className="text-foreground bg-surface">
                {c === "ALL" ? "Todos continentes" : c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: Math.min(i * 0.03, 0.4) }}
          >
            <Link
              to="/country/$slug"
              params={{ slug: c.slug }}
              className="group block glass rounded-2xl overflow-hidden hover-lift relative"
              style={{
                ["--theme-primary" as any]: c.theme.primary,
                ["--theme-secondary" as any]: c.theme.secondary,
              }}
            >
              <div className="absolute inset-x-0 top-0 h-1 gradient-theme opacity-60 group-hover:opacity-100 transition" />
              <div className="relative aspect-16/10 overflow-hidden">
                <img
                  src={getFlagUrl(c.flagCode)}
                  alt={c.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent" />
                <div className="absolute top-2 right-2 glass-strong text-[11px] px-2 py-1 rounded-md font-bold">
                  #{c.ranking}
                </div>
                {c.titles > 0 && (
                  <div className="absolute top-2 left-2 glass-strong text-[11px] px-2 py-1 rounded-md font-bold inline-flex items-center gap-1 text-brasil-yellow">
                    <Trophy className="h-3 w-3" /> {c.titles}
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="font-bold truncate">{c.shortName}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{c.continent}</div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
