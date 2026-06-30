import { countries2 } from "./countries2";
import teamsData from "./MOC/teams.json";

export interface Player {
  name: string;
  club: string;
  number?: number;
}

export interface CountryTheme {
  primary: string;
  secondary: string;
  accent?: string;
}

export interface Country {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  flag: string; // emoji
  flagCode: string; // for flag images
  continent: string;
  ranking: number;
  titles: number;
  runnerUps: number;
  appearances: number;
  matchesPlayed: number;
  wins: number;
  goals: number;
  history: string;
  theme: CountryTheme;
  coach: {
    name: string;
    nationality: string;
    since: number;
    photo?: string;
  };
  players: {
    goalkeepers: Player[];
    defenders: Player[];
    midfielders: Player[];
    forwards: Player[];
  };
  timeline: { year: number; event: string }[];
}

const flagUrl = (code: string) => {
  return `https://flagcdn.com/w320/${code.toLowerCase()}.png`;
};

export const countries: Country[] = [
  {
    id: "bra",
    slug: "brasil",
    name: "Brasil",
    shortName: "BRA",
    flag: "🇧🇷",
    flagCode: "br",
    continent: "América do Sul",
    ranking: 1,
    titles: 5,
    runnerUps: 2,
    appearances: 23,
    matchesPlayed: 114,
    wins: 76,
    goals: 237,
    history:
      "A Seleção Brasileira é a maior vencedora da história das Copas do Mundo, com cinco títulos conquistados (1958, 1962, 1970, 1994 e 2002) e participação em todas as edições do torneio. O futebol-arte brasileiro inspira gerações ao redor do mundo.",
    theme: { primary: "#FFDF00", secondary: "#009C3B", accent: "#002776" },
    coach: { name: "Dorival Júnior", nationality: "Brasil", since: 2024 },
    players: {
      goalkeepers: [
        { name: "Alisson", club: "Liverpool" },
        { name: "Ederson", club: "Manchester City" },
        { name: "Bento", club: "Al-Nassr" },
      ],
      defenders: [
        { name: "Marquinhos", club: "PSG" },
        { name: "Éder Militão", club: "Real Madrid" },
        { name: "Danilo", club: "Flamengo" },
        { name: "Wendell", club: "Porto" },
      ],
      midfielders: [
        { name: "Casemiro", club: "Manchester United" },
        { name: "Bruno Guimarães", club: "Newcastle" },
        { name: "Lucas Paquetá", club: "West Ham" },
      ],
      forwards: [
        { name: "Vinícius Jr.", club: "Real Madrid" },
        { name: "Rodrygo", club: "Real Madrid" },
        { name: "Endrick", club: "Real Madrid" },
        { name: "Raphinha", club: "Barcelona" },
      ],
    },
    timeline: [
      { year: 1930, event: "Primeira participação em Copas" },
      { year: 1958, event: "Primeiro título mundial (Suécia)" },
      { year: 1962, event: "Bicampeão (Chile)" },
      { year: 1970, event: "Tricampeão e posse definitiva da Jules Rimet" },
      { year: 1994, event: "Tetracampeão (EUA)" },
      { year: 2002, event: "Pentacampeão (Coreia/Japão)" },
      { year: 2026, event: "Em busca do hexa" },
    ],
  },
  {
    id: "arg",
    slug: "argentina",
    name: "Argentina",
    shortName: "ARG",
    flag: "🇦🇷",
    flagCode: "ar",
    continent: "América do Sul",
    ranking: 2,
    titles: 3,
    runnerUps: 3,
    appearances: 18,
    matchesPlayed: 88,
    wins: 47,
    goals: 152,
    history:
      "A Albiceleste é tricampeã mundial (1978, 1986 e 2022), terra de Maradona e Messi. Em 2022, no Catar, conquistou seu terceiro título em uma final histórica contra a França.",
    theme: { primary: "#75AADB", secondary: "#FFFFFF", accent: "#FCBF49" },
    coach: { name: "Lionel Scaloni", nationality: "Argentina", since: 2018 },
    players: {
      goalkeepers: [
        { name: "Emiliano Martínez", club: "Aston Villa" },
        { name: "Walter Benítez", club: "PSV" },
      ],
      defenders: [
        { name: "Cristian Romero", club: "Tottenham" },
        { name: "Nicolás Otamendi", club: "Benfica" },
        { name: "Nahuel Molina", club: "Atlético Madrid" },
      ],
      midfielders: [
        { name: "Rodrigo De Paul", club: "Atlético Madrid" },
        { name: "Enzo Fernández", club: "Chelsea" },
        { name: "Alexis Mac Allister", club: "Liverpool" },
      ],
      forwards: [
        { name: "Lionel Messi", club: "Inter Miami" },
        { name: "Julián Álvarez", club: "Atlético Madrid" },
        { name: "Lautaro Martínez", club: "Inter" },
      ],
    },
    timeline: [
      { year: 1978, event: "Primeiro título (em casa)" },
      { year: 1986, event: "Bi com Maradona (México)" },
      { year: 2022, event: "Tricampeã com Messi (Catar)" },
    ],
  },
  {
    id: "fra",
    slug: "franca",
    name: "França",
    shortName: "FRA",
    flag: "🇫🇷",
    flagCode: "fr",
    continent: "Europa",
    ranking: 3,
    titles: 2,
    runnerUps: 2,
    appearances: 16,
    matchesPlayed: 73,
    wins: 39,
    goals: 136,
    history:
      "Les Bleus conquistaram a Copa em 1998 (em casa) e em 2018 (Rússia). Conhecida pela diversidade técnica e velocidade ofensiva.",
    theme: { primary: "#002654", secondary: "#ED2939", accent: "#FFFFFF" },
    coach: { name: "Didier Deschamps", nationality: "França", since: 2012 },
    players: {
      goalkeepers: [
        { name: "Mike Maignan", club: "Milan" },
        { name: "Brice Samba", club: "Lens" },
      ],
      defenders: [
        { name: "William Saliba", club: "Arsenal" },
        { name: "Dayot Upamecano", club: "Bayern" },
        { name: "Theo Hernández", club: "Milan" },
      ],
      midfielders: [
        { name: "Aurélien Tchouaméni", club: "Real Madrid" },
        { name: "Eduardo Camavinga", club: "Real Madrid" },
        { name: "Antoine Griezmann", club: "Atlético Madrid" },
      ],
      forwards: [
        { name: "Kylian Mbappé", club: "Real Madrid" },
        { name: "Ousmane Dembélé", club: "PSG" },
        { name: "Marcus Thuram", club: "Inter" },
      ],
    },
    timeline: [
      { year: 1998, event: "Primeiro título em casa" },
      { year: 2018, event: "Bicampeã (Rússia)" },
      { year: 2022, event: "Vice no Catar" },
    ],
  },
  {
    id: "ger",
    slug: "alemanha",
    name: "Alemanha",
    shortName: "GER",
    flag: "🇩🇪",
    flagCode: "de",
    continent: "Europa",
    ranking: 16,
    titles: 4,
    runnerUps: 4,
    appearances: 20,
    matchesPlayed: 112,
    wins: 67,
    goals: 232,
    history:
      "Tetracampeã (1954, 1974, 1990 e 2014), a Alemanha é sinônimo de organização tática e mentalidade vencedora.",
    theme: { primary: "#000000", secondary: "#DD0000", accent: "#FFCE00" },
    coach: { name: "Julian Nagelsmann", nationality: "Alemanha", since: 2023 },
    players: {
      goalkeepers: [
        { name: "Manuel Neuer", club: "Bayern" },
        { name: "Marc-André ter Stegen", club: "Barcelona" },
      ],
      defenders: [
        { name: "Antonio Rüdiger", club: "Real Madrid" },
        { name: "Joshua Kimmich", club: "Bayern" },
      ],
      midfielders: [
        { name: "Toni Kroos", club: "Real Madrid" },
        { name: "Jamal Musiala", club: "Bayern" },
        { name: "Florian Wirtz", club: "Leverkusen" },
      ],
      forwards: [
        { name: "Kai Havertz", club: "Arsenal" },
        { name: "Niclas Füllkrug", club: "West Ham" },
      ],
    },
    timeline: [
      { year: 1954, event: "Milagre de Berna" },
      { year: 1974, event: "Bi em casa" },
      { year: 1990, event: "Tri (Itália)" },
      { year: 2014, event: "Tetra no Brasil" },
    ],
  },
  {
    id: "esp",
    slug: "espanha",
    name: "Espanha",
    shortName: "ESP",
    flag: "🇪🇸",
    flagCode: "es",
    continent: "Europa",
    ranking: 8,
    titles: 1,
    runnerUps: 0,
    appearances: 16,
    matchesPlayed: 67,
    wins: 32,
    goals: 108,
    history:
      "Campeã em 2010 com o tiki-taka, La Roja revolucionou o futebol mundial com posse de bola e toques curtos.",
    theme: { primary: "#AA151B", secondary: "#F1BF00", accent: "#FFFFFF" },
    coach: { name: "Luis de la Fuente", nationality: "Espanha", since: 2022 },
    players: {
      goalkeepers: [
        { name: "Unai Simón", club: "Athletic Bilbao" },
        { name: "David Raya", club: "Arsenal" },
      ],
      defenders: [
        { name: "Aymeric Laporte", club: "Al-Nassr" },
        { name: "Dani Carvajal", club: "Real Madrid" },
      ],
      midfielders: [
        { name: "Rodri", club: "Manchester City" },
        { name: "Pedri", club: "Barcelona" },
        { name: "Fabián Ruiz", club: "PSG" },
      ],
      forwards: [
        { name: "Lamine Yamal", club: "Barcelona" },
        { name: "Nico Williams", club: "Athletic Bilbao" },
        { name: "Álvaro Morata", club: "Milan" },
      ],
    },
    timeline: [
      { year: 2010, event: "Campeã na África do Sul" },
      { year: 2024, event: "Campeã da Euro" },
    ],
  },
  {
    id: "eng",
    slug: "inglaterra",
    name: "Inglaterra",
    shortName: "ENG",
    flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    flagCode: "gb-eng",
    continent: "Europa",
    ranking: 4,
    titles: 1,
    runnerUps: 0,
    appearances: 16,
    matchesPlayed: 74,
    wins: 32,
    goals: 104,
    history:
      "Berço do futebol moderno, conquistou a Copa em 1966, em casa. Hoje vive geração talentosa em busca do bi.",
    theme: { primary: "#FFFFFF", secondary: "#CE1124", accent: "#012169" },
    coach: { name: "Thomas Tuchel", nationality: "Alemanha", since: 2025 },
    players: {
      goalkeepers: [
        { name: "Jordan Pickford", club: "Everton" },
        { name: "Aaron Ramsdale", club: "Southampton" },
      ],
      defenders: [
        { name: "John Stones", club: "Manchester City" },
        { name: "Harry Maguire", club: "Manchester United" },
        { name: "Kyle Walker", club: "Manchester City" },
      ],
      midfielders: [
        { name: "Jude Bellingham", club: "Real Madrid" },
        { name: "Declan Rice", club: "Arsenal" },
      ],
      forwards: [
        { name: "Harry Kane", club: "Bayern" },
        { name: "Bukayo Saka", club: "Arsenal" },
        { name: "Phil Foden", club: "Manchester City" },
      ],
    },
    timeline: [
      { year: 1966, event: "Campeã em casa" },
      { year: 2018, event: "Semifinalista" },
    ],
  },
  {
    id: "por",
    slug: "portugal",
    name: "Portugal",
    shortName: "POR",
    flag: "🇵🇹",
    flagCode: "pt",
    continent: "Europa",
    ranking: 6,
    titles: 0,
    runnerUps: 0,
    appearances: 8,
    matchesPlayed: 33,
    wins: 16,
    goals: 51,
    history:
      "Berço de Eusébio, Figo e Cristiano Ronaldo. Campeã da Euro 2016, busca seu primeiro Mundial.",
    theme: { primary: "#006600", secondary: "#FF0000", accent: "#FFFF00" },
    coach: { name: "Roberto Martínez", nationality: "Espanha", since: 2023 },
    players: {
      goalkeepers: [
        { name: "Diogo Costa", club: "Porto" },
        { name: "Rui Patrício", club: "Al-Ain" },
      ],
      defenders: [
        { name: "Rúben Dias", club: "Manchester City" },
        { name: "Pepe", club: "Porto" },
        { name: "João Cancelo", club: "Al-Hilal" },
      ],
      midfielders: [
        { name: "Bruno Fernandes", club: "Manchester United" },
        { name: "Bernardo Silva", club: "Manchester City" },
        { name: "Vitinha", club: "PSG" },
      ],
      forwards: [
        { name: "Cristiano Ronaldo", club: "Al-Nassr" },
        { name: "Bernardo Silva", club: "Manchester City" },
        { name: "Rafael Leão", club: "Milan" },
      ],
    },
    timeline: [
      { year: 1966, event: "3º lugar com Eusébio" },
      { year: 2006, event: "4º lugar" },
      { year: 2016, event: "Euro" },
    ],
  },
  {
    id: "ned",
    slug: "holanda",
    name: "Holanda",
    shortName: "NED",
    flag: "🇳🇱",
    flagCode: "nl",
    continent: "Europa",
    ranking: 7,
    titles: 0,
    runnerUps: 3,
    appearances: 11,
    matchesPlayed: 55,
    wins: 30,
    goals: 96,
    history:
      "Tradicional, três vezes vice-campeã (1974, 1978, 2010). A Laranja Mecânica revolucionou o futebol com Cruyff.",
    theme: { primary: "#FF6900", secondary: "#21468B", accent: "#FFFFFF" },
    coach: { name: "Ronald Koeman", nationality: "Holanda", since: 2023 },
    players: {
      goalkeepers: [{ name: "Bart Verbruggen", club: "Brighton" }],
      defenders: [
        { name: "Virgil van Dijk", club: "Liverpool" },
        { name: "Matthijs de Ligt", club: "Manchester United" },
        { name: "Denzel Dumfries", club: "Inter" },
      ],
      midfielders: [
        { name: "Frenkie de Jong", club: "Barcelona" },
        { name: "Tijjani Reijnders", club: "Milan" },
      ],
      forwards: [
        { name: "Memphis Depay", club: "Corinthians" },
        { name: "Cody Gakpo", club: "Liverpool" },
        { name: "Xavi Simons", club: "RB Leipzig" },
      ],
    },
    timeline: [
      { year: 1974, event: "Vice (Alemanha)" },
      { year: 2010, event: "Vice (África do Sul)" },
    ],
  },
  {
    id: "usa",
    slug: "estados-unidos",
    name: "Estados Unidos",
    shortName: "USA",
    flag: "🇺🇸",
    flagCode: "us",
    continent: "América do Norte",
    ranking: 11,
    titles: 0,
    runnerUps: 0,
    appearances: 11,
    matchesPlayed: 37,
    wins: 9,
    goals: 41,
    history:
      "Anfitriã da Copa de 1994 e co-anfitriã em 2026, vem crescendo no futebol mundial com nova geração talentosa na MLS e Europa.",
    theme: { primary: "#B22234", secondary: "#3C3B6E", accent: "#FFFFFF" },
    coach: { name: "Mauricio Pochettino", nationality: "Argentina", since: 2024 },
    players: {
      goalkeepers: [{ name: "Matt Turner", club: "Crystal Palace" }],
      defenders: [
        { name: "Sergiño Dest", club: "PSV" },
        { name: "Chris Richards", club: "Crystal Palace" },
        { name: "Antonee Robinson", club: "Fulham" },
      ],
      midfielders: [
        { name: "Tyler Adams", club: "Bournemouth" },
        { name: "Weston McKennie", club: "Juventus" },
        { name: "Yunus Musah", club: "Milan" },
      ],
      forwards: [
        { name: "Christian Pulisic", club: "Milan" },
        { name: "Folarin Balogun", club: "Monaco" },
        { name: "Tim Weah", club: "Juventus" },
      ],
    },
    timeline: [
      { year: 1930, event: "3º lugar (1ª Copa)" },
      { year: 1994, event: "Anfitriã" },
      { year: 2026, event: "Co-anfitriã" },
    ],
  },
  {
    id: "mex",
    slug: "mexico",
    name: "México",
    shortName: "MEX",
    flag: "🇲🇽",
    flagCode: "mx",
    continent: "América do Norte",
    ranking: 14,
    titles: 0,
    runnerUps: 0,
    appearances: 17,
    matchesPlayed: 60,
    wins: 16,
    goals: 60,
    history:
      "Co-anfitriã em 2026, o México é uma das forças da CONCACAF, com torcida apaixonada e tradição em Copas.",
    theme: { primary: "#006847", secondary: "#CE1126", accent: "#FFFFFF" },
    coach: { name: "Javier Aguirre", nationality: "México", since: 2024 },
    players: {
      goalkeepers: [
        { name: "Guillermo Ochoa", club: "Salernitana" },
        { name: "Luis Malagón", club: "América" },
      ],
      defenders: [
        { name: "César Montes", club: "Lokomotiv" },
        { name: "Johan Vásquez", club: "Genoa" },
      ],
      midfielders: [
        { name: "Edson Álvarez", club: "West Ham" },
        { name: "Luis Chávez", club: "Dynamo Moscow" },
      ],
      forwards: [
        { name: "Hirving Lozano", club: "San Diego FC" },
        { name: "Santiago Giménez", club: "Feyenoord" },
        { name: "Raúl Jiménez", club: "Fulham" },
      ],
    },
    timeline: [
      { year: 1970, event: "Anfitriã" },
      { year: 1986, event: "Anfitriã" },
      { year: 2026, event: "Co-anfitriã" },
    ],
  },
  {
    id: "can",
    slug: "canada",
    name: "Canadá",
    shortName: "CAN",
    flag: "🇨🇦",
    flagCode: "ca",
    continent: "América do Norte",
    ranking: 30,
    titles: 0,
    runnerUps: 0,
    appearances: 2,
    matchesPlayed: 6,
    wins: 0,
    goals: 2,
    history:
      "Co-anfitriã da Copa 2026, viveu sua segunda participação em 2022 e busca afirmação como potência emergente.",
    theme: { primary: "#FF0000", secondary: "#FFFFFF", accent: "#FF0000" },
    coach: { name: "Jesse Marsch", nationality: "EUA", since: 2024 },
    players: {
      goalkeepers: [{ name: "Maxime Crépeau", club: "Portland Timbers" }],
      defenders: [
        { name: "Alphonso Davies", club: "Bayern" },
        { name: "Moïse Bombito", club: "Nice" },
      ],
      midfielders: [
        { name: "Stephen Eustáquio", club: "Porto" },
        { name: "Ismaël Koné", club: "Marseille" },
      ],
      forwards: [
        { name: "Jonathan David", club: "Lille" },
        { name: "Cyle Larin", club: "Mallorca" },
      ],
    },
    timeline: [
      { year: 1986, event: "Estreia em Copas" },
      { year: 2022, event: "Volta após 36 anos" },
      { year: 2026, event: "Co-anfitriã" },
    ],
  },
  {
    id: "uru",
    slug: "uruguai",
    name: "Uruguai",
    shortName: "URU",
    flag: "🇺🇾",
    flagCode: "uy",
    continent: "América do Sul",
    ranking: 13,
    titles: 2,
    runnerUps: 0,
    appearances: 14,
    matchesPlayed: 59,
    wins: 25,
    goals: 89,
    history:
      "Bicampeã mundial (1930 e 1950), o Uruguai escreveu páginas históricas com o Maracanazo e tem tradição de garra e raça.",
    theme: { primary: "#0038A8", secondary: "#FCD116", accent: "#FFFFFF" },
    coach: { name: "Marcelo Bielsa", nationality: "Argentina", since: 2023 },
    players: {
      goalkeepers: [{ name: "Sergio Rochet", club: "Internacional" }],
      defenders: [
        { name: "Ronald Araújo", club: "Barcelona" },
        { name: "José Giménez", club: "Atlético Madrid" },
      ],
      midfielders: [
        { name: "Federico Valverde", club: "Real Madrid" },
        { name: "Manuel Ugarte", club: "Manchester United" },
      ],
      forwards: [
        { name: "Darwin Núñez", club: "Liverpool" },
        { name: "Maxi Araújo", club: "Sporting" },
        { name: "Facundo Pellistri", club: "Granada" },
      ],
    },
    timeline: [
      { year: 1930, event: "Primeira Copa (campeão)" },
      { year: 1950, event: "Maracanazo" },
      { year: 2010, event: "4º lugar" },
    ],
  },
  {
    id: "bel",
    slug: "belgica",
    name: "Bélgica",
    shortName: "BEL",
    flag: "🇧🇪",
    flagCode: "be",
    continent: "Europa",
    ranking: 5,
    titles: 0,
    runnerUps: 0,
    appearances: 14,
    matchesPlayed: 49,
    wins: 20,
    goals: 67,
    history:
      "Geração de ouro recente, 3º lugar em 2018 na Rússia. Combina técnica e força física europeia.",
    theme: { primary: "#000000", secondary: "#FAE042", accent: "#ED2939" },
    coach: { name: "Domenico Tedesco", nationality: "Itália", since: 2023 },
    players: {
      goalkeepers: [{ name: "Thibaut Courtois", club: "Real Madrid" }],
      defenders: [
        { name: "Wout Faes", club: "Leicester" },
        { name: "Timothy Castagne", club: "Fulham" },
      ],
      midfielders: [
        { name: "Kevin De Bruyne", club: "Manchester City" },
        { name: "Youri Tielemans", club: "Aston Villa" },
      ],
      forwards: [
        { name: "Romelu Lukaku", club: "Napoli" },
        { name: "Jérémy Doku", club: "Manchester City" },
        { name: "Leandro Trossard", club: "Arsenal" },
      ],
    },
    timeline: [
      { year: 1986, event: "4º lugar" },
      { year: 2018, event: "3º lugar (Rússia)" },
    ],
  },
  {
    id: "cro",
    slug: "croacia",
    name: "Croácia",
    shortName: "CRO",
    flag: "🇭🇷",
    flagCode: "hr",
    continent: "Europa",
    ranking: 9,
    titles: 0,
    runnerUps: 1,
    appearances: 6,
    matchesPlayed: 27,
    wins: 13,
    goals: 39,
    history:
      "Vice-campeã em 2018 e 3ª colocada em 2022, mesmo sendo um país pequeno é uma das forças do futebol mundial.",
    theme: { primary: "#FF0000", secondary: "#FFFFFF", accent: "#171796" },
    coach: { name: "Zlatko Dalić", nationality: "Croácia", since: 2017 },
    players: {
      goalkeepers: [{ name: "Dominik Livaković", club: "Girona" }],
      defenders: [
        { name: "Joško Gvardiol", club: "Manchester City" },
        { name: "Josip Stanišić", club: "Bayern" },
      ],
      midfielders: [
        { name: "Luka Modrić", club: "Real Madrid" },
        { name: "Mateo Kovačić", club: "Manchester City" },
      ],
      forwards: [
        { name: "Andrej Kramarić", club: "Hoffenheim" },
        { name: "Bruno Petković", club: "Dinamo Zagreb" },
      ],
    },
    timeline: [
      { year: 1998, event: "3º lugar (estreia)" },
      { year: 2018, event: "Vice (Rússia)" },
      { year: 2022, event: "3º lugar (Catar)" },
    ],
  },
  {
    id: "jpn",
    slug: "japao",
    name: "Japão",
    shortName: "JPN",
    flag: "🇯🇵",
    flagCode: "jp",
    continent: "Ásia",
    ranking: 17,
    titles: 0,
    runnerUps: 0,
    appearances: 7,
    matchesPlayed: 24,
    wins: 7,
    goals: 24,
    history:
      "Maior potência asiática no futebol moderno, surpreendeu em 2022 ao vencer Alemanha e Espanha. Disciplina e técnica refinada.",
    theme: { primary: "#BC002D", secondary: "#FFFFFF", accent: "#000000" },
    coach: { name: "Hajime Moriyasu", nationality: "Japão", since: 2018 },
    players: {
      goalkeepers: [{ name: "Zion Suzuki", club: "Parma" }],
      defenders: [
        { name: "Takehiro Tomiyasu", club: "Arsenal" },
        { name: "Ko Itakura", club: "Mönchengladbach" },
      ],
      midfielders: [
        { name: "Wataru Endo", club: "Liverpool" },
        { name: "Hidemasa Morita", club: "Sporting" },
      ],
      forwards: [
        { name: "Takefusa Kubo", club: "Real Sociedad" },
        { name: "Kaoru Mitoma", club: "Brighton" },
        { name: "Daichi Kamada", club: "Crystal Palace" },
      ],
    },
    timeline: [
      { year: 1998, event: "Estreia em Copas" },
      { year: 2002, event: "Co-anfitriã" },
      { year: 2022, event: "Vence Alemanha e Espanha" },
    ],
  },
  {
    id: "mar",
    slug: "marrocos",
    name: "Marrocos",
    shortName: "MAR",
    flag: "🇲🇦",
    flagCode: "ma",
    continent: "África",
    ranking: 12,
    titles: 0,
    runnerUps: 0,
    appearances: 6,
    matchesPlayed: 22,
    wins: 5,
    goals: 16,
    history:
      "Em 2022, no Catar, fez história ao se tornar a primeira seleção africana semifinalista, eliminando Espanha e Portugal.",
    theme: { primary: "#C1272D", secondary: "#006233", accent: "#FFFFFF" },
    coach: { name: "Walid Regragui", nationality: "Marrocos", since: 2022 },
    players: {
      goalkeepers: [{ name: "Yassine Bounou", club: "Al-Hilal" }],
      defenders: [
        { name: "Achraf Hakimi", club: "PSG" },
        { name: "Romain Saïss", club: "Al-Shabab" },
        { name: "Noussair Mazraoui", club: "Manchester United" },
      ],
      midfielders: [
        { name: "Sofyan Amrabat", club: "Fenerbahçe" },
        { name: "Azzedine Ounahi", club: "Marseille" },
      ],
      forwards: [
        { name: "Hakim Ziyech", club: "Al-Duhail" },
        { name: "Youssef En-Nesyri", club: "Fenerbahçe" },
        { name: "Brahim Díaz", club: "Real Madrid" },
      ],
    },
    timeline: [
      { year: 1986, event: "Primeira africana nas oitavas" },
      { year: 2022, event: "4º lugar histórico" },
    ],
  },
];

export const getCountry = (slug: string) => countries2.find((c) => c.slug === slug);
export const getCountryById = (id: string) => countries2.find((c) => c.id === id);
export const getCountryByFlagCode = (flagCode: string) =>
  countries2.find((c) => c.flagCode.toLowerCase() === flagCode.toLowerCase());
export const getCountryNameByIso2 = (iso2: string) =>
  teamsData.teams.find((team) => team.iso2.toLowerCase() === iso2.toLowerCase())?.name_pt;
export const getFlagUrl = flagUrl;
