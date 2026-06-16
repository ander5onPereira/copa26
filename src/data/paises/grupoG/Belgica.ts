import { getAppearances } from "@/data/appearances";
import { Country } from "@/data/countries";
import { BE } from "@/data/player/b1";
import { getRanking } from "@/data/ranking";
import { getTitles } from "@/data/titles";

const flagCode = "BE"

export const Belgica: Country = {
  id: "belgium",
  slug: "belgica",
  name: " Belga de Futebol",
  shortName: "Bélgica",
  flag: "🇧🇪",
  flagCode: flagCode,
  continent: "Europa",
  ranking: getRanking(flagCode) || 0,
  titles: getTitles(flagCode) || 0,
  runnerUps: 0,
  appearances: getAppearances(flagCode) || 0,
  matchesPlayed: 51,
  wins: 21,
  goals: 69,
  history:
    "A Seleção Belga de Futebol, historicamente conhecida como 'Os Diabos Vermelhos', viveu no século XXI a era mais gloriosa e midiática de sua trajetória desportiva. Gerida pela Real Federação Belga de Futebol (RBFA), a equipe passou por uma profunda reestruturação metodológica em suas categorias de base na virada do milênio, o que resultou no surgimento da célebre 'Geração de Ouro' belga. Composta por atletas de padrão técnico extraordinário como Eden Hazard, Kevin De Bruyne, Thibaut Courtois e Romelu Lukaku, a Bélgica encantou o planeta e alcançou o topo do Ranking Mundial da FIFA pela primeira vez na história. O ápice dessa brilhante geração ocorreu na Copa do Mundo da FIFA de 2018, na Rússia, quando os belgas eliminaram a Seleção Brasileira nas quartas de final e conquistaram uma histórica terceira colocação. Atualmente sob o comando tático do treinador italiano Domenico Tedesco, a seleção atravessa um processo de renovação geracional mandatório, integrando jovens talentos de enorme potencial físico e técnico em velocidade de elite às referências experientes que permanecem no elenco. Mantendo um estilo de jogo pautado em rápidas transições ofensivas e forte circulação de bola, os Diabos Vermelhos chegam ao ciclo de 2026 focados em manter o protagonismo no cenário internacional.",
  theme: {
    primary: "#E30613",
    secondary: "#000000",
    accent: "#FFD900",
  },
  coach: {
    name: "Domenico Tedesco",
    nationality: "Italiana",
    since: 2023,
  },
  players: BE,
  timeline: [
    {
      year: 1895,
      event: "Fundação oficial da Real Federação Belga de Futebol (RBFA).",
    },
    {
      year: 1904,
      event:
        "Participa em Paris da fundação oficial da FIFA, sendo uma das nações pioneiras do esporte.",
    },
    {
      year: 1920,
      event:
        "Conquista a medalha de ouro no torneio de futebol dos Jogos Olímpicos de Antuérpia jogando em casa.",
    },
    {
      year: 1930,
      event:
        "Participação na edição inaugural da Copa do Mundo da FIFA realizada em território uruguaio.",
    },
    {
      year: 1980,
      event:
        "Alcança a final da Eurocopa na Itália, terminando com um histórico vice-campeonato continental frente à Alemanha Ocidental.",
    },
    {
      year: 1986,
      event:
        "Realiza brilhante campanha na Copa do Mundo do México, alcançando as semifinais e terminando na quarta colocação geral.",
    },
    {
      year: 2015,
      event:
        "Alcança pela primeira vez em sua história a liderança oficial do Ranking Mundial de Seleções da FIFA.",
    },
    {
      year: 2018,
      event:
        "Conquista seu melhor resultado histórico em Copas do Mundo ao faturar o terceiro lugar no Mundial da Rússia.",
    },
    {
      year: 2024,
      event:
        "Inicia processo definitivo de transição e renovação com foco no ciclo competitivo da Copa do Mundo de 2026.",
    },
  ],
};
