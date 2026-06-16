import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { CD } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "CD"

export const RDCongo: Country = {
  id: "dr-congo",
  slug: "republica-democratica-do-congo",
  name: " Republicana Democrática do Congo de Futebol",
  shortName: "RD do Congo",
  flag: "🇨🇩",
  flagCode: flagCode,
  continent: "África",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 3,
  wins: 0,
  goals: 0,
  history:
    "A Seleção de Futebol da República Democrática do Congo, gerida pela Federação Congolesa de Futebol de Associação (FECOFA) e amplamente conhecida como 'Os Leopardos', ostenta uma das trajetórias mais ricas e pioneiras do continente africano. Bicampeã da Copa das Nações Africanas (CAN), conquistadas sob o antigo nome de Congo-Kinshasa (1968) e Zaire (1974), a nação fez história ao se tornar a primeira seleção da África Subsaariana a disputar uma Copa do Mundo da FIFA, na edição de 1974 na Alemanha Ocidental. Tradicionalmente caracterizada por um futebol de extraordinário vigor físico, velocidade avassaladora e atletas de imensa criatividade e ginga, a seleção voltou a se consolidar na primeira prateleira continental no século XXI. Sob o comando tático do experiente treinador francês Sébastien Desabre, a RD do Congo realizou uma campanha monumental na CAN de 2024, alcançando a quarta colocação e encantando com seu jogo coletivo envolvente, chegando forte ao ciclo de 2026 para brigar pelo retorno ao Mundial.",
  theme: {
    primary: "#007FFF",
    secondary: "#FFFFFF",
    accent: "#F7D117",
  },
  coach: {
    name: "Sébastien Desabre",
    nationality: "Francesa",
    since: 2022,
  },
  players: CD,
  timeline: [
    {
      year: 1919,
      event:
        "Fundação oficial da federação que daria origem à moderna FECOFA, estruturando o esporte no país.",
    },
    {
      year: 1964,
      event:
        "Afiliação oficial da federação nacional junto à FIFA e à Confederação Africana de Futebol (CAF).",
    },
    {
      year: 1968,
      event:
        "Conquista seu primeiro título inédito da Copa das Nações Africanas (CAN) sob o nome de Congo-Kinshasa, superando Gana na final.",
    },
    {
      year: 1974,
      event:
        "Ergue o bicampeonato da CAN na Etiópia sob a alcunha de Zaire, batendo a Zâmbia na grande decisão.",
    },
    {
      year: 1974,
      event:
        "Faz história ao se tornar a primeira seleção da África Subsaariana a disputar a fase final de uma Copa do Mundo da FIFA, na Alemanha Ocidental.",
    },
    {
      year: 1998,
      event:
        "Conquista de forma heroica a medalha de bronze na CAN em Burkina Faso, superando os donos da casa em uma eletrizante disputa de pênaltis.",
    },
    {
      year: 2009,
      event:
        "Sagra-se campeã da edição inaugural do Campeonato das Nações Africanas (CHAN), torneio voltado para atletas que atuam nos clubes locais.",
    },
    {
      year: 2015,
      event:
        "Realiza grande campanha na CAN em Guiné Equatorial, terminando a competição com a medalha de bronze continental.",
    },
    {
      year: 2024,
      event:
        "Surpreende o continente sob a liderança de Sébastien Desabre, eliminando o Egito nas oitavas e terminando na quarta colocação geral da CAN.",
    },
  ],
};
