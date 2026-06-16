import { matches } from "@/data/bracket";
import { countries2 } from "@/data/countries2";
import Link from "@/lib/compat-link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Sparkles, Trophy, Users } from "lucide-react";

export default function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* Animated particles bg */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-(--brasil-green)/20 blur-3xl animate-float" />
          <div
            className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-(--brasil-yellow)/15 blur-3xl animate-float"
            style={{ animationDelay: "2s" }}
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 h-125 w-125 rounded-full bg-(--brasil-green)/5 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 100 }}
              className="inline-flex mb-8"
            >
              <div className="relative h-24 w-24 rounded-3xl gradient-brasil grid place-items-center shadow-2xl glow-theme animate-pulse-glow">
                <img src="/logo.png" alt="Trophy" className="h-20 w-20" />
                {/* <Trophy className="h-12 w-12 text-[#0A0F1C]" strokeWidth={2.5} /> */}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-semibold tracking-widest text-muted-foreground mb-6"
            >
              <Sparkles className="h-3 w-3 text-brasil-yellow" />
              Copa do Mundo · USA · CANADA · MEXICO
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-5xl sm:text-7xl lg:text-8xl font-display font-extrabold tracking-tight leading-[0.95]"
            >
              Copa do Mundo
              <br />
              <span className="text-gradient-brasil">2026 Explore</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="mt-8 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              Explore todas as seleções, resultados e a trajetória completa rumo ao título mundial.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mt-10 flex flex-wrap justify-center gap-3"
            >
              <Link
                to="/tournament"
                className="group inline-flex items-center gap-2 gradient-brasil text-[#0A0F1C] font-bold px-7 py-3.5 rounded-xl shadow-2xl hover:scale-105 transition-transform"
              >
                Explorar Torneio
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/teams"
                className="inline-flex items-center gap-2 glass px-7 py-3.5 rounded-xl font-semibold hover:bg-white/10 transition"
              >
                Ver Seleções
              </Link>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto"
          >
            {[
              { label: "Seleções", value: countries2.length, icon: Users },
              { label: "Partidas", value: matches.length, icon: Calendar },
              { label: "Estádios", value: 16, icon: Trophy },
              { label: "Países sede", value: 3, icon: Sparkles },
            ].map((s) => (
              <div key={s.label} className="glass rounded-2xl p-5 text-center hover-lift">
                <s.icon className="h-5 w-5 mx-auto text-brasil-yellow mb-2" />
                <div className="text-3xl font-display font-bold">{s.value}</div>
                <div className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured countries strip */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-3xl font-display font-bold">Seleções em destaque</h2>
            <p className="text-muted-foreground mt-1">Top do ranking FIFA</p>
          </div>
          <Link
            to="/teams"
            className="text-sm text-brasil-yellow font-semibold hover:underline inline-flex items-center gap-1"
          >
            Ver todas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[...countries2]
            .sort((a, b) => a.ranking - b.ranking)
            .slice(0, 6)
            .map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to="/country/$slug"
                  params={{ slug: c.slug }}
                  className="block glass rounded-2xl p-4 hover-lift text-center group"
                >
                  <img
                    src={`https://flagcdn.com/w320/${c.flagCode.toLowerCase()}.png`}
                    alt={c.name}
                    loading="lazy"
                    className="h-16 w-24 mx-auto object-cover rounded-md ring-1 ring-white/10 shadow-lg group-hover:scale-110 transition-transform"
                  />
                  <div className="mt-3 font-semibold text-sm truncate">{c.shortName}</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">#{c.ranking} FIFA</div>
                </Link>
              </motion.div>
            ))}
        </div>
      </section>
    </>
  );
}
