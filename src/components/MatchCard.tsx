import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";
import { CountryBadge } from "./CountryBadge";
import type { Match } from "@/data/bracket";
import { getCountryById } from "@/data/countries";

export function MatchCard({ match, compact }: { match: Match; compact?: boolean }) {
  const home = getCountryById(match.homeId);
  const away = getCountryById(match.awayId);
  const homeWon = match.winnerId === match.homeId;
  const awayWon = match.winnerId === match.awayId;
  // const date = new Date(match.date).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });

  const formatted = new Date(match.date.replace(" ", "T")).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
  });

  const time = new Date(match.date.replace(" ", "T")).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const date = `${formatted} ${time}h`;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
      className="glass rounded-xl  hover-lift relative overflow-hidden group"
    >
      {match.phase === "GRUPOS" && (
        <div className="flex items-center justify-center pb-1.5 pt-1 ">{`Grupo-${match.id.split("-")[0]}`}</div>
      )}
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-(--brasil-yellow)/40 to-transparent opacity-0 group-hover:opacity-100 transition" />
      <div className={`flex items-center justify-between pt-2 ${compact ? "gap-2" : "gap-3"}`}>
        <div className="flex-1 min-w-0">
          <CountryBadge countryId={match.homeId} size={compact ? "sm" : "md"} />
        </div>
        <div className="text-center px-2 shrink-0">
          {match.phase === "GRUPOS" || match.homeScore !== null ? (
            <div className="font-display font-bold text-lg sm:text-xl tabular-nums">
              <div className="flex items-center gap-5">
                {match.flagCode1 ? (
                  <img
                    src={`https://flagcdn.com/w320/${match.flagCode1.toLowerCase()}.png`}
                    alt={match.flagCode1}
                    loading="lazy"
                    className="h-8 w-12 mx-auto object-cover rounded-md ring-1 ring-white/10 shadow-lg group-hover:scale-110 transition-transform"
                  />
                ) : (
                  <>{match.position1}</>
                )}
                {match.flagCode2 ? (
                  <img
                    src={`https://flagcdn.com/w320/${match.flagCode2.toLowerCase()}.png`}
                    alt={match.flagCode2}
                    loading="lazy"
                    className="h-8 w-12 mx-auto object-cover rounded-md ring-1 ring-white/10 shadow-lg group-hover:scale-110 transition-transform"
                  />
                ) : null}
              </div>
              <div className="flex items-center gap-1 justify-center">
                {match.homeScore !== null && match.awayScore !== null && (
                  <>
                    <span
                      className={
                        match.homeScore > match?.awayScore ? "text-brasil-yellow w-full" : "w-full"
                      }
                    >
                      {match.homeScore}
                    </span>
                    <span className="text-muted-foreground mx-1 w-max">vs</span>
                    <span
                      className={
                        match.awayScore > match?.homeScore ? "text-brasil-yellow w-full" : "w-full"
                      }
                    >
                      {match.awayScore}
                    </span>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="flex gap-2 text-sm items-center">
              <div className="border-2 px-2 py-1 rounded">{match.position1}</div>
              <div className="font-display text-muted-foreground text-base">vs</div>
              <div className="border-2 px-2 py-1 rounded">{match.position2}</div>
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0 flex justify-end">
          <CountryBadge countryId={match.awayId} size={compact ? "sm" : "md"} align="right" />
        </div>
      </div>
      {!compact && (
        <div className="mt-3 pt-3 p-3 border-t border-white/5 flex items-center justify-between text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {date}
          </span>
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="h-3 w-3 shrink-0" />
            {match.stadium}
          </span>
        </div>
      )}
      {!home || !away ? null : null}
    </motion.div>
  );
}
