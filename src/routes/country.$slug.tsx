import Link from "@/lib/compat-link";
import { motion } from "framer-motion";
import { Trophy, Medal, Target, Goal, Users, Calendar, ArrowLeft, User } from "lucide-react";
import { getCountry, getFlagUrl, type Player } from "@/data/countries";
import { useParams } from "react-router-dom";
import { useEffect } from "react";

function CountryPage() {
  const { slug } = useParams();
  const c = typeof slug === "string" ? getCountry(slug) : undefined;
  useEffect(() => {
    if (c) document.title = `${c.name} — Copa 2026 Explorer`;
  }, [c]);
  if (!c) {
    return (
      <div className="min-h-[60vh] grid place-items-center">
        <div className="text-center">
          <h1 className="text-3xl font-display font-bold mb-2">Seleção não encontrada</h1>
          <Link to="/teams" className="text-brasil-yellow hover:underline">
            Ver todas as seleções
          </Link>
        </div>
      </div>
    );
  }

  const themeStyle = {
    ["--theme-primary" as any]: c.theme.primary,
    ["--theme-secondary" as any]: c.theme.secondary,
  };

  return (
    <div style={themeStyle}>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${c.theme.secondary}, transparent 70%)`,
            }}
          />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: `radial-gradient(ellipse 60% 50% at 80% 60%, ${c.theme.primary}, transparent 70%)`,
            }}
          />
        </div>
        <div className="mx-auto max-w-6xl px-6 pt-10 pb-14">
          <Link
            to="/teams"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6"
          >
            <ArrowLeft className="h-4 w-4" /> Voltar para seleções
          </Link>

          <p className="text-gradient-theme font-bold w-screen justify-center items-center text-center">
            Informações em atualização
          </p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-[280px_1fr] gap-8 items-center"
          >
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-3xl opacity-50 blur-2xl"
                style={{
                  background: `linear-gradient(135deg, ${c.theme.secondary}, ${c.theme.primary})`,
                }}
              />
              <img
                src={getFlagUrl(c.flagCode)}
                alt={c.name}
                className="relative w-full aspect-3/2 object-cover rounded-2xl ring-2 ring-white/10 shadow-2xl"
              />
            </div>
            <div>
              <div className="text-xs tracking-widest font-bold text-muted-foreground uppercase">
                {c.continent}
              </div>
              <h1 className="mt-2 text-5xl sm:text-6xl font-display font-extrabold text-gradient-theme">
                {c.shortName}
              </h1>
              <div className="mt-6 grid grid-cols-3 gap-3 max-w-md">
                <Stat icon={Trophy} label="Ranking FIFA" value={`#${c.ranking}`} />
                <Stat icon={Calendar} label="Participações" value={c.appearances} />
                <Stat icon={Medal} label="Títulos" value={c.titles} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 pb-20 space-y-14">
        {/* HISTÓRIA */}
        <Section title="História">
          <div className="glass rounded-2xl p-6 sm:p-8 text-muted-foreground leading-relaxed text-base sm:text-lg">
            {c.history}
          </div>
        </Section>

        {/* ESTATÍSTICAS */}
        <Section title="Estatísticas">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <BigStat icon={Trophy} label="Títulos" value={c.titles} />
            <BigStat icon={Medal} label="Vice-campeonatos" value={c.runnerUps} />
            <BigStat icon={Calendar} label="Jogos" value={c.matchesPlayed} />
            <BigStat icon={Target} label="Vitórias" value={c.wins} />
            <BigStat icon={Goal} label="Gols" value={c.goals} />
          </div>
        </Section>

        {/* TÉCNICO */}
        <Section title="Técnico Atual">
          <div className="glass-strong rounded-2xl p-6 flex items-center gap-5 max-w-md">
            <div className="h-20 w-20 rounded-2xl gradient-theme grid place-items-center shrink-0 shadow-lg">
              <User className="h-10 w-10 text-white/90" />
            </div>
            <div className="min-w-0">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                Treinador
              </div>
              <div className="text-xl font-display font-bold truncate">{c.coach.name}</div>
              <div className="text-sm text-muted-foreground mt-1">
                {c.coach.nationality} · desde {c.coach.since}
              </div>
            </div>
          </div>
        </Section>

        {/* ELENCO */}
        <Section title="Elenco">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <PlayerGroup title="Goleiros" players={c.players.goalkeepers} />
            <PlayerGroup title="Defensores" players={c.players.defenders} />
            <PlayerGroup title="Meio-campistas" players={c.players.midfielders} />
            <PlayerGroup title="Atacantes" players={c.players.forwards} />
          </div>
        </Section>

        {/* TIMELINE */}
        <Section title="Timeline Histórica">
          <div className="relative pl-8 sm:pl-10">
            <div className="absolute left-3 sm:left-4 top-0 bottom-0 w-px gradient-theme opacity-60" />
            {c.timeline.map((t: { year: number; event: string }, i: number) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.05 }}
                className="relative pb-6"
              >
                <div className="absolute left-[-1.45rem] sm:left-[-1.7rem] top-1 h-4 w-4 rounded-full gradient-theme ring-4 ring-background" />
                <div className="glass rounded-xl p-4">
                  <div className="text-xs font-bold tracking-widest text-gradient-theme">
                    {t.year}
                  </div>
                  <div className="mt-1 font-medium">{t.event}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
    >
      <h2 className="text-2xl sm:text-3xl font-display font-bold mb-5">{title}</h2>
      {children}
    </motion.section>
  );
}

function Stat({ icon: Icon, label, value }: { icon: any; label: string; value: string | number }) {
  return (
    <div className="glass rounded-xl p-3">
      <Icon className="h-4 w-4 text-theme-primary mb-1" />
      <div className="text-lg font-display font-bold">{value}</div>
      <div className="text-[10px] text-muted-foreground uppercase tracking-wider truncate">
        {label}
      </div>
    </div>
  );
}

function BigStat({ icon: Icon, label, value }: { icon: any; label: string; value: number }) {
  return (
    <div className="glass rounded-2xl p-5 text-center hover-lift">
      <Icon className="h-5 w-5 mx-auto mb-2 text-theme-primary" />
      <div className="text-3xl font-display font-extrabold">{value}</div>
      <div className="text-[11px] text-muted-foreground uppercase tracking-wider mt-1">{label}</div>
    </div>
  );
}

function PlayerGroup({ title, players }: { title: string; players: Player[] }) {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <Users className="h-4 w-4 text-theme-primary" />
        <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
          {title}
        </div>
      </div>
      <ul className="space-y-2">
        {players.map((p) => (
          <li key={p.name} className="text-sm">
            <div className="font-semibold truncate">{p.name}</div>
            <div className="text-xs text-muted-foreground truncate">{p.club}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CountryPage;
