import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { IQ } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "IQ"

export const Iraque: Country = {
  id: "iraq",
  slug: "iraque",
  name: " Iraquiana de Futebol",
  shortName: "Iraque",
  flag: "🇮🇶",
  flagCode: flagCode,
  continent: "Ásia",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 3,
  wins: 0,
  goals: 1,
  history:
    "A Seleção Iraquiana de Futebol, gerida pela Associação Iraquiana de Futebol (IFA) e carinhosamente apelidada de 'Os Leões da Mesopotâmia', possui uma das trajetórias mais emblemáticas, resilientes e inspiradoras do esporte mundial. O ápice absoluto de sua história continental ocorreu em 2007, quando o Iraque unificou um país profundamente fragmentado pela guerra ao conquistar de forma heroica e milagrosa a Copa da Ásia, superando a Arábia Saudita na final. No cenário mundial, a grande glória foi a classificação para a Copa do Mundo da FIFA de 1986, no México. Tradicionalmente caracterizada por um futebol de enorme imposição física, técnica apurada, raça e uma paixão incondicional, a seleção vive uma de suas eras mais promissoras sob o comando tático do espanhol Jesús Casas. Adotando um estilo focado no jogo coletivo, solidez estrutural e transições contundentes, o Iraque reconquistou o protagonismo regional e chega embalado ao ciclo de 2026, despontando como forte candidato a carimbar um retorno histórico ao palco do Mundial.",
  theme: {
    primary: "#007A3D",
    secondary: "#FFFFFF",
    accent: "#CE1126",
  },
  coach: {
    name: "Jesús Casas",
    nationality: "Espanhola",
    since: 2022,
  },
  players: IQ,
  timeline: [
    {
      year: 1948,
      event: "Fundação oficial da Associação Iraquiana de Futebol (IFA) na capital Bagdá.",
    },
    {
      year: 1950,
      event: "Filiação oficial da federação nacional junto à FIFA para competições internacionais.",
    },
    {
      year: 1964,
      event:
        "Conquista a Copa das Nações Árabes, erguendo seu primeiro troféu de relevância regional.",
    },
    {
      year: 1986,
      event:
        "Faz história ao se classificar de forma inédita e disputar a Copa do Mundo da FIFA no México.",
    },
    {
      year: 2004,
      event:
        "Encanta o planeta nos Jogos Olímpicos de Atenas ao realizar uma campanha épica e terminar na quarta colocação geral.",
    },
    {
      year: 2007,
      event:
        "Choca e une o mundo ao conquistar de forma milagrosa a Copa da Ásia, derrotando a Arábia Saudita na final por 1 a 0.",
    },
    {
      year: 2009,
      event:
        "Disputa a Copa das Confederações da FIFA na África do Sul, despedindo-se de forma invicta após endurecer jogos contra Espanha e os donos da casa.",
    },
    {
      year: 2023,
      event:
        "Conquista de forma dramática a Copa do Golfo jogando em casa na cidade de Basra, consolidando o ressurgimento do futebol no país.",
    },
    {
      year: 2024,
      event:
        "Realiza uma grande fase de grupos na Copa da Ásia, superando de forma histórica a potência do Japão por 2 a 1.",
    },
  ],
};
