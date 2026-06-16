import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { EG } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "EG"

export const Egito: Country = {
  id: "egito",
  slug: "egito",
  name: " Egípcia de Futebol",
  shortName: "Egito",
  flag: "🇪🇬",
  flagCode: flagCode,
  continent: "África",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 7,
  wins: 0,
  goals: 5,
  history:
    "A Seleção Egípcia de Futebol, gerida pela Associação Egípcia de Futebol (EFA) e conhecida mundialmente como 'Os Faraós', é a maior potência soberana e a dinastia mais vitoriosa da história do futebol africano. Ostentando o recorde absoluto de sete títulos da Copa das Nações Africanas (CAN), o Egito também foi pioneiro ao se tornar a primeira nação do continente a disputar uma Copa do Mundo da FIFA, ainda em 1934. Historicamente caracterizada por um futebol de extraordinária inteligência tática, técnica refinada, posse de bola envolvente e uma força coletiva implacável, a seleção passou a ser temida globalmente por sua capacidade competitiva de elite. Sob o comando tático do lendário ex-jogador e agora treinador Hossam Hassan, e liderada em campo pelo craque de impacto mundial Mohamed Salah, a equipe mescla astros internacionais com a base multicampeã dos gigantes locais Al-Ahly e Zamalek. Focados em traduzir sua histórica soberania continental em sucesso global, os Faraós chegam ao ciclo de 2026 como fortes candidatos a carimbar o passaporte e buscar uma campanha de destaque no Mundial.",
  theme: {
    primary: "#CE1126",
    secondary: "#FFFFFF",
    accent: "#000000",
  },
  coach: {
    name: "Hossam Hassan",
    nationality: "Egípcia",
    since: 2024,
  },
  players: EG,
  timeline: [
    {
      year: 1921,
      event: "Fundação oficial da Associação Egípcia de Futebol (EFA) na capital Cairo.",
    },
    {
      year: 1923,
      event:
        "Filiação oficial da federação nacional junto à FIFA, consolidando sua presença internacional.",
    },
    {
      year: 1934,
      event:
        "Faz história ao se tornar a primeira seleção africana a disputar uma Copa do Mundo da FIFA, na edição realizada na Itália.",
    },
    {
      year: 1957,
      event:
        "Conquista a edição inaugural da Copa das Nações Africanas (CAN) no Sudão, iniciando sua dinastia continental.",
    },
    {
      year: 1990,
      event:
        "Retorna à Copa do Mundo na Itália após 56 anos, realizando jogos duros contra Holanda, Irlanda e Inglaterra.",
    },
    {
      year: 2006,
      event:
        "Sedia e conquista a CAN, dando início à maior sequência hegemônica da história do futebol africano.",
    },
    {
      year: 2010,
      event:
        "Sagra-se tricampeão consecutivo inédito da Copa das Nações Africanas (2006, 2008 e 2010), atingindo o ápice continental.",
    },
    {
      year: 2018,
      event:
        "Liderado por Mohamed Salah, o Egito quebra um longo jejum e carimba seu retorno à Copa do Mundo da FIFA na Rússia.",
    },
    {
      year: 2024,
      event:
        "A lenda do futebol nacional Hossam Hassan assume o comando técnico para capitanear o projeto rumo às Eliminatórias de 2026.",
    },
  ],
};
