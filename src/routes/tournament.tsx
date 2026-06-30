import { motion } from "framer-motion";
import { matchesByPhase, phaseLabels, type Phase } from "@/data/bracket";
import { MatchCard } from "@/components/MatchCard";
import { Trophy } from "lucide-react";

const phases: Phase[] = ["GRUPOS", "R32", "R16", "QF", "SF", "FINAL"];

export default function Tournament() {
  const third = matchesByPhase("3RD")[0];
  const final = matchesByPhase("FINAL")[0];
  return (
    <div className="mx-auto max-w-400 px-4 sm:px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 text-center"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-semibold tracking-widest text-muted-foreground mb-4">
          <Trophy className="h-3 w-3 text-brasil-yellow" /> MATA-MATA
        </div>
        <h1 className="text-4xl sm:text-5xl font-display font-extrabold">
          Árvore do <span className="text-gradient-brasil">Torneio</span>
        </h1>
        <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
          Acompanhe a jornada de cada seleção da fase de 16 avos até a grande final.
        </p>
      </motion.div>

      {/* Bracket */}
      <div className="overflow-x-auto pb-6">
        <div
          className="min-w-300 grid gap-4"
          style={{ gridTemplateColumns: "repeat(5, minmax(0, 1fr))" }}
        >
          {phases
            .filter((p) => p !== "GRUPOS")
            .map((p) => (
              <div key={p} className="space-y-3">
                <div className="text-center mb-3">
                  <div className="inline-block px-3 py-1 rounded-full glass text-[11px] font-bold tracking-widest text-brasil-yellow">
                    {phaseLabels[p]}
                  </div>
                </div>
                <div
                  className={`flex flex-col ${
                    p === "R32"
                      ? "gap-2"
                      : p === "R16"
                        ? "gap-3"
                        : p === "QF"
                          ? "gap-16 pt-8"
                          : p === "SF"
                            ? "gap-40 pt-20"
                            : "pt-44"
                  }`}
                >
                  {matchesByPhase(p).map((m, i) => (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <MatchCard match={m} />
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Champion + 3rd */}
      <div className="mt-12 grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-strong rounded-2xl p-6"
        >
          <div className="text-xs font-bold tracking-widest text-muted-foreground mb-3">
            DISPUTA DE 3º LUGAR
          </div>
          {third && <MatchCard match={third} />}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-strong rounded-2xl p-6 ring-2 ring-(--brasil-yellow)/40 relative overflow-hidden"
        >
          <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-(--brasil-yellow)/20 blur-3xl" />
          <div className="text-xs font-bold tracking-widest text-brasil-yellow mb-3 flex items-center gap-1">
            <Trophy className="h-3 w-3" /> GRANDE FINAL
          </div>
          {final && <MatchCard match={final} />}
        </motion.div>
      </div>
    </div>
  );
}
