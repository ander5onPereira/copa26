import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { AU } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "AU"

export const Australia: Country = {
  id: "australia",
  slug: "australia",
  name: "Seleção Australiana de Futebol",
  shortName: "Austrália",
  flag: "🇦🇺",
  flagCode: flagCode,
  continent: "Ásia",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 1,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 20,
  wins: 4,
  goals: 17,
  history:
    "A Seleção Australiana de Futebol, gerida pela Football Australia e amplamente conhecida como 'Socceroos', possui uma história única de transição e afirmação no cenário mundial. Soberana absoluta por décadas na Oceania (OFC), onde conquistou quatro títulos continentais, a Austrália tomou a decisão estratégica e histórica de se filiar à Confederação Asiática de Futebol (AFC) in 2006 para elevar seu nível competitivo. O impacto foi imediato: em 2015, ergueu a Copa da Ásia diante de sua torcida. Em Copas do Mundo da FIFA, os Socceroos carimbaram presença em seis edições, alcançando as oitavas de final em duas oportunidades de ouro (2006 e 2022). No Catar, a equipe realizou uma campanha memorável, vencendo Tunísia e Dinamarca na fase de grupos e endurancecendo o jogo contra a futura campeã Argentina. Caracterizada tradicionalmente por um futebol de imensa imposição física, disciplina atlética, combatividade aérea e um espírito coletivo resiliente, a seleção passou a viver um processo de renovação tática. Sob o comando técnico de Tony Popovic, a Austrália chega ao ciclo de 2026 focada em manter sua hegemonia nas Eliminatórias e carimbar o passaporte para mais um Mundial.",
  theme: {
    primary: "#FFCD00",
    secondary: "#FFFFFF",
    accent: "#00843D",
  },
  coach: {
    name: "Tony Popovic",
    nationality: "Australiana",
    since: 2024,
  },
  players: AU,
  timeline: [
    {
      year: 1911,
      event:
        "Fundação da primeira associação nacional de futebol na Austrália, embrião da atual federação.",
    },
    {
      year: 1963,
      event:
        "Filiação oficial da federação australiana junto à FIFA para disputar as eliminatórias mundiais.",
    },
    {
      year: 1974,
      event:
        "Estreia histórica em Copas do Mundo da FIFA na edição realizada na Alemanha Ocidental.",
    },
    {
      year: 1997,
      event:
        "Surpreende o planeta ao alcançar a grande final da Copa das Confederações da FIFA na Arábia Saudita, ficando com o vice-campeonato diante do Brasil.",
    },
    {
      year: 2005,
      event:
        "Garante um retorno histórico à Copa do Mundo após 32 anos ao eliminar o Uruguai em uma disputa de pênaltis épica em Sydney.",
    },
    {
      year: 2006,
      event:
        "Realiza grande campanha na Copa do Mundo da Alemanha, alcançando as oitavas de final de forma inédita sob o comando de Guus Hiddink.",
    },
    {
      year: 2006,
      event:
        "Deixa oficialmente a Confederação de Futebol da Oceania (OFC) e filia-se à Confederação Asiática de Futebol (AFC).",
    },
    {
      year: 2015,
      event:
        "Conquista seu maior e inédito título asiático ao erguer a taça da Copa da Ásia jogando diante de seus torcedores ao bater a Coreia do Sul na final.",
    },
    {
      year: 2022,
      event:
        "Faz história na Copa do Mundo do Catar ao igualar sua melhor campanha histórica, avançando para as oitavas de final com vitórias sobre Tunísia e Dinamarca.",
    },
  ],
};
