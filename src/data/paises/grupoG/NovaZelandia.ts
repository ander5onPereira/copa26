import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { NZ } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "NZ"

export const NovaZelandia: Country = {
  id: "new-zealand",
  slug: "nova-zelandia",
  name: " Neozelandesa de Futebol",
  shortName: "Nova Zelândia",
  flag: "🇳🇿",
  flagCode: flagCode,
  continent: "Oceania",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 1,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 6,
  wins: 0,
  goals: 4,
  history:
    "A Seleção Neozelandesa de Futebol, gerida pela New Zealand Football (NZF) e amplamente conhecida mundialmente como 'All Whites', assumiu a soberania absoluta no cenário da Oceania (OFC) após a saída da Austrália para a confederação asiática em 2006. Com seis títulos da Copa das Nações da Oceania, a Nova Zelândia gravou seu nome na história do futebol mundial com duas participações em Copas do Mundo da FIFA (1982 e 2010). A campanha de 2010, na África do Sul, tornou-se lendária: os All Whites despediram-se da competição de forma invicta, conquistando empates históricos contra Eslováquia, Paraguai e a então campeã mundial Itália, sendo a única equipe que não perdeu naquela edição do torneio. Tradicionalmente caracterizada por um futebol de intensa imposição física, forte jogo aéreo, disciplina tática e transições diretas, a seleção passa por um refinamento técnico sob o comando de Darren Bazeley. Com a expansão de vagas e uma vaga direta garantida para a Oceania na Copa do Mundo da FIFA de 2026, a Nova Zelândia lidera a transição geracional focada em craques internacionais para carimbar seu retorno definitivo ao grande palco do futebol global.",
  theme: {
    primary: "#FFFFFF",
    secondary: "#000000",
    accent: "#CCCCCC",
  },
  coach: {
    name: "Darren Bazeley",
    nationality: "Inglesa",
    since: 2023,
  },
  players: NZ,
  timeline: [
    {
      year: 1891,
      event:
        "Fundação oficial da federação nacional neozelandesa, estabelecendo as bases institucionais do esporte no país.",
    },
    {
      year: 1948,
      event:
        "Filiação oficial da Nova Zelândia junto à FIFA, abrindo caminhos internacionais para a nação.",
    },
    {
      year: 1966,
      event:
        "Torna-se um dos membros fundadores da Confederação de Futebol da Oceania (OFC) ao lado de Austrália, Fiji e Papua-Nova Guiné.",
    },
    {
      year: 1973,
      event:
        "Conquista a edição inaugural da Copa das Nações da Oceania jogando em casa, em Auckland.",
    },
    {
      year: 1982,
      event:
        "Estreia de forma histórica em Copas do Mundo da FIFA na edição realizada na Espanha, após uma longa jornada nas eliminatórias.",
    },
    {
      year: 1999,
      event:
        "Disputa sua primeira Copa das Confederações da FIFA no México, consolidando seu status continental no fim do século.",
    },
    {
      year: 2009,
      event:
        "Garante um retorno triunfal ao palco mundial ao vencer o Bahrein na repescagem intercontinental com gol histórico de Rory Fallon.",
    },
    {
      year: 2010,
      event:
        "Alcança o ápice de sua história na Copa do Mundo da África do Sul, despedindo-se de forma invicta na fase de grupos após três empates heróicos.",
    },
    {
      year: 2024,
      event:
        "Sagra-se hexacampeã da Copa das Nações da Oceania ao golear Vanuatu na grande final, confirmando sua soberania absoluta.",
    },
  ],
};
