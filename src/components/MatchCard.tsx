import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";
import { CountryBadge } from "./CountryBadge";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import type { Match } from "@/data/bracket";
import { getCountryNameByIso2, getCountryById } from "@/data/countries";

export function MatchCard({ match, compact }: { match: Match; compact?: boolean }) {
  const home = getCountryById(match.homeId);
  const away = getCountryById(match.awayId);
  const homeLabel = match.flagCode1 ? getCountryNameByIso2(match.flagCode1) : undefined;
  const awayLabel = match.flagCode2 ? getCountryNameByIso2(match.flagCode2) : undefined;
  const homeWon = match.winnerId === match.homeId;
  const awayWon = match.winnerId === match.awayId;
  console.log({ match });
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
  const cod = match.id
    .replace("r32", "")
    .replace("r16", "")
    .replace("qf", "")
    .replace("sf", "")
    .replace("final", "")
    .replace("3rd", "")
    .replace("-", "");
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
      {match.phase === "R32" && (
        <div className="flex items-center justify-center">
          <span>F{cod}</span>
        </div>
      )}
      {match.phase === "R16" && (
        <div className="flex items-center justify-center">
          <span>8.F {cod}</span>
        </div>
      )}
      {match.phase === "QF" && (
        <div className="flex items-center justify-center">
          <span>QF {cod}</span>
        </div>
      )}
      {match.phase === "SF" && (
        <div className="flex items-center justify-center">
          <span>SF {cod}</span>
        </div>
      )}
      {match.phase === "FINAL" && (
        <div className="flex items-center justify-center">
          <span>{cod}</span>
        </div>
      )}
      <div className={`flex items-center justify-between pt-2 ${compact ? "gap-2" : "gap-3"}`}>
        <div className="flex-1 min-w-0">
          <CountryBadge countryId={match.homeId} size={compact ? "sm" : "md"} />
        </div>

        <div className="text-center px-2 shrink-0">
          {match.phase === "GRUPOS" ||
          match.homeScore !== null ||
          match.flagCode1 ||
          match.flagCode2 ? (
            <div className="font-display font-bold text-lg sm:text-xl tabular-nums">
              <div className="flex items-center gap-5">
                {match.flagCode1 ? (
                  <TooltipProvider delayDuration={0}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <img
                          src={`https://flagcdn.com/w320/${match.flagCode1.toLowerCase()}.png`}
                          alt={match.flagCode1}
                          loading="lazy"
                          className="h-8 w-12 object-cover rounded-md ring-1 ring-white/10 shadow-lg group-hover:scale-110 transition-transform"
                        />
                      </TooltipTrigger>
                      <TooltipContent side="top">
                        {homeLabel ? `${homeLabel} (${match.flagCode1})` : `${match.flagCode1}`}
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                ) : (
                  <>
                    <div className="border-2 px-2 py-1 rounded text-sm">{match.position1}</div>
                    <div className="font-display text-muted-foreground text-base">vs</div>
                  </>
                )}
                {match.flagCode2 ? (
                  <TooltipProvider delayDuration={0}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <img
                          src={`https://flagcdn.com/w320/${match.flagCode2.toLowerCase()}.png`}
                          alt={match.flagCode2}
                          loading="lazy"
                          className="h-8 w-12 object-cover rounded-md ring-1 ring-white/10 shadow-lg group-hover:scale-110 transition-transform"
                        />
                      </TooltipTrigger>
                      <TooltipContent side="top">
                        {awayLabel ? `${awayLabel} (${match.flagCode2})` : `${match.flagCode2}`}
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                ) : (
                  <>
                    <div className="font-display text-muted-foreground text-base">vs</div>
                    <div className="border-2 px-2 py-1 rounded text-sm">{match.position2}</div>
                  </>
                )}
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-1 justify-center">
                  {match.homeScore !== null && match.awayScore !== null && (
                    <>
                      <span
                        className={
                          match.homeScore > match?.awayScore
                            ? "text-brasil-yellow w-full"
                            : "w-full"
                        }
                      >
                        {match.homeScore}
                      </span>
                      <span className="text-muted-foreground mx-1 w-max">vs</span>
                      <span
                        className={
                          match.awayScore > match?.homeScore
                            ? "text-brasil-yellow w-full"
                            : "w-full"
                        }
                      >
                        {match.awayScore}
                      </span>
                    </>
                  )}
                </div>
                {match.penalties ? (
                  <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    {match.penalties.home} X {match.penalties.away}
                  </span>
                ) : null}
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
