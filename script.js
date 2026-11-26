"use strict";

const PERIODOS = {
  cenozoic:   { nome: "Cenozoico",  faixa: "66 Ma – Atual", cor: "#38bdf8" },
  cretaceous: { nome: "Cretáceo",   faixa: "145 – 66 Ma",   cor: "#a855f7" },
  jurassic:   { nome: "Jurássico",  faixa: "201 – 145 Ma",  cor: "#ff3b3b" },
  triassic:   { nome: "Triássico",  faixa: "252 – 201 Ma",  cor: "#ff2e93" },
  paleozoic:  { nome: "Paleozoico", faixa: "538 – 252 Ma",  cor: "#ff8c00" }
};

/* WIDGETS DAS ERAS / MAPAS PALEOGEOGRÁFICOS (DO MAIS RECENTE AO MAIS ANTIGO) */
const MAPAS_PALEOGEOGRAFICOS = [
  {
    id: "mapa-cenozoico",
    titulo: "Era Cenozoica",
    periodo: "cenozoic",
    idade: "66 Ma – Atual",
    arquivo: "img/Mapa-múndi Cenozoico.png",
    descricao: "Isolamento da Antártida, colisão da Índia com a Ásia e formação das rotas modernas de dispersão dos mamíferos.",
    credito: "Colorado Plateau Geosystems / Wikimedia Commons"
  },
  {
    id: "mapa-cretaceo",
    titulo: "Período Cretáceo",
    periodo: "cretaceous",
    idade: "145 – 66 Ma",
    arquivo: "img/Período Cretáceo.jpg",
    descricao: "Níveis elevados dos oceanos dividem continentes por mares epicontinentais (como o Mar Interior Ocidental).",
    credito: "Colorado Plateau Geosystems / Wikimedia Commons"
  },
  {
    id: "mapa-jurassico",
    titulo: "Período Jurássico",
    periodo: "jurassic",
    idade: "201 – 145 Ma",
    arquivo: "img/Período Jurássico.png",
    descricao: "Fragmentação inicial de Pangeia em Laurásia (norte) e Gondwana (sul), com abertura do Oceano Atlântico Central.",
    credito: "Colorado Plateau Geosystems / Wikimedia Commons"
  },
  {
    id: "mapa-triassico",
    titulo: "Período Triássico",
    periodo: "triassic",
    idade: "252 – 201 Ma",
    arquivo: "img/Período Triássico.jpg",
    descricao: "Interior árido de Pangeia favorece a irradiação terrestre de cinodontes, pseudossúquios e dos primeiros dinossauros.",
    credito: "Colorado Plateau Geosystems / Wikimedia Commons"
  },
  {
    id: "mapa-paleozoico",
    titulo: "Era Paleozoica (Permiano)",
    periodo: "paleozoic",
    idade: "538 – 252 Ma",
    arquivo: "img/Permiano.jpg",
    descricao: "Consolidação do supercontinente Pangeia cercado pelo oceano global Pantalássico e pelo mar de Paleo-Tétis.",
    credito: "Colorado Plateau Geosystems / Wikimedia Commons"
  }
];

/* SILHUETAS ANATÔMICAS EM DUAS CAMADAS (CONTORNO COLORIDO + ESQUELETO EM MARFIM) */
const SILHUETAS_MODELOS = {
  tetrapodomorph: {
    body: "M12,52 C22,38 42,35 68,36 C96,37 124,41 148,45 L172,41 L166,50 L172,58 L146,55 C132,57 118,58 106,58 L100,71 L89,70 L94,58 L56,58 L48,72 L37,70 L45,57 C27,57 14,55 12,52 Z",
    bones: "M19,50 L44,46 L76,45 L112,47 L146,49 L166,50 M26,45 L33,45 M48,47 L41,69 M98,48 L93,68 M58,46 L56,54 M68,46 L66,54 M78,46 L76,54 M88,47 L86,54 M120,48 L119,53 M132,49 L131,53"
  },
  lobe_finned_fish: {
    body: "M12,47 C24,34 48,31 76,33 C104,35 130,39 152,43 L176,32 L169,46 L176,60 L152,50 C130,54 104,57 76,58 C48,59 24,57 12,47 Z M54,56 L44,69 L36,66 L45,55 Z M106,55 L97,68 L89,65 L98,54 Z",
    bones: "M18,47 L48,45 L84,44 L122,45 L168,46 M26,42 L33,42 M49,47 L40,66 M101,47 L93,65 M60,44 L59,53 M72,44 L71,53 M84,44 L83,53 M96,45 L95,53 M116,45 L115,52"
  },
  pelycosaur: {
    body: "M16,52 C24,42 40,42 50,45 C60,15 104,13 118,46 L174,52 L118,56 L112,78 L99,78 L103,58 L60,58 L53,78 L41,78 L46,57 C30,57 18,56 16,52 Z",
    bones: "M22,51 L48,49 L84,47 L116,50 L168,52 M29,46 L35,46 M52,51 L47,75 M107,52 L105,75 M64,48 L62,23 M74,47 L73,19 M84,47 L84,18 M94,48 L95,21 M104,49 L106,27"
  },
  cynodont: {
    body: "M18,45 C25,33 41,34 52,38 C74,33 102,34 120,42 L168,46 L120,50 L114,74 L102,74 L106,53 L64,53 L57,74 L45,74 L51,52 C35,52 20,50 18,45 Z",
    bones: "M23,44 L46,42 L78,39 L114,44 L162,46 M30,39 L36,39 M53,43 L49,71 M108,45 L107,71 M66,40 L64,49 M76,40 L74,49 M86,41 L84,49 M96,42 L94,49"
  },
  basal_mammal: {
    body: "M22,49 C30,38 45,39 56,42 C74,35 98,36 112,45 C132,46 153,41 170,34 C155,47 134,51 112,50 L108,72 L97,72 L101,53 L64,53 L57,72 L47,72 L53,52 C38,52 24,52 22,49 Z",
    bones: "M27,48 L50,46 L80,42 L110,47 L164,37 M34,43 L40,43 M55,47 L51,70 M103,47 L101,70 M66,43 L65,50 M76,43 L75,50 M86,44 L85,50 M96,45 L95,50"
  },
  aquatic_mammal: {
    body: "M16,48 C28,37 49,38 64,40 C86,35 109,37 123,44 C142,39 164,38 176,47 C164,56 142,55 123,50 L112,70 L100,69 L106,52 L64,52 L54,70 L43,69 L51,51 C33,52 18,51 16,48 Z",
    bones: "M22,47 L52,45 L86,42 L119,47 L170,47 M30,42 L37,42 M55,46 L48,67 M110,47 L105,67 M68,43 L67,50 M80,43 L79,50 M92,44 L91,50 M104,45 L103,50"
  },
  proboscidean: {
    body: "M27,63 C25,44 31,24 48,20 C59,18 67,23 73,25 C94,19 119,21 134,34 L147,45 L136,47 L131,80 L117,80 L117,52 L72,52 L70,80 L55,80 L57,50 C47,50 39,55 36,69 C33,76 27,71 27,63 Z M35,46 C20,53 12,49 10,40 C16,45 25,45 36,41 Z",
    bones: "M43,29 L64,31 L96,27 L125,36 L141,45 M48,25 L54,25 M36,44 C24,49 16,47 13,42 M61,33 L60,77 M121,37 L123,77 M75,30 L74,48 M87,29 L86,48 M99,29 L98,48 M111,32 L110,48"
  },
  sabertooth: {
    body: "M21,36 C30,24 47,24 56,31 C76,27 103,28 123,35 L144,31 L140,38 L123,42 L119,78 L105,78 L108,49 L64,49 L57,78 L44,78 L49,46 L37,46 L34,58 L30,45 L21,42 Z",
    bones: "M27,35 L49,35 L84,33 L119,38 L140,34 M34,30 L40,30 M35,43 L34,56 M53,37 L49,75 M112,39 L110,75 M68,34 L66,46 M80,34 L78,46 M92,35 L90,46 M104,36 L102,46"
  },
  ground_sloth: {
    body: "M26,36 C34,27 46,28 54,33 C76,22 109,21 129,36 L158,57 L129,57 L125,80 L108,80 L110,55 L66,55 L57,80 L43,80 L49,48 C36,46 26,42 26,36 Z",
    bones: "M31,36 L51,37 L88,29 L123,40 L152,56 M38,31 L43,31 M53,39 L48,77 M116,42 L115,77 M70,32 L68,49 M84,30 L82,49 M98,31 L96,49 M110,35 L108,49"
  },
  glyptodont: {
    body: "M21,54 C25,43 36,42 43,45 C56,22 109,20 127,48 L169,54 L127,59 L119,78 L104,78 L106,60 L62,60 L55,78 L42,78 L45,58 C32,58 21,58 21,54 Z",
    bones: "M27,52 L45,50 C64,30 105,30 123,51 L163,54 M32,47 L38,47 M51,53 L47,75 M111,53 L111,75 M66,40 L66,56 M82,38 L82,56 M98,40 L98,56"
  },
  indricothere: {
    body: "M24,21 C35,14 50,16 56,25 L72,31 C95,25 119,27 135,38 L154,44 L135,47 L131,84 L117,84 L117,52 L74,52 L72,84 L57,84 L59,44 L43,31 L24,28 Z",
    bones: "M30,23 L49,25 L68,36 L100,33 L129,41 L150,44 M36,19 L43,19 M64,38 L63,81 M122,42 L123,81 M80,35 L79,48 M92,34 L91,48 M104,35 L103,48 M116,38 L115,48"
  },
  cetacean: {
    body: "M10,46 C26,35 51,37 74,41 C102,45 133,43 160,44 L175,35 L169,47 L175,59 L160,49 C131,53 98,55 68,51 L53,65 L45,62 L53,50 C33,49 16,49 10,46 Z",
    bones: "M16,46 L47,45 L84,47 L125,47 L166,47 M25,41 L33,41 M55,47 L48,62 M122,49 L126,56 M64,45 L63,50 M76,46 L75,51 M88,47 L87,52 M100,47 L99,52 M112,47 L111,52"
  },
  rauisuchian: {
    body: "M16,35 C28,26 47,27 58,34 C80,30 105,32 123,40 L174,46 L123,49 L115,78 L101,78 L106,52 L64,52 L57,76 L46,76 L51,48 L20,44 Z",
    bones: "M22,38 L51,38 L86,36 L119,43 L168,46 M30,32 L38,32 M54,40 L50,73 M108,44 L106,75 M68,37 L66,48 M80,37 L78,48 M92,38 L90,48 M104,40 L102,48"
  },
  crocodylomorph: {
    body: "M8,50 C24,44 46,43 64,43 C88,42 110,44 126,48 L178,51 L126,55 L116,72 L104,71 L109,56 L62,56 L51,71 L40,70 L48,55 C28,55 12,54 8,50 Z",
    bones: "M14,49 L52,48 L92,48 L124,50 L172,51 M26,45 L34,45 M54,50 L45,68 M112,51 L108,69 M68,47 L67,53 M80,47 L79,53 M92,47 L91,53 M104,48 L103,53"
  },
  pterosaur: {
    body: "M12,42 L47,33 L62,39 L94,11 L161,27 L107,46 L151,52 L105,54 L88,74 L77,72 L83,52 L57,48 L40,46 Z",
    bones: "M18,42 L51,39 L84,46 L145,52 M36,37 L42,37 M65,42 L94,16 L155,28 M85,48 L80,71"
  },
  azhdarchid: {
    body: "M8,26 L44,20 L58,34 L82,36 L104,10 L166,26 L108,45 L128,48 L106,52 L98,82 L88,82 L90,52 L68,48 L56,82 L47,82 L55,44 L38,31 L8,29 Z",
    bones: "M12,27 L42,26 L62,41 L92,44 L123,48 M34,23 L40,23 M72,39 L104,15 L160,27 M58,43 L51,79 M92,47 L92,79"
  },
  basal_archosaur: {
    body: "M26,38 C35,30 46,31 54,37 L76,35 C92,35 107,39 117,44 L174,45 L117,49 L115,80 L102,80 L105,52 L72,50 L63,66 L55,64 L61,46 L45,43 L26,42 Z",
    bones: "M31,39 L51,40 L84,41 L113,45 L170,45 M37,34 L43,34 M63,42 L58,63 M108,45 L107,77 M76,41 L75,48 M88,42 L87,48 M100,43 L99,48"
  },
  theropod_small: {
    body: "M20,31 C30,24 45,25 54,33 L74,34 C90,32 107,36 117,42 L176,39 L117,48 L113,80 L99,80 L104,51 L70,49 L61,66 L53,64 L60,44 L43,39 L22,38 Z",
    bones: "M26,34 L49,36 L84,39 L113,44 L171,40 M33,29 L39,29 M62,39 L56,63 M106,44 L104,77 M75,39 L74,46 M87,39 L86,46 M99,41 L98,46"
  },
  theropod_crested: {
    body: "M18,30 L26,18 L38,20 L46,27 L56,33 L76,34 C92,32 108,36 118,42 L176,41 L118,49 L114,80 L100,80 L105,51 L71,49 L62,65 L54,63 L61,44 L43,40 L20,38 Z",
    bones: "M24,33 L50,36 L85,39 L114,44 L170,41 M28,22 L36,22 M63,39 L57,62 M107,44 L105,77 M76,39 L75,46 M88,39 L87,46 M100,41 L99,46"
  },
  theropod_large: {
    body: "M14,27 C27,17 48,19 58,28 L78,30 C96,28 113,33 125,40 L176,42 L125,49 L119,82 L103,82 L108,52 L72,49 L65,62 L57,60 L63,44 L43,41 L16,38 Z",
    bones: "M22,31 L51,33 L88,36 L119,43 L170,42 M32,24 L40,24 M64,36 L60,59 M112,43 L109,79 M76,36 L74,46 M88,36 L86,46 M100,38 L98,46"
  },
  bird_basal: {
    body: "M24,34 C33,26 44,27 52,34 L76,34 L107,14 L124,32 L105,44 L170,46 L105,50 L98,76 L88,76 L92,50 L62,46 L43,40 L24,38 Z",
    bones: "M29,35 L49,36 L82,41 L105,46 L164,46 M35,30 L40,30 M71,38 L106,19 L119,31 M94,46 L92,73"
  },
  sauropodomorph: {
    body: "M18,23 C27,19 38,21 44,28 L66,35 C86,32 109,35 125,42 L176,47 L125,50 L119,80 L105,80 L109,53 L68,52 L59,70 L50,68 L57,47 L37,32 L18,29 Z",
    bones: "M23,26 L41,30 L64,40 L94,40 L121,45 L170,47 M28,22 L33,22 M59,42 L53,67 M112,45 L110,77 M75,40 L74,49 M87,40 L86,49 M99,41 L98,49"
  },
  sauropod_diplodocid: {
    body: "M6,36 C15,31 23,32 29,36 L68,36 C88,30 111,33 127,42 L178,46 L127,48 L121,80 L107,80 L111,53 L72,53 L66,80 L53,80 L58,47 L25,42 L6,40 Z",
    bones: "M10,38 L44,39 L70,40 L98,38 L123,44 L174,46 M16,34 L21,34 M61,43 L58,77 M114,45 L112,77 M77,40 L76,49 M89,39 L88,49 M101,40 L100,49"
  },
  sauropod_macronarian: {
    body: "M16,11 C25,7 35,9 40,17 L64,33 C84,31 105,36 119,44 L172,52 L119,52 L115,82 L102,82 L105,55 L68,54 L63,84 L49,84 L54,44 L33,20 L16,18 Z",
    bones: "M21,14 L37,19 L62,38 L92,41 L116,47 L166,52 M25,11 L30,11 M58,40 L55,81 M108,47 L107,79 M73,39 L72,50 M85,40 L84,50 M97,42 L96,50"
  },
  ornithischian_basal: {
    body: "M24,38 C33,30 44,31 52,37 L74,35 C90,33 107,37 117,43 L174,45 L117,49 L113,80 L100,80 L104,52 L70,50 L61,67 L53,65 L59,46 L43,43 L24,42 Z",
    bones: "M29,39 L49,40 L84,40 L113,45 L169,45 M35,34 L40,34 M61,42 L56,64 M106,45 L105,77 M75,40 L74,48 M87,40 L86,48 M99,42 L98,48"
  },
  hadrosaur: {
    body: "M16,38 C26,30 38,31 46,35 L68,14 L73,17 L54,37 C76,30 104,32 122,42 L176,45 L122,50 L116,80 L102,80 L106,53 L68,53 L60,76 L49,75 L56,48 L36,44 L16,42 Z",
    bones: "M22,39 L48,39 L69,18 M48,39 L86,37 L118,44 L170,45 M30,34 L36,34 M59,42 L53,72 M109,45 L108,77 M74,39 L73,49 M86,38 L85,49 M98,40 L97,49"
  },
  stegosaur: {
    body: "M18,52 C27,45 38,45 46,48 L56,32 L64,43 L74,21 L84,40 L96,19 L106,40 L116,26 L124,44 L167,44 L174,36 L165,48 L174,56 L127,52 L119,80 L104,80 L108,55 L64,56 L57,80 L45,80 L49,55 L18,55 Z",
    bones: "M23,52 L51,50 L88,44 L123,47 L167,47 M29,48 L34,48 M53,51 L50,77 M112,48 L110,77 M71,47 L70,53 M85,46 L84,53 M99,46 L98,53"
  },
  ankylosaur: {
    body: "M16,52 C22,42 37,41 46,45 C64,33 107,33 127,46 L161,48 C167,42 176,45 176,51 C176,57 167,60 161,54 L127,55 L119,78 L105,78 L108,58 L62,58 L55,78 L43,78 L46,57 C32,57 18,56 16,52 Z",
    bones: "M22,51 L47,49 L86,43 L123,50 L168,51 M28,46 L34,46 M51,51 L48,75 M112,51 L110,75 M67,45 L67,55 M83,44 L83,55 M99,45 L99,55"
  },
  ceratopsian: {
    body: "M14,44 L33,39 L18,28 L41,35 L52,20 C62,22 66,31 66,38 C86,31 111,33 127,43 L170,50 L127,53 L121,80 L106,80 L110,56 L66,56 L59,80 L46,80 L50,53 L20,51 Z",
    bones: "M22,45 L49,43 L88,39 L123,46 L164,50 M21,30 L42,38 M53,45 L51,77 M114,47 L112,77 M71,41 L70,52 M85,40 L84,52 M99,41 L98,52"
  },
  angiosperm: {
    body: "M90,84 L90,20 M90,64 C68,60 56,47 62,42 C71,40 82,51 90,64 Z M90,55 C112,51 124,38 118,33 C109,31 98,42 90,55 Z M90,37 C72,30 66,17 75,13 C82,11 88,24 90,37 Z M90,33 C108,26 114,13 105,9 C98,7 92,20 90,33 Z",
    bones: "M90,84 L90,16 M90,64 L65,45 M90,55 L115,36 M90,37 L76,16 M90,33 L104,12"
  }
};

function gerarSilhuetaSVG(tipo, periodoKey) {
  const modelo = SILHUETAS_MODELOS[tipo] || SILHUETAS_MODELOS.theropod_small;
  const cor = (PERIODOS[periodoKey] && PERIODOS[periodoKey].cor) || "#38bdf8";

  return `
    <svg viewBox="0 0 184 92" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="${modelo.body}" fill="${cor}" fill-opacity="0.25" stroke="${cor}" stroke-width="2" stroke-linejoin="round" />
      <path d="${modelo.bones}" fill="none" stroke="#f4efe6" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.94" />
    </svg>
  `;
}

/* LINHAGENS EVOLUTIVAS (100% INTERATIVAS) */
const LINHAGENS = [
  {
    id: "mammalia-crown",
    titulo: "Monotremata, Marsupialia & Placentalia",
    periodoLabel: "Jurássico – Cenozoico",
    descricao: "As três grandes divisões dos mamíferos atuais: monotremados ovíparos, metatérios (marsupiais) e eutérios (placentários), que irradiaram após a extinção K-Pg ocupando todos os biomas terrestres e marinhos.",
    principaisEspecies: [
      { nome: "Mammuthus primigenius", id: "mammuthus" },
      { nome: "Smilodon fatalis", id: "smilodon" },
      { nome: "Megatherium americanum", id: "megatherium" },
      { nome: "Glyptodon clavipes", id: "glyptodon" },
      { nome: "Paraceratherium bugtiense", id: "paraceratherium" },
      { nome: "Basilosaurus cetoides", id: "basilosaurus" },
      { nome: "Zalambdalestes lechei", id: "zalambdalestes" },
      { nome: "Sinodelphys szalayi", id: "sinodelphys" },
      { nome: "Steropodon galmani", id: "steropodon" },
      { nome: "Juramaia sinensis", id: "juramaia" }
    ]
  },
  {
    id: "mammaliaformes",
    titulo: "Mammaliaformes & Mamíferos Basais Mesozoicos",
    periodoLabel: "Triássico – Cretáceo",
    descricao: "Pequenos animais de metabolismo elevado que consolidaram a articulação mandibular dentário-escamosal e migraram os antigos ossos mandibulares para o ouvido médio, diversificando-se em nichos insetívoros, arborícolas, semiaquáticos e carnívoros.",
    principaisEspecies: [
      { nome: "Repenomamus giganticus", id: "repenomamus" },
      { nome: "Castorocauda lutrasimilis", id: "castorocauda" },
      { nome: "Hadrocodium wui", id: "hadrocodium" },
      { nome: "Morganucodon watsoni", id: "morganucodon" },
      { nome: "Brasilodon quadrangularis", id: "brasilodon" }
    ]
  },
  {
    id: "synapsida-basal",
    titulo: "Synapsida & Cynodontia Basais",
    periodoLabel: "Paleozoico – Triássico",
    descricao: "Ramo dos amniotas caracterizado por uma única fenestra temporal atrás de cada órbita. Dos pelicossauros permianos aos cinodontes triássicos surgiram dentição diferenciada, palato secundário ósseo, postura mais ereta e isolamento térmico.",
    principaisEspecies: [
      { nome: "Probainognathus jenseni", id: "probainognathus" },
      { nome: "Cynognathus crateronotus", id: "cynognathus" },
      { nome: "Thrinaxodon liorhinus", id: "thrinaxodon" },
      { nome: "Dimetrodon limbatus", id: "dimetrodon" }
    ]
  },
  {
    id: "theropoda",
    titulo: "Theropoda, Avialae & Aves Modernas (Neornithes)",
    periodoLabel: "Triássico – Atual",
    descricao: "Dinossauros saurísquios bípedes caracterizados por ossos pneumáticos ocos, garras curvas e plumagem filamentosa ou penas assimétricas. Através de manirraptores e formas transicionais como Archaeopteryx lithographica, originaram diretamente as aves modernas (Neornithes).",
    principaisEspecies: [
      { nome: "Tyrannosaurus rex", id: "tyrannosaurus" },
      { nome: "Utahraptor ostrommaysi", id: "utahraptor" },
      { nome: "Velociraptor mongoliensis", id: "velociraptor" },
      { nome: "Archaeopteryx lithographica", id: "archaeopteryx" },
      { nome: "Allosaurus fragilis", id: "allosaurus" },
      { nome: "Dilophosaurus wetherilli", id: "dilophosaurus" },
      { nome: "Herrerasaurus ischigualastensis", id: "herrerasaurus" },
      { nome: "Staurikosaurus pricei", id: "staurikosaurus" },
      { nome: "Eoraptor lunensis", id: "eoraptor" }
    ]
  },
  {
    id: "sauropodomorpha",
    titulo: "Sauropodomorpha",
    periodoLabel: "Triássico – Cretáceo",
    descricao: "Saurísquios herbívoros que evoluíram de formas bípedes/facultativas do Triássico para os maiores animais terrestres da história da Terra, dotados de pescoços longos, cabeças pequenas e membros colunares.",
    principaisEspecies: [
      { nome: "Argentinosaurus huinculensis", id: "argentinosaurus" },
      { nome: "Brachiosaurus altithorax", id: "brachiosaurus" },
      { nome: "Camarasaurus supremus", id: "camarasaurus" },
      { nome: "Diplodocus carnegii", id: "diplodocus" },
      { nome: "Apatosaurus louisae", id: "apatosaurus" },
      { nome: "Plateosaurus trossingensis", id: "plateosaurus" }
    ]
  },
  {
    id: "ornithischia",
    titulo: "Ornithischia",
    periodoLabel: "Jurássico – Cretáceo",
    descricao: "Dinossauros herbívoros definidos pelo osso pré-dentário na ponta da mandíbula, bico córneo, baterias dentárias complexas e elaboradas estruturas defensivas como placas dorsais, clavas caudais, cristas acústicas e chifres.",
    principaisEspecies: [
      { nome: "Triceratops horridus", id: "triceratops" },
      { nome: "Ankylosaurus magniventris", id: "ankylosaurus" },
      { nome: "Parasaurolophus walkeri", id: "parasaurolophus" },
      { nome: "Iguanodon bernissartensis", id: "iguanodon" },
      { nome: "Stegosaurus stenops", id: "stegosaurus" },
      { nome: "Lesothosaurus diagnosticus", id: "lesothosaurus" }
    ]
  },
  {
    id: "avemetatarsalia-pterosauria",
    titulo: "Avemetatarsalia Basais & Pterosauria",
    periodoLabel: "Triássico – Cretáceo",
    descricao: "Arcossauros de tornozelo mesotarsal e postura ágil que deram origem aos dinossauromorfos corredores e aos pterossauros, os primeiros vertebrados a conquistar o voo ativo sustentado por membranas alares até formas gigantescas no Cretáceo.",
    principaisEspecies: [
      { nome: "Quetzalcoatlus northropi", id: "quetzalcoatlus" },
      { nome: "Pteranodon longiceps", id: "pteranodon" },
      { nome: "Eudimorphodon ranzii", id: "eudimorphodon" },
      { nome: "Marasuchus lilloensis", id: "marasuchus" },
      { nome: "Lagerpeton chanarensis", id: "lagerpeton" }
    ]
  },
  {
    id: "pseudosuchia",
    titulo: "Pseudosuchia (Linhagem Crocodiliana)",
    periodoLabel: "Triássico – Atual",
    descricao: "Clado de arcossauros mais próximos dos crocodilianos modernos do que das aves. Dominaram os ecossistemas terrestres do Triássico Superior e originaram crocodiliformes gigantes no Cretáceo.",
    principaisEspecies: [
      { nome: "Sarcosuchus imperator", id: "sarcosuchus" },
      { nome: "Postosuchus kirkpatricki", id: "postosuchus" },
      { nome: "Saurosuchus galilei", id: "saurosuchus" },
      { nome: "Desmatosuchus spurensis", id: "desmatosuchus" }
    ]
  },
  {
    id: "angiospermae",
    titulo: "Angiospermae Basais (Plantas com Flores)",
    periodoLabel: "Cretáceo – Atual",
    descricao: "Linhagem vegetal que revolucionou os ecossistemas terrestres ao encerrar seus óvulos dentro de carpelos protetores e estabelecer relações de coevolução com insetos polinizadores e vertebrados herbívoros.",
    principaisEspecies: [
      { nome: "Amborella trichopoda", id: "amborella" },
      { nome: "Archaefructus liaoningensis", id: "archaefructus" },
      { nome: "Montsechia vidalii", id: "montsechia" }
    ]
  },
  {
    id: "tetrapodomorpha",
    titulo: "Tetrapodomorpha & Transição Peixe–Tetrápode",
    periodoLabel: "Paleozoico (Devoniano)",
    descricao: "Linhagem de sarcopterígios que desenvolveu nadadeiras lobadas com ossos homólogos aos membros dos vertebrados terrestres, pescoço móvel e dígitos que permitiram a conquista gradual dos ambientes terrestres.",
    principaisEspecies: [
      { nome: "Ichthyostega stensioei", id: "ichthyostega" },
      { nome: "Acanthostega gunnari", id: "acanthostega" },
      { nome: "Tiktaalik roseae", id: "tiktaalik" },
      { nome: "Eusthenopteron foordi", id: "eusthenopteron" }
    ]
  }
];

/* 56 ESPÉCIES COMPLETAS (ORDENADAS DO MAIS RECENTE AO MAIS ANTIGO) */
const ESPECIES = [
  {
    id: "mammuthus",
    nome: "Mammuthus primigenius",
    periodo: "cenozoic",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Herbívoro",
    anoDescobrimento: "1799",
    paleontologos: "Johann Friedrich Blumenbach",
    comprimento: "4,5 – 5,5 m (sem presas)",
    altura: "2,7 – 3,4 m (ombros)",
    massa: "4,0 – 6,0 t",
    linhagemId: "mammalia-crown",
    silhuetaTipo: "proboscidean",
    imagem: "img/mammuthus_primigenius.jpg",
    fonteNome: "Wikimedia Commons (Mammuthus primigenius)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Mammuthus+primigenius+restoration",
    descricao: "Proboscídeo adaptado às estepes glaciais do Pleistoceno na Eurásia e América do Norte. Contava com dupla camada de pelagem densa, orelhas pequenas para minimizar a perda de calor, reserva adiposa na nuca e longas presas curvas usadas para afastar a neve e acessar gramíneas."
  },
  {
    id: "smilodon",
    nome: "Smilodon fatalis",
    periodo: "cenozoic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro",
    anoDescobrimento: "1869",
    paleontologos: "Joseph Leidy",
    comprimento: "1,75 – 2,2 m",
    altura: "1,0 – 1,2 m (ombros)",
    massa: "160 – 280 kg",
    linhagemId: "mammalia-crown",
    silhuetaTipo: "sabertooth",
    imagem: "img/Smilodon.jpg",
    fonteNome: "Wikimedia Commons (Smilodon_fatalis_life-restoration_'08.jpg)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Smilodon_fatalis_life-restoration_%2708.jpg",
    descricao: "Felídeo macairodontíneo robusto das Américas durante o Pleistoceno. Com membros anteriores extremamente musculosos e cauda curta, imobilizava presas de grande porte como bisões e cavalos antes de desferir uma mordida precisa na garganta com seus caninos superiores de até 18 centímetros."
  },
  {
    id: "megatherium",
    nome: "Megatherium americanum",
    periodo: "cenozoic",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Herbívoro",
    anoDescobrimento: "1796",
    paleontologos: "Georges Cuvier",
    comprimento: "5,0 – 6,0 m",
    altura: "~2,1 m (quadrúpede) / até 4,0 m (bípede)",
    massa: "3,5 – 4,5 t",
    linhagemId: "mammalia-crown",
    silhuetaTipo: "ground_sloth",
    imagem: "img/megatherium.jpg",
    fonteNome: "ArtStation (Megatherium americanum)",
    fonteUrl: "https://www.artstation.com/artwork/GavAEB",
    descricao: "Preguiça-terrestre gigante da América do Sul pleistocênica, rivalizando em massa com um elefante moderno. Caminhava apoiada nas bordas externas dos pés devido às grandes garras curvas e erguia-se sobre as patas traseiras e a cauda robusta para alcançar galhos elevados."
  },
  {
    id: "glyptodon",
    nome: "Glyptodon clavipes",
    periodo: "cenozoic",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Herbívoro",
    anoDescobrimento: "1839",
    paleontologos: "Richard Owen",
    comprimento: "3,0 – 3,3 m",
    altura: "1,3 – 1,5 m (carapaça)",
    massa: "1,4 – 2,0 t",
    linhagemId: "mammalia-crown",
    silhuetaTipo: "glyptodont",
    imagem: "img/glyptodon.jpg",
    fonteNome: "Wikimedia Commons (Glyptodon)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Glyptodon+restoration",
    descricao: "Xenartro blindado parente dos tatus atuais que habitou as savanas e pampas sul-americanos. Seu tronco era protegido por uma carapaça rígida formada por mais de mil osteodermos poligonais interligados, complementada por um capacete ósseo craniano e anéis caudais protetores."
  },
  {
    id: "paraceratherium",
    nome: "Paraceratherium bugtiense",
    periodo: "cenozoic",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Herbívoro",
    anoDescobrimento: "1911",
    paleontologos: "Clive Forster Cooper",
    comprimento: "7,4 – 8,0 m",
    altura: "4,5 – 4,8 m (ombros) / ~7,0 m (cabeça)",
    massa: "15 – 20 t",
    linhagemId: "mammalia-crown",
    silhuetaTipo: "indricothere",
    imagem: "img/paraceratherium.jpg",
    fonteNome: "Wikimedia Commons (Paraceratherium)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Paraceratherium+restoration",
    descricao: "Rinoceronte-gigante sem chifres do Oligoceno da Ásia Central, figurando entre os maiores mamíferos terrestres de todos os tempos. Com pescoço longo, lábio superior preênsil e incisivos em forma de pequenas presas, alimentava-se de folhas e brotos no topo das árvores."
  },
  {
    id: "basilosaurus",
    nome: "Basilosaurus cetoides",
    periodo: "cenozoic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro",
    anoDescobrimento: "1834",
    paleontologos: "Richard Harlan",
    comprimento: "15,0 – 18,0 m",
    altura: "1,5 – 2,0 m (diâmetro corporal)",
    massa: "12 – 15 t",
    linhagemId: "mammalia-crown",
    silhuetaTipo: "cetacean",
    imagem: "img/basilosaurus.jpg",
    fonteNome: "Wikimedia Commons (Basilosaurus)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Basilosaurus+restoration",
    descricao: "Cetáceo arqueoceto totalmente marinho do Eoceno Superior. Apesar de seu corpo serpentiforme e nadadeiras anteriores completas, ainda conservava pequenos membros posteriores vestigiais externos e dentes heterodontes serrilhados para capturar peixes grandes e outros cetáceos menores."
  },
  {
    id: "amborella",
    nome: "Amborella trichopoda",
    periodo: "cenozoic",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Flora Basal (Fotossintetizante)",
    anoDescobrimento: "1869",
    paleontologos: "Henri Ernest Baillon",
    comprimento: "Arbusto ramificado",
    altura: "6,0 – 8,0 m",
    massa: "Arbusto perene (Nova Caledônia)",
    linhagemId: "angiospermae",
    silhuetaTipo: "angiosperm",
    imagem: "img/amborella.jpg",
    fonteNome: "Wikimedia Commons (Amborella trichopoda)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Amborella+trichopoda",
    descricao: "Única representante viva da ordem Amborellales, constituindo o grupo-irmão mais basal de todas as plantas com flores modernas. Endêmica das florestas úmidas da Nova Caledônia, conserva traços anatômicos primitivos como madeira sem vasos condutores verdadeiros (apenas traqueídes) e flores pequenas polinizadas por insetos e vento."
  },
  {
    id: "tyrannosaurus",
    nome: "Tyrannosaurus rex",
    periodo: "cretaceous",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro",
    anoDescobrimento: "1905",
    paleontologos: "Henry Fairfield Osborn",
    comprimento: "12,0 – 12,8 m",
    altura: "3,6 – 4,0 m",
    massa: "7,0 – 9,0 t",
    linhagemId: "theropoda",
    silhuetaTipo: "theropod_large",
    imagem: "img/Tyrannosaur.webp",
    fonteNome: "Wikimedia Commons (Tyrannosaurus rex)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Tyrannosaurus+rex+restoration",
    descricao: "Predador ápice do final do Cretáceo na América do Norte. Dotado de visão binocular aguçada, olfato altamente desenvolvido e a maior força de mordida já medida entre animais terrestres, seus dentes espessos em forma de banana eram capazes de esmagar ossos de ceratopsídeos e hadrossauros."
  },
  {
    id: "triceratops",
    nome: "Triceratops horridus",
    periodo: "cretaceous",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Herbívoro",
    anoDescobrimento: "1889",
    paleontologos: "Othniel Charles Marsh",
    comprimento: "8,0 – 9,0 m",
    altura: "2,9 – 3,0 m (ombros/quadril)",
    massa: "6,0 – 9,0 t",
    linhagemId: "ornithischia",
    silhuetaTipo: "ceratopsian",
    imagem: "img/triceratops.jpg",
    fonteNome: "DeviantArt — paleoalberca (Triceratops horridus)",
    fonteUrl: "https://www.deviantart.com/paleoalberca/art/Triceratops-horridus-973914042",
    descricao: "Ceratopsídeo maciço dotado de um dos maiores crânios entre os animais terrestres, com escudo ósseo sólido, chifre nasal curto e dois longos chifres supraorbitais. Usava o bico estreito e baterias de dentes cortantes para processar vegetação fibrosa e enfrentava predadores frontalmente."
  },
  {
    id: "ankylosaurus",
    nome: "Ankylosaurus magniventris",
    periodo: "cretaceous",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Herbívoro",
    anoDescobrimento: "1908",
    paleontologos: "Barnum Brown",
    comprimento: "6,5 – 8,0 m",
    altura: "~1,7 m (dorso)",
    massa: "4,5 – 6,0 t",
    linhagemId: "ornithischia",
    silhuetaTipo: "ankylosaur",
    imagem: "img/ankylosaurus.jpg",
    fonteNome: "Wikimedia Commons (Ankylosaurus)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Ankylosaurus+restoration",
    descricao: "Maior dos anquilossaurídeos blindados do Cretáceo Superior. Seu corpo largo e baixo era revestido por placas ósseas fundidas na pele (osteodermos), chifres cranianos posteriores e uma pesada clava óssea na extremidade da cauda capaz de fraturar os membros de grandes terópodes."
  },
  {
    id: "parasaurolophus",
    nome: "Parasaurolophus walkeri",
    periodo: "cretaceous",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Herbívoro",
    anoDescobrimento: "1922",
    paleontologos: "William Arthur Parks",
    comprimento: "9,5 – 10,0 m",
    altura: "3,0 – 3,5 m (quadril)",
    massa: "2,5 – 3,5 t",
    linhagemId: "ornithischia",
    silhuetaTipo: "hadrosaur",
    imagem: "img/parasaurolophus.jpg",
    fonteNome: "Wikimedia Commons (Parasaurolophus)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Parasaurolophus+restoration",
    descricao: "Hadrossaurídeo lambeossauríneo do Cretáceo Superior da América do Norte, notável pela longa crista tubular oca que se projetava para trás do crânio. Conectada às vias nasais, a crista funcionava como câmara de ressonância para vocalizações de baixa frequência e reconhecimento visual."
  },
  {
    id: "iguanodon",
    nome: "Iguanodon bernissartensis",
    periodo: "cretaceous",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Herbívoro",
    anoDescobrimento: "1825 (gênero) / 1881 (I. bernissartensis)",
    paleontologos: "Gideon Mantell (1825); George Albert Boulenger (1881)",
    comprimento: "9,0 – 11,0 m",
    altura: "2,7 – 3,0 m (quadril)",
    massa: "3,0 – 4,5 t",
    linhagemId: "ornithischia",
    silhuetaTipo: "hadrosaur",
    imagem: "img/iguanodon.jpg",
    fonteNome: "Wikimedia Commons (Iguanodon)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Iguanodon+restoration",
    descricao: "Ornitópode robusto do Cretáceo Inferior europeu e um dos primeiros dinossauros cientificamente descritos. Capaz de alternar entre postura quadrúpede e bípede, possuía um grande espigão cônico no polegar para defesa e um quinto dedo preênsil para puxar folhagens."
  },
  {
    id: "argentinosaurus",
    nome: "Argentinosaurus huinculensis",
    periodo: "cretaceous",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Herbívoro",
    anoDescobrimento: "1993",
    paleontologos: "José F. Bonaparte e Rodolfo A. Coria",
    comprimento: "30,0 – 35,0 m",
    altura: "7,0 – 8,0 m (ombros)",
    massa: "65 – 80 t",
    linhagemId: "sauropodomorpha",
    silhuetaTipo: "sauropod_macronarian",
    imagem: "img/argentinosaurus.jpg",
    fonteNome: "Wikimedia Commons (Argentinosaurus)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Argentinosaurus+restoration",
    descricao: "Titanossauro colossossauro do Cretáceo Superior da Patagônia (Argentina), considerado um dos maiores e mais pesados animais terrestres que já existiram. Suas vértebras dorsais ultrapassavam 1,5 metro de altura e apresentavam articulações extras (hiposfeno-hipantro) para sustentar sua massa colossal."
  },
  {
    id: "quetzalcoatlus",
    nome: "Quetzalcoatlus northropi",
    periodo: "cretaceous",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro",
    anoDescobrimento: "1975",
    paleontologos: "Douglas A. Lawson",
    comprimento: "10,0 – 11,0 m (envergadura)",
    altura: "4,5 – 5,0 m (postura quadrúpede)",
    massa: "200 – 250 kg",
    linhagemId: "avemetatarsalia-pterosauria",
    silhuetaTipo: "azhdarchid",
    imagem: "img/quetzalcoatlus.jpg",
    fonteNome: "Wikimedia Commons (Quetzalcoatlus)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Quetzalcoatlus+restoration",
    descricao: "Pterossauro azdarquídeo gigante do final do Cretáceo na América do Norte, um dos maiores animais voadores conhecidos. Em solo, caminhava de forma ágil sobre os quatro membros com altura comparável à de uma girafa, usando o bico longo e desdentado para capturar pequenos vertebrados terrestres e aquáticos."
  },
  {
    id: "pteranodon",
    nome: "Pteranodon longiceps",
    periodo: "cretaceous",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro / Piscívoro",
    anoDescobrimento: "1876",
    paleontologos: "Othniel Charles Marsh",
    comprimento: "5,6 – 7,0 m (envergadura)",
    altura: "~1,8 m (em solo)",
    massa: "20 – 35 kg",
    linhagemId: "avemetatarsalia-pterosauria",
    silhuetaTipo: "pterosaur",
    imagem: "img/pteranodon.jpg",
    fonteNome: "Wikimedia Commons (Pteranodon)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Pteranodon+restoration",
    descricao: "Grande pterossauro planador dos mares epicontinentais do Cretáceo Superior norte-americano. Caracterizava-se pelo bico longo e completamente sem dentes e pela proeminente crista craniana posterior, usada para exibição sexual e estabilização aerodinâmica durante longos voos oceânicos."
  },
  {
    id: "sarcosuchus",
    nome: "Sarcosuchus imperator",
    periodo: "cretaceous",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro",
    anoDescobrimento: "1966",
    paleontologos: "France de Broin e Philippe Taquet",
    comprimento: "9,0 – 11,5 m",
    altura: "~1,3 m (dorso)",
    massa: "3,5 – 4,3 t",
    linhagemId: "pseudosuchia",
    silhuetaTipo: "crocodylomorph",
    imagem: "img/sarcosuchus.jpg",
    fonteNome: "Wikimedia Commons (Sarcosuchus)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Sarcosuchus+restoration",
    descricao: "Crocodiliforme folirossaurídeo gigante dos rios do Cretáceo Inferior do norte da África (Formação Elrhaz). Seu crânio de até 1,6 metro terminava em uma bulha nasal dilatada (bulla) e abrigava mais de cem dentes cônicos robustos para emboscar grandes peixes e dinossauros nas margens."
  },
  {
    id: "velociraptor",
    nome: "Velociraptor mongoliensis",
    periodo: "cretaceous",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro",
    anoDescobrimento: "1924",
    paleontologos: "Henry Fairfield Osborn",
    comprimento: "1,8 – 2,0 m",
    altura: "~0,50 m",
    massa: "15 – 20 kg",
    linhagemId: "theropoda",
    silhuetaTipo: "theropod_small",
    imagem: "img/Velociraptor_Restoration.png",
    fonteNome: "Wikipédia / Wikimedia Commons (Velociraptor_Restoration.png)",
    fonteUrl: "https://pt.wikipedia.org/wiki/Ficheiro:Velociraptor_Restoration.png",
    descricao: "Dromeossaurídeo emplumado das regiões áridas da Mongólia no Cretáceo Superior. Possuía focinho estreito e alongado, cauda enrijecida por tendões ossificados para equilíbrio dinâmico e uma garra falciforme hipertrofiada no segundo dedo de cada pé, usada para perfurar e imobilizar presas como o Protoceratops."
  },
  {
    id: "utahraptor",
    nome: "Utahraptor ostrommaysi",
    periodo: "cretaceous",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro",
    anoDescobrimento: "1993",
    paleontologos: "James I. Kirkland, Robert Gaston e Donald Burge",
    comprimento: "5,5 – 7,0 m",
    altura: "1,6 – 2,0 m",
    massa: "300 – 500 kg",
    linhagemId: "theropoda",
    silhuetaTipo: "theropod_large",
    imagem: "img/Utahraptor.png",
    fonteNome: "Wikimedia Commons (Utahraptor_Restoration.png)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Utahraptor_Restoration.png",
    descricao: "O maior dromeossaurídeo conhecido, muito mais robusto e musculoso do que seus parentes menores. Com ossos das pernas espessos e garras podais de até 24 centímetros, privilegiava a força física e emboscadas de curta distância para subjugar herbívoros de grande porte no Cretáceo Inferior."
  },
  {
    id: "zalambdalestes",
    nome: "Zalambdalestes lechei",
    periodo: "cretaceous",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro / Insetívoro",
    anoDescobrimento: "1926",
    paleontologos: "William King Gregory e George Gaylord Simpson",
    comprimento: "~20 cm (sem cauda)",
    altura: "6 – 8 cm",
    massa: "50 – 100 g",
    linhagemId: "mammalia-crown",
    silhuetaTipo: "basal_mammal",
    imagem: "img/Zalambdalestes.jpg",
    fonteNome: "Wikimedia Commons (Zalambdalestes_BW.jpg)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Zalambdalestes_BW.jpg",
    descricao: "Euteriano basal do Cretáceo Superior do Deserto de Gobi (Mongólia). Possuía focinho alongado com incisivos inferiores projetados para frente, olhos grandes e patas traseiras longas adaptadas para deslocamentos rápidos aos saltos em ambientes semiáridos."
  },
  {
    id: "repenomamus",
    nome: "Repenomamus giganticus",
    periodo: "cretaceous",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro",
    anoDescobrimento: "2005",
    paleontologos: "Yaoming Hu, Jin Meng, Yuanqing Wang e Chuankui Li",
    comprimento: "1,0 – 1,1 m",
    altura: "25 – 30 cm",
    massa: "12 – 14 kg",
    linhagemId: "mammaliaformes",
    silhuetaTipo: "cynodont",
    imagem: "img/Repenomamus.png",
    fonteNome: "Wikimedia Commons (Psittacosaurus_and_Repenomamus_life_restoration_-_Han_et_al_2023.png)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Psittacosaurus_and_Repenomamus_life_restoration_-_Han_et_al_2023.png",
    descricao: "O maior mamífero conhecido da Era Mesozoica, com porte semelhante ao de um texugo ou diabo-da-tasmânia robusto. Fósseis extraordinários preservam restos de dinossauros juvenis (Psittacosaurus) em seu estômago e até um indivíduo travado em combate direto com um pequeno dinossauro."
  },
  {
    id: "sinodelphys",
    nome: "Sinodelphys szalayi",
    periodo: "cretaceous",
    dietaTipo: "onivoro",
    dietaEmoji: "🥩🌿",
    dietaLabel: "Onívoro (Insetos e frutos)",
    anoDescobrimento: "2003",
    paleontologos: "Zhe-Xi Luo, Qiang Ji, John R. Wible e Chong-Xi Yuan",
    comprimento: "~15 cm",
    altura: "~4 cm",
    massa: "25 – 30 g",
    linhagemId: "mammalia-crown",
    silhuetaTipo: "basal_mammal",
    imagem: "img/Sinodelphys.webp",
    fonteNome: "Wikimedia Commons (Sinodelphys_szalayi_life_restoration.jpg)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Sinodelphys_szalayi_life_restoration.jpg",
    descricao: "Metatério basal da Biota de Jehol (Cretáceo Inferior da China), representando a linhagem que levou aos marsupiais modernos. Seus dedos longos e tornozelos flexíveis indicam agilidade para escalar árvores e arbustos em busca de insetos, vermes e partes vegetais macias."
  },
  {
    id: "steropodon",
    nome: "Steropodon galmani",
    periodo: "cretaceous",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro / Invertebrados aquáticos",
    anoDescobrimento: "1985",
    paleontologos: "Michael Archer, Timothy F. Flannery, Alex Ritchie e Ralph E. Molnar",
    comprimento: "40 – 50 cm",
    altura: "10 – 15 cm",
    massa: "1 – 2 kg",
    linhagemId: "mammalia-crown",
    silhuetaTipo: "aquatic_mammal",
    imagem: "img/Steropodon.jpg",
    fonteNome: "Wikimedia Commons (Steropodon)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Steropodon",
    descricao: "Monotremado basal do Cretáceo Inferior da Austrália, conhecido a partir de uma mandíbula opalizada com molares bem desenvolvidos. Semelhante a um ornitorrinco robusto com dentes funcionais na fase adulta, forrageava em rios polares do sul de Gondwana em busca de crustáceos e moluscos."
  },
  {
    id: "archaefructus",
    nome: "Archaefructus liaoningensis",
    periodo: "cretaceous",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Flora Basal (Fotossintetizante)",
    anoDescobrimento: "1998",
    paleontologos: "Ge Sun, David L. Dilcher, Shaoling Zheng e Zhekun Zhou",
    comprimento: "Caule fino ramificado",
    altura: "0,50 – 0,60 m",
    massa: "Herbácea aquática",
    linhagemId: "angiospermae",
    silhuetaTipo: "angiosperm",
    imagem: "img/archaefructus.jpg",
    fonteNome: "Wikimedia Commons (Archaefructus)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Archaefructus",
    descricao: "Uma das angiospermas fósseis mais antigas e completas conhecidas, preservada nos sedimentos lacustres da Formação Yixian (Cretáceo Inferior da China). Crescia parcialmente submersa em lagos rasos, exibindo eixos reprodutivos alongados com estames e carpelos primitivos que marcavam a ascensão das plantas com flores."
  },
  {
    id: "montsechia",
    nome: "Montsechia vidalii",
    periodo: "cretaceous",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Flora Basal (Fotossintetizante)",
    anoDescobrimento: "1902 (gênero) / 2015 (revisão como angiosperma)",
    paleontologos: "René Zeiller (1902); Bernard Gomez et al. (2015)",
    comprimento: "Caule aquático delgado",
    altura: "0,20 – 0,40 m",
    massa: "Herbácea submersa",
    linhagemId: "angiospermae",
    silhuetaTipo: "angiosperm",
    imagem: "img/montsechia.jpg",
    fonteNome: "Wikimedia Commons (Montsechia vidalii)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Montsechia+vidalii",
    descricao: "Angiosperma aquática do Cretáceo Inferior da Espanha (cerca de 130 milhões de anos), contemporânea aos primeiros dinossauros cretáceos. Vivia totalmente submersa em lagos de água doce sem pétalas vistosas, produzindo frutos minúsculos com uma única semente."
  },
  {
    id: "allosaurus",
    nome: "Allosaurus fragilis",
    periodo: "jurassic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro",
    anoDescobrimento: "1877",
    paleontologos: "Othniel Charles Marsh",
    comprimento: "8,5 – 9,7 m",
    altura: "2,5 – 2,8 m",
    massa: "1,5 – 2,3 t",
    linhagemId: "theropoda",
    silhuetaTipo: "theropod_large",
    imagem: "img/Allosaurus_Life_Restoration.jpg",
    fonteNome: "Wikimedia Commons (Allosaurus_Life_Restoration.jpg)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Allosaurus_Life_Restoration.jpg",
    descricao: "Principal predador de topo da Formação Morrison no Jurássico Superior. Seu crânio leve e reforçado permitia abrir amplamente as mandíbulas e desferir golpes cortantes com os dentes serrilhados superiores, auxiliado por braços poderosos com três garras curvas para abater ornitópodes, estegossauros e jovens saurópodes."
  },
  {
    id: "stegosaurus",
    nome: "Stegosaurus stenops",
    periodo: "jurassic",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Herbívoro",
    anoDescobrimento: "1877 (gênero) / 1887 (S. stenops)",
    paleontologos: "Othniel Charles Marsh",
    comprimento: "6,5 – 7,5 m",
    altura: "2,5 – 3,0 m (topo das placas)",
    massa: "2,0 – 3,5 t",
    linhagemId: "ornithischia",
    silhuetaTipo: "stegosaur",
    imagem: "img/Stegosaurus.png",
    fonteNome: "Wikimedia Commons (Stegosaurus_stenops_Life_Reconstruction.png)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Stegosaurus_stenops_Life_Reconstruction.png",
    descricao: "Herbívoro quadrúpede de dorso arqueado, reconhecido pelas duas fileiras alternadas de placas dérmicas vascularizadas ao longo das costas e pelos quatro longos espigões na ponta da cauda (thagomizer), utilizados como arma ativa contra predadores como o Allosaurus."
  },
  {
    id: "brachiosaurus",
    nome: "Brachiosaurus altithorax",
    periodo: "jurassic",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Herbívoro",
    anoDescobrimento: "1903",
    paleontologos: "Elmer Samuel Riggs",
    comprimento: "20,0 – 22,0 m",
    altura: "~5,5 m (ombros) / 9 – 12 m (cabeça)",
    massa: "35 – 45 t",
    linhagemId: "sauropodomorpha",
    silhuetaTipo: "sauropod_macronarian",
    imagem: "img/Brachiosaurus_althi.jpg",
    fonteNome: "Wikimedia Commons (Brachiosaurus_althi.jpg)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Brachiosaurus_althi.jpg",
    descricao: "Saurópode macronário distinto pelos membros anteriores mais longos que os posteriores, inclinando seu dorso para cima como o de uma girafa. Essa arquitetura permitia alcançar copas de coníferas e araucárias a mais de dez metros de altura, evitando competição direta com herbívoros rasteiros."
  },
  {
    id: "camarasaurus",
    nome: "Camarasaurus supremus",
    periodo: "jurassic",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Herbívoro",
    anoDescobrimento: "1877",
    paleontologos: "Edward Drinker Cope",
    comprimento: "15,0 – 18,0 m",
    altura: "4,5 – 5,0 m (ombros)",
    massa: "18 – 25 t",
    linhagemId: "sauropodomorpha",
    silhuetaTipo: "sauropod_macronarian",
    imagem: "img/camarasaurus.jpg",
    fonteNome: "Wikimedia Commons (Camarasaurus)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Camarasaurus+restoration",
    descricao: "O saurópode mais comum da Formação Morrison. Possuía crânio curto e abobadado com grandes narinas, dentes fortes em forma de colher distribuídos por toda a mandíbula e vértebras ocas com câmaras de ar que aliviavam o peso do esqueleto."
  },
  {
    id: "diplodocus",
    nome: "Diplodocus carnegii",
    periodo: "jurassic",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Herbívoro",
    anoDescobrimento: "1878 (gênero) / 1901 (D. carnegii)",
    paleontologos: "Othniel Charles Marsh (1878); John Bell Hatcher (1901)",
    comprimento: "24,0 – 27,0 m",
    altura: "3,5 – 4,0 m (quadril)",
    massa: "12 – 16 t",
    linhagemId: "sauropodomorpha",
    silhuetaTipo: "sauropod_diplodocid",
    imagem: "img/Diplodocus.jpg",
    fonteNome: "Wikimedia Commons (Diplodocus)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Diplodocus+restoration",
    descricao: "Saurópode alongado e relativamente esguio do Jurássico Superior norte-americano. Sua postura horizontal permitia varrer grandes extensões de samambaias e arbustos baixos com dentes em forma de lápis concentrados na frente da boca, enquanto a cauda em chicote servia como contrapeso e defesa."
  },
  {
    id: "apatosaurus",
    nome: "Apatosaurus louisae",
    periodo: "jurassic",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Herbívoro",
    anoDescobrimento: "1877 (gênero) / 1915 (A. louisae)",
    paleontologos: "Othniel Charles Marsh (1877); William H. Holland (1915)",
    comprimento: "21,0 – 23,0 m",
    altura: "4,0 – 4,5 m (quadril)",
    massa: "18 – 23 t",
    linhagemId: "sauropodomorpha",
    silhuetaTipo: "sauropod_diplodocid",
    imagem: "img/apatosaurus.jpg",
    fonteNome: "Wikimedia Commons (Apatosaurus)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Apatosaurus+restoration",
    descricao: "Diplodocídeo de estrutura maciça e pescoço extraordinariamente espesso e musculoso. Deslocava-se em manadas pelas planícies aluviais do Jurássico Superior, arrancando folhagem fibrosa que era fermentada lentamente em seu volumoso sistema digestório."
  },
  {
    id: "archaeopteryx",
    nome: "Archaeopteryx lithographica",
    periodo: "jurassic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro / Insetívoro",
    anoDescobrimento: "1861",
    paleontologos: "Christian Erich Hermann von Meyer",
    comprimento: "~0,50 m (~0,50 m de envergadura)",
    altura: "~0,25 m",
    massa: "0,8 – 1,0 kg",
    linhagemId: "theropoda",
    silhuetaTipo: "bird_basal",
    imagem: "img/Archaeopteryx.jpg",
    fonteNome: "Wikimedia Commons (Archaeopteryx-Modell.jpg)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Archaeopteryx-Modell.jpg",
    descricao: "Ícone evolutivo das ilhas tropicais de Solnhofen (Alemanha), preservando a ponte anatômica direta entre dinossauros manirraptores e as aves modernas (Neornithes): mandíbulas com dentes cônicos, garras livres nas asas e longa cauda óssea, combinadas a penas assimétricas bem desenvolvidas que permitiam voo batido de curta distância."
  },
  {
    id: "juramaia",
    nome: "Juramaia sinensis",
    periodo: "jurassic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro / Insetívoro",
    anoDescobrimento: "2011",
    paleontologos: "Zhe-Xi Luo, Chong-Xi Yuan, Qing-Jin Meng e Qiang Ji",
    comprimento: "7 – 10 cm (sem cauda)",
    altura: "2,5 – 3 cm",
    massa: "15 – 17 g",
    linhagemId: "mammalia-crown",
    silhuetaTipo: "basal_mammal",
    imagem: "img/juramaia.avif",
    fonteNome: "Wikimedia Commons (Juramaia_sinensis_life_restoration.jpg)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Juramaia_sinensis_life_restoration.jpg",
    descricao: "Euteriano basal do Jurássico Superior da China (160 milhões de anos), considerado o representante mais antigo conhecido da linhagem que originou os mamíferos placentários. Seus membros anteriores alongados eram adaptados para escalar troncos e galhos, explorando nichos arborícolas longe dos predadores terrestres."
  },
  {
    id: "castorocauda",
    nome: "Castorocauda lutrasimilis",
    periodo: "jurassic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro / Piscívoro",
    anoDescobrimento: "2006",
    paleontologos: "Qiang Ji, Zhe-Xi Luo, Chong-Xi Yuan e Alan R. Tabrum",
    comprimento: "42 – 50 cm",
    altura: "8 – 10 cm",
    massa: "500 – 800 g",
    linhagemId: "mammaliaformes",
    silhuetaTipo: "aquatic_mammal",
    imagem: "img/castorocauda.webp",
    fonteNome: "Wikimedia Commons (Castorocauda_lutrasimilis_life_restoration.jpg)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Castorocauda_lutrasimilis_life_restoration.jpg",
    descricao: "Docodonte semiaquático do Jurássico Médio da China que derrubou a ideia de que os mamíferos mesozoicos eram apenas pequenos insetívoros terrestres. Possuía pelagem densa impermeável, patas com membranas interdigitais, cauda larga e achatada como a de um castor e dentes serrilhados para capturar peixes."
  },
  {
    id: "dilophosaurus",
    nome: "Dilophosaurus wetherilli",
    periodo: "jurassic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro",
    anoDescobrimento: "1954 (Megalosaurus) / 1970 (Dilophosaurus)",
    paleontologos: "Samuel Paul Welles",
    comprimento: "6,0 – 7,0 m",
    altura: "1,8 – 2,0 m",
    massa: "350 – 450 kg",
    linhagemId: "theropoda",
    silhuetaTipo: "theropod_crested",
    imagem: "img/Dilophosaurus_2020.jpg",
    fonteNome: "Wikimedia Commons (Dilophosaurus_2020.jpg)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Dilophosaurus_2020.jpg",
    descricao: "Maior predador terrestre conhecido do Jurássico Inferior da América do Norte. Exibia duas cristas ósseas paralelas e pneumatizadas no topo do crânio, utilizadas para exibição visual e reconhecimento entre indivíduos, além de mandíbulas robustas e membros anteriores fortes sem qualquer evidência fóssil de gola cervical ou veneno."
  },
  {
    id: "lesothosaurus",
    nome: "Lesothosaurus diagnosticus",
    periodo: "jurassic",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Herbívoro",
    anoDescobrimento: "1978",
    paleontologos: "Peter Malcolm Galton",
    comprimento: "1,0 – 1,2 m",
    altura: "0,35 – 0,45 m (quadril)",
    massa: "3,5 – 7 kg",
    linhagemId: "ornithischia",
    silhuetaTipo: "ornithischian_basal",
    imagem: "img/Lesothosaurus.jpg",
    fonteNome: "Wikimedia Commons (Lesothosaurus_NT.jpg)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Lesothosaurus_NT.jpg",
    descricao: "Pequeno ornitísquio bípede e corredor do Jurássico Inferior do sul da África. Representa o plano corporal ancestral dos dinossauros ornitísquios, com bico córneo anterior para cortar brotos baixos, dentes foliformes e pernas esguias para escapar rapidamente de predadores."
  },
  {
    id: "hadrocodium",
    nome: "Hadrocodium wui",
    periodo: "jurassic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro / Insetívoro",
    anoDescobrimento: "2001",
    paleontologos: "Zhe-Xi Luo, Alfred W. Crompton e Ai-Lin Sun",
    comprimento: "3,2 – 4,0 cm",
    altura: "~1,5 cm",
    massa: "~2 g",
    linhagemId: "mammaliaformes",
    silhuetaTipo: "basal_mammal",
    imagem: "img/hadrocodium.gif",
    fonteNome: "Wikimedia Commons (Hadrocodium)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Hadrocodium",
    descricao: "Um dos menores mamaliaformes já descobertos, proveniente do Jurássico Inferior da China. Foi um dos primeiros vertebrados a apresentar separação completa entre os ossículos do ouvido médio e a mandíbula, liberando espaço para o crescimento da caixa craniana e aguçando a audição noturna."
  },
  {
    id: "plateosaurus",
    nome: "Plateosaurus trossingensis",
    periodo: "triassic",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Herbívoro",
    anoDescobrimento: "1837 (gênero) / 1913 (P. trossingensis)",
    paleontologos: "Christian Erich Hermann von Meyer (1837); Eberhard Fraas (1913)",
    comprimento: "6,0 – 8,0 m",
    altura: "1,8 – 2,2 m (quadril)",
    massa: "600 kg – 1,5 t",
    linhagemId: "sauropodomorpha",
    silhuetaTipo: "sauropodomorph",
    imagem: "img/Plateosaurus - Vlad Konstantinov.jpg",
    fonteNome: "Mundo Pré-Histórico (Plateossauro — arte de Vlad Konstantinov)",
    fonteUrl: "https://mundopre-historico.blogspot.com/2011/04/plateossauro.html",
    descricao: "Sauropodomorfo basal muito abundante na Europa Central durante o Triássico Superior. Caminhava de forma obrigatoriamente bípede, utilizando seus braços com grandes garras no polegar para puxar ramos altos e seus dentes serrilhados em forma de folha para processar coníferas e cicadáceas."
  },
  {
    id: "postosuchus",
    nome: "Postosuchus kirkpatricki",
    periodo: "triassic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro",
    anoDescobrimento: "1985",
    paleontologos: "Sankar Chatterjee",
    comprimento: "4,0 – 5,0 m",
    altura: "1,2 – 1,5 m",
    massa: "250 – 300 kg",
    linhagemId: "pseudosuchia",
    silhuetaTipo: "rauisuchian",
    imagem: "img/Postosuchus.jpg",
    fonteNome: "Wikimedia Commons (Postosuchus_kirkpatricki.jpg)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Postosuchus_kirkpatricki.jpg",
    descricao: "Grande pseudossúquio rauisuquídeo que atuava como predador de topo no Triássico Superior da América do Norte. Possuía crânio alto e estreito com dentes serrilhados, fileiras de osteodermos protetores ao longo do dorso e postura ereta com membros anteriores curtos, sugerindo locomoção predominantemente bípede durante a caça."
  },
  {
    id: "saurosuchus",
    nome: "Saurosuchus galilei",
    periodo: "triassic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro",
    anoDescobrimento: "1959",
    paleontologos: "Osvaldo Alfredo Reig",
    comprimento: "6,0 – 7,0 m",
    altura: "1,5 – 1,8 m",
    massa: "800 kg – 1,2 t",
    linhagemId: "pseudosuchia",
    silhuetaTipo: "rauisuchian",
    imagem: "img/saurosuchus.jpg",
    fonteNome: "Wikimedia Commons (Saurosuchus)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Saurosuchus+restoration",
    descricao: "Enorme pseudossúquio loricato da Formação Ischigualasto (Triássico Superior da Argentina), superando em porte os primeiros dinossauros contemporâneos como o Herrerasaurus. Dotado de crânio maciço, dentes recurvados serrilhados e placas ósseas dorsais duplas, reinava como o maior predador terrestre de seu ecossistema."
  },
  {
    id: "desmatosuchus",
    nome: "Desmatosuchus spurensis",
    periodo: "triassic",
    dietaTipo: "herbivoro",
    dietaEmoji: "🌿",
    dietaLabel: "Herbívoro",
    anoDescobrimento: "1920",
    paleontologos: "Ermine Cowles Case",
    comprimento: "4,5 – 5,0 m",
    altura: "1,3 – 1,5 m",
    massa: "280 – 350 kg",
    linhagemId: "pseudosuchia",
    silhuetaTipo: "ankylosaur",
    imagem: "img/desmatosuchus.jpg",
    fonteNome: "Wikimedia Commons (Desmatosuchus)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Desmatosuchus+restoration",
    descricao: "Aetossauro altamente blindado da linhagem crocodiliana (Pseudosuchia) no Triássico Superior norte-americano. Apesar do parentesco com crocodilos carnívoros, possuía focinho em forma de pá para escavar raízes e vegetação rasteira, protegido por uma couraça de placas ósseas e enormes espigões laterais nos ombros."
  },
  {
    id: "eudimorphodon",
    nome: "Eudimorphodon ranzii",
    periodo: "triassic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro / Piscívoro",
    anoDescobrimento: "1973",
    paleontologos: "Rocco Zambelli",
    comprimento: "~0,65 m (1,0 m de envergadura)",
    altura: "~0,20 m (postura quadrúpede)",
    massa: "1 – 2 kg",
    linhagemId: "avemetatarsalia-pterosauria",
    silhuetaTipo: "pterosaur",
    imagem: "img/Eudimorphodon_NT_small.jpg",
    fonteNome: "Wikimedia Commons (Eudimorphodon)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Eudimorphodon",
    descricao: "Um dos pterossauros mais antigos e bem preservados do Triássico Superior europeu. Destacava-se pela dentição heterodonte com mais de cem dentes multicúspides adaptados para capturar peixes escorregadios e insetos em pleno voo sobre lagunas costeiras, mantendo uma longa cauda estabilizadora com leme terminal."
  },
  {
    id: "herrerasaurus",
    nome: "Herrerasaurus ischigualastensis",
    periodo: "triassic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro",
    anoDescobrimento: "1963",
    paleontologos: "Osvaldo Alfredo Reig",
    comprimento: "3,0 – 4,5 m",
    altura: "1,1 – 1,5 m",
    massa: "200 – 350 kg",
    linhagemId: "theropoda",
    silhuetaTipo: "theropod_large",
    imagem: "img/Herrerasaurus.jpg",
    fonteNome: "Wikimedia Commons (Herrerasaurus_ischigualastensis_Illustration.jpg)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Herrerasaurus_ischigualastensis_Illustration.jpg",
    descricao: "Um dos maiores dinossauros predadores do Triássico Superior sul-americano. Possuía crânio estreito com articulação intramandibular flexível para absorver o impacto da mordida, mãos com três dedos longos armados de garras curvas e constituição musculosa voltada à caça de rincossauros e sinapsídeos."
  },
  {
    id: "staurikosaurus",
    nome: "Staurikosaurus pricei",
    periodo: "triassic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro",
    anoDescobrimento: "1970",
    paleontologos: "Edwin Harris Colbert",
    comprimento: "2,0 – 2,25 m",
    altura: "~0,80 m",
    massa: "20 – 30 kg",
    linhagemId: "theropoda",
    silhuetaTipo: "theropod_small",
    imagem: "img/Staurikosaurus.jpg",
    fonteNome: "Wikimedia Commons (Staurikosaurus_pricei_Paleoart_by_Caetano_Soares.jpg)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Staurikosaurus_pricei_Paleoart_by_Caetano_Soares.jpg",
    descricao: "Um dos primeiros dinossauros descobertos no Brasil (Formação Santa Maria, Rio Grande do Sul). Era um predador bípede esguio e veloz, com mandíbula articulada capaz de deslizar para frente e para trás para segurar presas menores, cauda longa e apenas duas vértebras sacrais unindo a pelve à coluna."
  },
  {
    id: "eoraptor",
    nome: "Eoraptor lunensis",
    periodo: "triassic",
    dietaTipo: "onivoro",
    dietaEmoji: "🥩🌿",
    dietaLabel: "Onívoro",
    anoDescobrimento: "1993",
    paleontologos: "Paul C. Sereno, Catherine A. Forster, Raymond R. Rogers e Alfredo M. Monetta",
    comprimento: "1,0 – 1,3 m",
    altura: "~0,40 m",
    massa: "5 – 10 kg",
    linhagemId: "theropoda",
    silhuetaTipo: "theropod_small",
    imagem: "img/Eoraptor.jpg",
    fonteNome: "Wikimedia Commons (Eoraptor_NT_small.jpg)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Eoraptor_NT_small.jpg",
    descricao: "Dinossauro basal bípede e leve da Formação Ischigualasto (Argentina). Combinava dentes maxilares em forma de folha, adequados para rasgar vegetação, com dentes anteriores curvos e serrilhados, evidenciando uma dieta onívora oportunista que facilitou sua sobrevivência nos ambientes sazonais do Triássico."
  },
  {
    id: "brasilodon",
    nome: "Brasilodon quadrangularis",
    periodo: "triassic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro / Insetívoro",
    anoDescobrimento: "2003",
    paleontologos: "José F. Bonaparte, Agustín G. Martinelli, Cesar L. Schultz e Rosendo Rubert",
    comprimento: "12 – 15 cm",
    altura: "3 – 4 cm",
    massa: "15 – 25 g",
    linhagemId: "mammaliaformes",
    silhuetaTipo: "basal_mammal",
    imagem: "img/brasilodon.jpg",
    fonteNome: "Wikimedia Commons (Brasilodon)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Brasilodon",
    descricao: "Pequeno mamaliaforme basal descoberto no Rio Grande do Sul (Triássico Superior). Estudos histológicos de seus dentes revelaram substituição dentária difiodonte (dentes de leite seguidos por dentição permanente), característica típica dos mamíferos, tornando-o um dos parentes fósseis mais próximos dos mamíferos verdadeiros."
  },
  {
    id: "morganucodon",
    nome: "Morganucodon watsoni",
    periodo: "triassic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro / Insetívoro",
    anoDescobrimento: "1949",
    paleontologos: "Walter Georg Kühne",
    comprimento: "10 – 14 cm",
    altura: "~3 cm",
    massa: "20 – 30 g",
    linhagemId: "mammaliaformes",
    silhuetaTipo: "basal_mammal",
    imagem: "img/Morganucodon.jpg",
    fonteNome: "Wikimedia Commons (Morganucodon_watsoni_life_restoration.jpg)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Morganucodon_watsoni_life_restoration.jpg",
    descricao: "Mamaliaforme noturno semelhante a um musaranho que vivia entre o Triássico Superior e o Jurássico Inferior. Apresentava dupla articulação mandibular (preservando tanto a articulação ancestral quanto a mamaliana), glândulas mamárias e molares com oclusão precisa para triturar besouros."
  },
  {
    id: "probainognathus",
    nome: "Probainognathus jenseni",
    periodo: "triassic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro",
    anoDescobrimento: "1970",
    paleontologos: "Alfred Sherwood Romer",
    comprimento: "15 – 20 cm",
    altura: "~5 cm",
    massa: "80 – 150 g",
    linhagemId: "synapsida-basal",
    silhuetaTipo: "cynodont",
    imagem: "img/probainognathus.jpg",
    fonteNome: "Wikimedia Commons (Probainognathus)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Probainognathus",
    descricao: "Pequeno cinodonte derivado do Triássico Superior da Argentina, célebre por exibir um estágio intermediário crucial na evolução da mandíbula dos mamíferos: além da articulação reptiliana quadrado-articular, desenvolveu um contato secundário entre os ossos surangular e escamosal."
  },
  {
    id: "cynognathus",
    nome: "Cynognathus crateronotus",
    periodo: "triassic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro",
    anoDescobrimento: "1895",
    paleontologos: "Harry Govier Seeley",
    comprimento: "1,2 – 1,5 m",
    altura: "0,35 – 0,45 m",
    massa: "25 – 40 kg",
    linhagemId: "synapsida-basal",
    silhuetaTipo: "cynodont",
    imagem: "img/cynognathus.jpg",
    fonteNome: "Wikimedia Commons (Cynognathus)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Cynognathus+restoration",
    descricao: "Cinodonte predador robusto do Triássico Inferior e Médio, encontrado tanto na África do Sul quanto na América do Sul (evidência clássica da união de Gondwana). Possuía cabeça grande com mandíbulas poderosas, dentes diferenciados em incisivos, caninos e pós-caninos cortantes e membros posicionados sob o corpo."
  },
  {
    id: "marasuchus",
    nome: "Marasuchus lilloensis",
    periodo: "triassic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro / Insetívoro",
    anoDescobrimento: "1971 (Lagosuchus) / 1994 (Marasuchus)",
    paleontologos: "Alfred S. Romer (1971); Paul C. Sereno e Andrea B. Arcucci (1994)",
    comprimento: "0,40 – 0,50 m",
    altura: "0,15 – 0,20 m",
    massa: "100 – 200 g",
    linhagemId: "avemetatarsalia-pterosauria",
    silhuetaTipo: "basal_archosaur",
    imagem: "img/Marasuchus.jpg",
    fonteNome: "Wikimedia Commons (Marasuchus)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Marasuchus",
    descricao: "Pequeno dinossauromorfo ágil do Triássico Médio da Argentina, muito próximo da ancestralidade direta dos dinossauros verdadeiros. Suas pernas posteriores alongadas e cauda longa contrabalançada permitiam corridas rápidas em terreno aberto para capturar insetos e pequenos vertebrados."
  },
  {
    id: "lagerpeton",
    nome: "Lagerpeton chanarensis",
    periodo: "triassic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro / Insetívoro",
    anoDescobrimento: "1971",
    paleontologos: "Alfred Sherwood Romer",
    comprimento: "0,60 – 0,70 m",
    altura: "0,20 – 0,25 m",
    massa: "200 – 350 g",
    linhagemId: "avemetatarsalia-pterosauria",
    silhuetaTipo: "basal_archosaur",
    imagem: "img/lagerpeton.jpg",
    fonteNome: "Wikimedia Commons (Lagerpeton)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Lagerpeton",
    descricao: "Pterosauromorfo basal do Triássico Superior da Argentina (Formação Chañares). Possuía membros posteriores muito alongados e adaptados para saltos rápidos ou locomoção arborícola ágil, ocupando uma posição chave próxima à divergência entre pterossauros e dinossauromorfos."
  },
  {
    id: "thrinaxodon",
    nome: "Thrinaxodon liorhinus",
    periodo: "triassic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro / Insetívoro",
    anoDescobrimento: "1894",
    paleontologos: "Harry Govier Seeley",
    comprimento: "0,30 – 0,50 m",
    altura: "0,10 – 0,15 m",
    massa: "1 – 2 kg",
    linhagemId: "synapsida-basal",
    silhuetaTipo: "cynodont",
    imagem: "img/thrinaxodon.jpg",
    fonteNome: "Wikimedia Commons (Thrinaxodon_liorhinus_BW.jpg)",
    fonteUrl: "https://commons.wikimedia.org/wiki/File:Thrinaxodon_liorhinus_BW.jpg",
    descricao: "Cinodonte basal do Triássico Inferior que documenta importantes transições rumo aos mamíferos: ausência de costelas lombares sugerindo a presença de diafragma muscular, fossetas no focinho associadas a bigodes sensoriais (vibrissas), pelagem e hábito escavador em tocas."
  },
  {
    id: "dimetrodon",
    nome: "Dimetrodon limbatus",
    periodo: "paleozoic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro",
    anoDescobrimento: "1878",
    paleontologos: "Edward Drinker Cope",
    comprimento: "2,6 – 3,5 m",
    altura: "1,2 – 1,5 m (topo da vela dorsal)",
    massa: "100 – 250 kg",
    linhagemId: "synapsida-basal",
    silhuetaTipo: "pelycosaur",
    imagem: "img/dimetrodon.jpg",
    fonteNome: "Wikimedia Commons (Dimetrodon)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Dimetrodon+restoration",
    descricao: "Sinapsídeo esfenacodontídeo ápice do Permiano Inferior (Era Paleozoica), frequentemente confundido com um dinossauro, mas na verdade mais próximo dos mamíferos. Sua grande vela dorsal sustentada por espinhos neurais alongados atuava na exibição intraespecífica e na termorregulação, enquanto sua dentição já apresentava caninos diferenciados."
  },
  {
    id: "ichthyostega",
    nome: "Ichthyostega stensioei",
    periodo: "paleozoic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro / Piscívoro",
    anoDescobrimento: "1932",
    paleontologos: "Gunnar Säve-Söderbergh",
    comprimento: "1,2 – 1,5 m",
    altura: "0,25 – 0,30 m",
    massa: "15 – 25 kg",
    linhagemId: "tetrapodomorpha",
    silhuetaTipo: "tetrapodomorph",
    imagem: "img/ichthyostega.jpg",
    fonteNome: "Wikimedia Commons (Ichthyostega)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Ichthyostega+restoration",
    descricao: "Um dos primeiros tetrápodes com membros portadores de dígitos do Devoniano Superior da Groenlândia. Possuía caixa torácica reforçada por costelas largas sobrepostas para suportar os órgãos fora da água e patas posteriores com sete dedos, deslocando-se em margens pantanosas por movimentos semelhantes aos das focas."
  },
  {
    id: "acanthostega",
    nome: "Acanthostega gunnari",
    periodo: "paleozoic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro / Piscívoro",
    anoDescobrimento: "1952",
    paleontologos: "Erik Jarvik",
    comprimento: "~0,60 m",
    altura: "~0,15 m",
    massa: "2 – 4 kg",
    linhagemId: "tetrapodomorpha",
    silhuetaTipo: "tetrapodomorph",
    imagem: "img/acanthostega.jpg",
    fonteNome: "Wikimedia Commons (Acanthostega)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Acanthostega+restoration",
    descricao: "Tetrápode basal do Devoniano Superior que revelou que os membros com oito dígitos evoluíram primeiro para locomoção em águas rasas repletas de vegetação antes da conquista plena da terra firme. Conservava guelras internas funcionais e uma longa nadadeira caudal sustentada por raios ósseos."
  },
  {
    id: "tiktaalik",
    nome: "Tiktaalik roseae",
    periodo: "paleozoic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro",
    anoDescobrimento: "2006 (fósseis coletados em 2004)",
    paleontologos: "Edward B. Daeschler, Neil H. Shubin e Farish A. Jenkins Jr.",
    comprimento: "1,25 – 2,75 m",
    altura: "0,25 – 0,35 m (corpo achatado)",
    massa: "15 – 30 kg",
    linhagemId: "tetrapodomorpha",
    silhuetaTipo: "tetrapodomorph",
    imagem: "img/Tiktaalik_roseae.jpg",
    fonteNome: "Wikimedia Commons (Tiktaalik roseae)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Tiktaalik+roseae",
    descricao: "Peixe sarcopterígio transicional do Devoniano Superior que reúne escamas e nadadeiras raiadas a um crânio achatado semelhante ao de crocodilos, pescoço móvel e pulsos articulados dentro das nadadeiras peitorais. Habitava canais fluviais rasos e pântanos subtropicais, apoiando-se no substrato para emboscar peixes menores e artrópodes aquáticos."
  },
  {
    id: "eusthenopteron",
    nome: "Eusthenopteron foordi",
    periodo: "paleozoic",
    dietaTipo: "carnivoro",
    dietaEmoji: "🥩",
    dietaLabel: "Carnívoro / Piscívoro",
    anoDescobrimento: "1881",
    paleontologos: "Joseph Frederick Whiteaves",
    comprimento: "0,90 – 1,80 m",
    altura: "0,25 – 0,35 m",
    massa: "10 – 20 kg",
    linhagemId: "tetrapodomorpha",
    silhuetaTipo: "lobe_finned_fish",
    imagem: "img/eusthenopteron.jpg",
    fonteNome: "Wikimedia Commons (Eusthenopteron)",
    fonteUrl: "https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&q=Eusthenopteron+restoration",
    descricao: "Peixe tetrapodomorfo tristichopterídeo do Devoniano Superior (Miguasha, Canadá), célebre pela anatomia interna de suas nadadeiras lobadas: nelas já aparecem ossos diretamente homólogos ao úmero, rádio, ulna, fêmur, tíbia e fíbula de todos os vertebrados terrestres posteriores."
  }
];

/* ESTRATOS GEOLÓGICOS DA ÁRVORE: CONJUNTOS DO MESMO PERÍODO AGRUPADOS LADO A LADO, DO MAIS RECENTE (TOPO) AO MAIS ANTIGO (BASE) */
const ESTRATOS_ARVORE = [
  {
    id: "estrato-cenozoic",
    periodo: "cenozoic",
    titulo: "ESTRATO 01 // ERA CENOZOICA (66 Ma – ATUAL)",
    subtitulo: "Topo Evolutivo — Todos os clados cenozoicos e modernos agrupados lado a lado",
    conectorAbaixo: "Convergência evolutiva para os táxons do Período Cretáceo",
    conjuntos: [
      {
        titulo: "Mammalia Coroa Derivados (Placentalia)",
        linhagemBadge: "Linhagem Mamaliana",
        especies: ["mammuthus", "smilodon", "megatherium", "glyptodon", "paraceratherium", "basilosaurus"],
        linkTopo: "Irradiação pós-K-Pg dos grandes mamíferos",
        linkBase: "▼ Ancestrais: Mammalia Cretáceos (Estrato 02)"
      },
      {
        titulo: "Avialae Derivadas — Aves Modernas (Neornithes)",
        linhagemBadge: "Linhagem Theropoda / Avialae",
        especies: [],
        avianBridge: {
          titulo: "AVES MODERNAS (NEORNITHES — CENOZOICO / ATUAL)",
          descricao: "Descendentes diretas dos dinossauros terópodes manirraptores, conectadas evolutivamente ao Archaeopteryx lithographica (Jurássico).",
          targetSpeciesId: "archaeopteryx",
          targetLinhagemId: "theropoda"
        },
        linkTopo: "Irradiação global das aves modernas",
        linkBase: "▼ Link direto com Archaeopteryx lithographica (Jurássico)"
      },
      {
        titulo: "Angiospermae Coroa (Linhagem Basal Viva)",
        linhagemBadge: "Linhagem Angiospermae",
        especies: ["amborella"],
        linkTopo: "Grupo-irmão basal das plantas com flores atuais",
        linkBase: "▼ Ancestrais: Angiospermae Cretáceas (Estrato 02)"
      }
    ]
  },
  {
    id: "estrato-cretaceous",
    periodo: "cretaceous",
    titulo: "ESTRATO 02 // PERÍODO CRETÁCEO (145 – 66 Ma)",
    subtitulo: "Todos os conjuntos cretáceos agrupados lado a lado",
    conectorAbaixo: "Convergência evolutiva para os táxons do Período Jurássico",
    conjuntos: [
      {
        titulo: "Mammalia & Mammaliaformes Cretáceos",
        linhagemBadge: "Linhagem Mamaliana",
        especies: ["zalambdalestes", "repenomamus", "sinodelphys", "steropodon"],
        linkTopo: "▲ Origem dos mamíferos cenozoicos (Estrato 01)",
        linkBase: "▼ Ancestrais: Mammalia Jurássicos (Estrato 03)"
      },
      {
        titulo: "Theropoda Cretáceos (Tyrannosauridae & Dromaeosauridae)",
        linhagemBadge: "Linhagem Theropoda",
        especies: ["tyrannosaurus", "utahraptor", "velociraptor"],
        linkTopo: "Terópodes derivados emplumados e predadores ápice",
        linkBase: "▼ Ancestrais: Theropoda Jurássicos (Estrato 03)"
      },
      {
        titulo: "Sauropodomorpha / Titanosauria Cretáceos",
        linhagemBadge: "Linhagem Sauropodomorpha",
        especies: ["argentinosaurus"],
        linkTopo: "Gigantes titanossauros do Cretáceo Superior",
        linkBase: "▼ Ancestrais: Macronaria Jurássicos (Estrato 03)"
      },
      {
        titulo: "Ornithischia Cretáceos (Ceratopsia, Ankylosauria & Ornithopoda)",
        linhagemBadge: "Linhagem Ornithischia",
        especies: ["triceratops", "ankylosaurus", "parasaurolophus", "iguanodon"],
        linkTopo: "Diversificação de herbívoros com chifres, blindagem e cristas",
        linkBase: "▼ Ancestrais: Ornithischia Jurássicos (Estrato 03)"
      },
      {
        titulo: "Pterosauria & Crocodyliformes Cretáceos",
        linhagemBadge: "Pterosauria & Pseudosuchia",
        especies: ["quetzalcoatlus", "pteranodon", "sarcosuchus"],
        linkTopo: "Grandes voadores azdarquídeos e crocodiliformes gigantes",
        linkBase: "▼ Ancestrais: Pterossauros & Pseudossúquios Triássicos"
      },
      {
        titulo: "Angiospermae Basais (Primeiras Plantas com Flores)",
        linhagemBadge: "Linhagem Angiospermae",
        especies: ["archaefructus", "montsechia"],
        linkTopo: "▲ Origem das Angiospermas Coroa (Estrato 01)",
        linkBase: "▼ Irradiação floral do Cretáceo Inferior"
      }
    ]
  },
  {
    id: "estrato-jurassic",
    periodo: "jurassic",
    titulo: "ESTRATO 03 // PERÍODO JURÁSSICO (201 – 145 Ma)",
    subtitulo: "Todos os conjuntos jurássicos agrupados lado a lado",
    conectorAbaixo: "Convergência evolutiva para os táxons do Período Triássico",
    conjuntos: [
      {
        titulo: "Mammalia & Mammaliaformes Jurássicos",
        linhagemBadge: "Linhagem Mamaliana",
        especies: ["juramaia", "castorocauda", "hadrocodium"],
        linkTopo: "▲ Ancestral direto dos placentários e mamíferos cretáceos",
        linkBase: "▼ Ancestrais: Mammaliaformes Triássicos (Estrato 04)"
      },
      {
        titulo: "Theropoda & Avialae Jurássicos (Ponte para Aves Modernas)",
        linhagemBadge: "Linhagem Theropoda / Avialae",
        especies: ["allosaurus", "dilophosaurus", "archaeopteryx"],
        avianBridge: {
          titulo: "ARCHAEOPTERYX ↔ AVES MODERNAS (NEORNITHES)",
          descricao: "Clique para ver a linhagem evolutiva completa que conecta Archaeopteryx lithographica às aves atuais.",
          targetSpeciesId: "archaeopteryx",
          targetLinhagemId: "theropoda"
        },
        linkTopo: "▲ Link direto com Aves Modernas (Estrato 01)",
        linkBase: "▼ Ancestrais: Theropoda Basais Triássicos (Estrato 04)"
      },
      {
        titulo: "Sauropodomorpha Jurássicos (Macronaria & Diplodocidae)",
        linhagemBadge: "Linhagem Sauropodomorpha",
        especies: ["brachiosaurus", "camarasaurus", "diplodocus", "apatosaurus"],
        linkTopo: "▲ Origem dos Titanossauros Cretáceos (Estrato 02)",
        linkBase: "▼ Ancestrais: Sauropodomorpha Basais (Estrato 04)"
      },
      {
        titulo: "Ornithischia Jurássicos (Thyreophora & Basais)",
        linhagemBadge: "Linhagem Ornithischia",
        especies: ["stegosaurus", "lesothosaurus"],
        linkTopo: "▲ Origem dos Ornitísquios Cretáceos (Estrato 02)",
        linkBase: "▼ Irradiação inicial dos ornitísquios"
      }
    ]
  },
  {
    id: "estrato-triassic",
    periodo: "triassic",
    titulo: "ESTRATO 04 // PERÍODO TRIÁSSICO (252 – 201 Ma)",
    subtitulo: "Todos os conjuntos triássicos agrupados lado a lado",
    conectorAbaixo: "Convergência evolutiva para a raiz da Era Paleozoica",
    conjuntos: [
      {
        titulo: "Mammaliaformes & Cynodontia Triássicos",
        linhagemBadge: "Linhagem Synapsida / Mammaliaformes",
        especies: ["brasilodon", "morganucodon", "probainognathus", "cynognathus", "thrinaxodon"],
        linkTopo: "▲ Origem dos Mamíferos Jurássicos (Estrato 03)",
        linkBase: "▼ Ancestrais: Synapsida Permianos (Estrato 05)"
      },
      {
        titulo: "Theropoda Basais (Origem dos Dinossauros Predadores)",
        linhagemBadge: "Linhagem Theropoda",
        especies: ["herrerasaurus", "staurikosaurus", "eoraptor"],
        linkTopo: "▲ Origem dos Terópodes Jurássicos (Estrato 03)",
        linkBase: "▼ Ancestrais: Avemetatarsalia Basais"
      },
      {
        titulo: "Sauropodomorpha Basais (Prossaurópodes)",
        linhagemBadge: "Linhagem Sauropodomorpha",
        especies: ["plateosaurus"],
        linkTopo: "▲ Origem dos Grandes Saurópodes Jurássicos (Estrato 03)",
        linkBase: "▼ Divergência basal de Saurischia"
      },
      {
        titulo: "Pterosauria, Avemetatarsalia & Pseudosuchia Triássicos",
        linhagemBadge: "Archosauria Basais",
        especies: ["eudimorphodon", "marasuchus", "lagerpeton", "postosuchus", "saurosuchus", "desmatosuchus"],
        linkTopo: "▲ Origem de Pterossauros, Dinossauros e Crocodiliformes",
        linkBase: "▼ Radiação terrestre dos arcossauros triássicos"
      }
    ]
  },
  {
    id: "estrato-paleozoic",
    periodo: "paleozoic",
    titulo: "ESTRATO 05 // ERA PALEOZOICA (538 – 252 Ma — MAIS ANTIGO)",
    subtitulo: "Base Evolutiva — Sinapsídeos permianos e transição peixe–tetrápode devoniana",
    conectorAbaixo: null,
    conjuntos: [
      {
        titulo: "Synapsida Basais Permianos (Pelycosauria / Sphenacodontidae)",
        linhagemBadge: "Raiz da Linhagem Mamaliana",
        especies: ["dimetrodon"],
        linkTopo: "▲ Origem dos Cinodontes e Mamíferos Triássicos (Estrato 04)",
        linkBase: "Amniota Sinapsídeo Basal (Permiano Inferior)"
      },
      {
        titulo: "Tetrapodomorpha & Transição Peixe–Tetrápode (Raiz Vertebrata)",
        linhagemBadge: "Raiz Evolutiva dos Tetrápodes",
        especies: ["ichthyostega", "acanthostega", "tiktaalik", "eusthenopteron"],
        linkTopo: "▲ Origem de todos os Vertebrados Terrestres (Amniota)",
        linkBase: "Base Filogenética (Devoniano Superior)"
      }
    ]
  }
];

function inicializarApp() {
  let especieSelecionadaId = ESPECIES[0].id;
  let especieModalPendente = null;
  let filtroPeriodoArvore = "all";
  let termoBuscaArvore = "";
  let conjuntosRecolhidos = false;
  let filtroPeriodoEspecies = "all";
  let filtroDietaEspecies = "all";
  let termoBuscaEspecies = "";

  const especiesMap = Object.fromEntries(ESPECIES.map((sp) => [sp.id, sp]));
  const linhagensMap = Object.fromEntries(LINHAGENS.map((lin) => [lin.id, lin]));

  function anexarFallbackImagem(imgEl, caminhoOriginal, fallbackBoxEl) {
    if (!imgEl) return;
    const base = caminhoOriginal.replace(/\.[^.]+$/, "");
    const tentativas = [".jpg", ".png", ".webp", ".avif", ".gif"].map((ext) => base + ext);
    let idx = 0;

    imgEl.addEventListener("error", () => {
      while (idx < tentativas.length && encodeURI(tentativas[idx]) === imgEl.getAttribute("src")) {
        idx++;
      }
      if (idx < tentativas.length) {
        imgEl.src = encodeURI(tentativas[idx]);
        idx++;
      } else {
        imgEl.style.display = "none";
        if (fallbackBoxEl) fallbackBoxEl.style.display = "flex";
      }
    });
  }

  /* NAVEGAÇÃO ENTRE ABAS */
  function ativarAba(tabId) {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      const ativo = btn.dataset.tab === tabId;
      btn.classList.toggle("active", ativo);
      btn.setAttribute("aria-selected", ativo ? "true" : "false");
    });

    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabId}`);
    });
  }

  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => ativarAba(btn.dataset.tab));
  });

  /* RENDERIZAÇÃO DA ÁRVORE EVOLUTIVA POR ESTRATOS (TOPO = RECENTE -> BASE = ANTIGO) */
  function criarCardEspecieArvore(spId) {
    const sp = especiesMap[spId];
    if (!sp) return "";

    const busca = termoBuscaArvore.trim().toLowerCase();
    const matchPeriodo = filtroPeriodoArvore === "all" || sp.periodo === filtroPeriodoArvore;
    const matchBusca = !busca || sp.nome.toLowerCase().includes(busca);
    const dimmed = !(matchPeriodo && matchBusca) ? "dimmed" : "";
    const svg = gerarSilhuetaSVG(sp.silhuetaTipo, sp.periodo);

    return `
      <button class="tree-species-card period-${sp.periodo} ${dimmed}" data-species-id="${sp.id}" type="button">
        <div class="tree-silhouette-box">${svg}</div>
        <div>
          <span class="tree-species-name">${sp.nome}</span>
          <span class="tree-period-tag">${PERIODOS[sp.periodo].nome}</span>
        </div>
      </button>
    `;
  }

  function renderizarArvore() {
    const root = document.getElementById("tree-root");
    if (!root) return;

    root.innerHTML = ESTRATOS_ARVORE.map((estrato) => {
      const totalEstrato = estrato.conjuntos.reduce((acc, c) => acc + c.especies.length, 0);
      const estratoDimmed =
        filtroPeriodoArvore !== "all" && filtroPeriodoArvore !== estrato.periodo ? "stratum-dimmed" : "";

      const conjuntosHtml = estrato.conjuntos
        .map((conj) => {
          const speciesCardsHtml = conj.especies.length
            ? `<div class="clade-species-row">${conj.especies.map(criarCardEspecieArvore).join("")}</div>`
            : "";

          const avianBridgeHtml = conj.avianBridge
            ? `
              <div class="avian-bridge-card" data-avian-species="${conj.avianBridge.targetSpeciesId}" data-avian-lineage="${conj.avianBridge.targetLinhagemId}" role="button" tabindex="0">
                <div>
                  <span class="avian-bridge-title">&#129413; ${conj.avianBridge.titulo}</span>
                  <span class="avian-bridge-desc">${conj.avianBridge.descricao}</span>
                </div>
                <span class="avian-bridge-action">EXPLORAR TRANSIÇÃO &rarr;</span>
              </div>
            `
            : "";

          return `
            <div class="clade-cluster-card period-${estrato.periodo}">
              <div class="clade-cluster-header">
                <span class="clade-cluster-title">${conj.titulo}</span>
                <span class="clade-lineage-badge">${conj.linhagemBadge}</span>
              </div>
              <div class="clade-body ${conjuntosRecolhidos ? "collapsed" : ""}">
                ${speciesCardsHtml}
                ${avianBridgeHtml}
                <div class="clade-evolution-links">
                  <span>${conj.linkTopo}</span>
                  <span>${conj.linkBase}</span>
                </div>
              </div>
            </div>
          `;
        })
        .join("");

      const conectorHtml = estrato.conectorAbaixo
        ? `
          <div class="stratum-connector">
            <div class="stratum-connector-line"></div>
            <span class="stratum-connector-pill">&#9660; ${estrato.conectorAbaixo}</span>
            <div class="stratum-connector-line"></div>
          </div>
        `
        : "";

      return `
        <section class="period-stratum period-${estrato.periodo} ${estratoDimmed}">
          <div class="stratum-header">
            <div class="stratum-header-left">
              <span class="stratum-title">${estrato.titulo}</span>
              <span class="stratum-era-tag">${totalEstrato} táxons catalogados</span>
            </div>
            <span class="stratum-sub">${estrato.subtitulo}</span>
          </div>
          <div class="stratum-clusters-grid">
            ${conjuntosHtml}
          </div>
        </section>
        ${conectorHtml}
      `;
    }).join("");

    root.querySelectorAll(".tree-species-card").forEach((card) => {
      card.addEventListener("click", () => abrirModalEscolha(card.dataset.speciesId));
    });

    root.querySelectorAll(".avian-bridge-card").forEach((bridge) => {
      bridge.addEventListener("click", () => {
        abrirModalEscolha(bridge.dataset.avianSpecies);
      });
    });
  }

  document.querySelectorAll("#tree-period-filters .era-widget-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#tree-period-filters .era-widget-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      filtroPeriodoArvore = btn.dataset.period || "all";
      renderizarArvore();
    });
  });

  const treeSearchInput = document.getElementById("tree-search");
  if (treeSearchInput) {
    treeSearchInput.addEventListener("input", (e) => {
      termoBuscaArvore = e.target.value;
      if (termoBuscaArvore.trim()) conjuntosRecolhidos = false;
      renderizarArvore();
    });
  }

  const toggleAllBtn = document.getElementById("toggle-all-clades");
  if (toggleAllBtn) {
    toggleAllBtn.addEventListener("click", () => {
      conjuntosRecolhidos = !conjuntosRecolhidos;
      renderizarArvore();
    });
  }

  /* MODAL DE ESCOLHA AO CLICAR EM UMA ESPÉCIE NA ÁRVORE */
  const choiceModal = document.getElementById("choice-modal");
  const closeChoiceBtn = document.getElementById("close-choice-modal");
  const btnGoLinhagem = document.getElementById("btn-go-linhagem");
  const btnGoEspecie = document.getElementById("btn-go-especie");

  function abrirModalEscolha(speciesId) {
    const sp = especiesMap[speciesId];
    if (!sp || !choiceModal) return;
    especieModalPendente = sp;

    const linhagem = linhagensMap[sp.linhagemId];
    const titleEl = document.getElementById("choice-title");
    const subtitleEl = document.getElementById("choice-subtitle");
    const linLabelEl = document.getElementById("btn-linhagem-label");

    if (titleEl) {
      titleEl.textContent = `${sp.nome} ${sp.dietaEmoji}`;
      titleEl.style.color = PERIODOS[sp.periodo].cor;
    }
    if (subtitleEl) {
      subtitleEl.textContent = `${PERIODOS[sp.periodo].nome} (${PERIODOS[sp.periodo].faixa}) • ${sp.dietaLabel}`;
    }
    if (linLabelEl) {
      linLabelEl.textContent = linhagem ? `Ir para: ${linhagem.titulo}` : "Abrir clado na aba Linhagens";
    }

    choiceModal.classList.remove("hidden");
  }

  function fecharModalEscolha() {
    if (choiceModal) choiceModal.classList.add("hidden");
    especieModalPendente = null;
  }

  if (closeChoiceBtn) closeChoiceBtn.addEventListener("click", fecharModalEscolha);
  if (choiceModal) {
    choiceModal.addEventListener("click", (e) => {
      if (e.target === choiceModal) fecharModalEscolha();
    });
  }

  if (btnGoLinhagem) {
    btnGoLinhagem.addEventListener("click", () => {
      if (!especieModalPendente) return;
      const targetLinhagemId = especieModalPendente.linhagemId;
      fecharModalEscolha();
      irParaLinhagem(targetLinhagemId);
    });
  }

  if (btnGoEspecie) {
    btnGoEspecie.addEventListener("click", () => {
      if (!especieModalPendente) return;
      const targetSpeciesId = especieModalPendente.id;
      fecharModalEscolha();
      irParaEspecie(targetSpeciesId);
    });
  }

  function irParaLinhagem(linhagemId) {
    ativarAba("linhagens");
    document.querySelectorAll(".linhagem-card").forEach((card) => card.classList.remove("highlighted"));
    const targetCard = document.getElementById(`linhagem-${linhagemId}`);
    if (targetCard) {
      targetCard.classList.add("highlighted");
      targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function irParaEspecie(speciesId) {
    filtroPeriodoEspecies = "all";
    filtroDietaEspecies = "all";
    termoBuscaEspecies = "";

    const searchInput = document.getElementById("species-search");
    if (searchInput) searchInput.value = "";

    document.querySelectorAll("#species-period-filters .filter-btn").forEach((b) =>
      b.classList.toggle("active", b.dataset.period === "all")
    );
    document.querySelectorAll("#species-diet-filters .filter-btn").forEach((b) =>
      b.classList.toggle("active", b.dataset.diet === "all")
    );

    especieSelecionadaId = speciesId;
    ativarAba("especies");
    renderizarListaEspecies();
    renderizarDetalheEspecie(speciesId);
  }

  /* ABA 02: LINHAGENS + WIDGETS DAS ERAS (MESMAS CORES DAS ESPÉCIES) */
  function renderizarLinhagens() {
    const listEl = document.getElementById("linhagens-list");
    if (!listEl) return;

    listEl.innerHTML = LINHAGENS.map((lin) => {
      const repsHtml = lin.principaisEspecies
        .map((rep) => {
          const sp = especiesMap[rep.id];
          if (sp) {
            return `<button type="button" class="rep-pill interactive period-${sp.periodo}" data-jump-species="${sp.id}"><em>${rep.nome}</em> ${sp.dietaEmoji}</button>`;
          }
          return `<span class="rep-pill"><em>${rep.nome}</em></span>`;
        })
        .join("");

      const avianExtraPill =
        lin.id === "theropoda"
          ? `<button type="button" class="rep-pill interactive period-cenozoic" data-jump-species="archaeopteryx">&#129413; Aves Modernas (Neornithes &rarr; Archaeopteryx)</button>`
          : "";

      return `
        <article id="linhagem-${lin.id}" class="linhagem-card">
          <div class="linhagem-card-header">
            <h3>${lin.titulo}</h3>
            <span class="linhagem-era-badge">${lin.periodoLabel}</span>
          </div>
          <p class="linhagem-desc">${lin.descricao}</p>
          <div class="linhagem-reps-box">
            <span class="linhagem-reps-title">Principais espécies representativas (clique para abrir a ficha):</span>
            <div class="reps-list">${avianExtraPill}${repsHtml}</div>
          </div>
        </article>
      `;
    }).join("");

    listEl.querySelectorAll("[data-jump-species]").forEach((btn) => {
      btn.addEventListener("click", () => irParaEspecie(btn.dataset.jumpSpecies));
    });
  }

  const mapModal = document.getElementById("map-modal");
  const closeMapBtn = document.getElementById("close-map-modal");

  function renderizarMapasPaleogeograficos() {
    const mapasEl = document.getElementById("mapas-list");
    if (!mapasEl) return;

    mapasEl.innerHTML = MAPAS_PALEOGEOGRAFICOS.map((mapa) => `
      <div class="mapa-widget period-${mapa.periodo}" data-map-id="${mapa.id}">
        <div class="mapa-widget-banner">
          <span>${mapa.titulo.toUpperCase()}</span>
          <span>${mapa.idade}</span>
        </div>
        <img src="${encodeURI(mapa.arquivo)}" alt="Mapa paleogeográfico: ${mapa.titulo}" loading="lazy" />
        <div class="mapa-widget-body">
          <p>${mapa.descricao}</p>
        </div>
      </div>
    `).join("");

    mapasEl.querySelectorAll(".mapa-widget").forEach((widget) => {
      const mapa = MAPAS_PALEOGEOGRAFICOS.find((m) => m.id === widget.dataset.mapId);
      if (!mapa) return;
      anexarFallbackImagem(widget.querySelector("img"), mapa.arquivo, null);

      widget.addEventListener("click", () => {
        if (!mapModal) return;
        const titleEl = document.getElementById("map-modal-title");
        const imgEl = document.getElementById("map-modal-img");
        const capEl = document.getElementById("map-modal-caption");

        if (titleEl) {
          titleEl.textContent = `${mapa.titulo.toUpperCase()} (${mapa.idade})`;
          titleEl.style.color = PERIODOS[mapa.periodo].cor;
        }
        if (imgEl) {
          imgEl.style.display = "block";
          imgEl.src = encodeURI(mapa.arquivo);
          imgEl.alt = mapa.titulo;
        }
        if (capEl) capEl.textContent = `${mapa.descricao} — Fonte: ${mapa.credito}`;
        mapModal.classList.remove("hidden");
      });
    });
  }

  if (closeMapBtn && mapModal) {
    closeMapBtn.addEventListener("click", () => mapModal.classList.add("hidden"));
    mapModal.addEventListener("click", (e) => {
      if (e.target === mapModal) mapModal.classList.add("hidden");
    });
  }

  /* ABA 03: ESPÉCIES */
  function obterEspeciesFiltradas() {
    return ESPECIES.filter((sp) => {
      const matchPeriodo = filtroPeriodoEspecies === "all" || sp.periodo === filtroPeriodoEspecies;
      const matchDieta = filtroDietaEspecies === "all" || sp.dietaTipo === filtroDietaEspecies;
      const q = termoBuscaEspecies.trim().toLowerCase();
      const matchTexto =
        !q ||
        sp.nome.toLowerCase().includes(q) ||
        sp.paleontologos.toLowerCase().includes(q) ||
        sp.anoDescobrimento.toLowerCase().includes(q);
      return matchPeriodo && matchDieta && matchTexto;
    });
  }

  function renderizarListaEspecies() {
    const filtradas = obterEspeciesFiltradas();
    const countEl = document.getElementById("roster-count");
    const rosterEl = document.getElementById("especies-roster");
    if (countEl) countEl.textContent = String(filtradas.length);
    if (!rosterEl) return;

    if (!filtradas.length) {
      rosterEl.innerHTML = `<p style="padding:1rem;color:var(--text-muted);font-size:0.86rem;">Nenhuma espécie encontrada com os filtros atuais.</p>`;
      return;
    }

    if (!filtradas.some((s) => s.id === especieSelecionadaId)) {
      especieSelecionadaId = filtradas[0].id;
    }

    rosterEl.innerHTML = filtradas
      .map(
        (sp) => `
        <button type="button" class="roster-item period-${sp.periodo} ${sp.id === especieSelecionadaId ? "active" : ""}" data-id="${sp.id}">
          <div>
            <span class="roster-name">${sp.nome}</span>
            <span class="roster-sub">${PERIODOS[sp.periodo].nome} • ${sp.anoDescobrimento.slice(0, 4)}</span>
          </div>
          <span class="roster-diet" title="${sp.dietaLabel}">${sp.dietaEmoji}</span>
        </button>
      `
      )
      .join("");

    rosterEl.querySelectorAll(".roster-item").forEach((item) => {
      item.addEventListener("click", () => {
        especieSelecionadaId = item.dataset.id;
        renderizarListaEspecies();
        renderizarDetalheEspecie(especieSelecionadaId);
      });
    });

    renderizarDetalheEspecie(especieSelecionadaId);
  }

  function renderizarDetalheEspecie(speciesId) {
    const sp = especiesMap[speciesId];
    const detalheEl = document.getElementById("especie-detalhe");
    if (!sp || !detalheEl) return;

    const linhagem = linhagensMap[sp.linhagemId];
    const svg = gerarSilhuetaSVG(sp.silhuetaTipo, sp.periodo);

    const avianLinkBanner =
      sp.id === "archaeopteryx"
        ? `
          <div class="avian-evolution-callout">
            <p><strong>LINK EVOLUTIVO // AVES MODERNAS (NEORNITHES):</strong> <em>Archaeopteryx lithographica</em> marca a transição anatômica direta entre os terópodes manirraptores e todas as aves atuais.</p>
            <button type="button" class="jump-lineage-btn" id="archaeopteryx-birds-link">
              VER CLADO AVIALAE &amp; AVES MODERNAS &rarr;
            </button>
          </div>
        `
        : "";

    detalheEl.className = `especie-detalhe-card period-${sp.periodo}`;
    detalheEl.innerHTML = `
      <div class="detalhe-top-badges">
        <span class="period-pill">${PERIODOS[sp.periodo].nome.toUpperCase()} // ${PERIODOS[sp.periodo].faixa}</span>
        <button type="button" class="jump-lineage-btn" id="detail-jump-lineage">
          VER LINHAGEM: ${linhagem ? linhagem.titulo : "Clado"} &rarr;
        </button>
      </div>

      <div class="detalhe-title-row">
        <h2>${sp.nome} ${sp.dietaEmoji}</h2>
        <span class="diet-badge">${sp.dietaEmoji} ${sp.dietaLabel}</span>
      </div>

      ${avianLinkBanner}

      <div class="discovery-box">
        <div class="meta-field">
          <span>Ano de Descobrimento / Descrição</span>
          <strong>${sp.anoDescobrimento}</strong>
        </div>
        <div class="meta-field">
          <span>Paleontólogo(s) Descobridor(es)</span>
          <strong>${sp.paleontologos}</strong>
        </div>
      </div>

      <div class="detalhe-visual-grid">
        <div class="paleoart-frame">
          <img id="detail-paleoart-img" src="${encodeURI(sp.imagem)}" alt="Reconstrução paleoartística de ${sp.nome}" />
          <div id="detail-paleoart-fallback" class="paleoart-fallback-box">
            ${svg}
            <span>Adicione a imagem local em <strong>${sp.imagem}</strong> ou acesse a fonte original ao lado.</span>
          </div>
          <div class="paleoart-caption">
            <span>Arquivo: ${sp.imagem}</span>
            <a href="${sp.fonteUrl}" target="_blank" rel="noopener noreferrer">Fonte original &nearr;</a>
          </div>
        </div>

        <div class="anatomy-box">
          <span class="anatomy-box-label">SILHUETA ANATÔMICA COMPARATIVA</span>
          <div class="anatomy-svg-stage">${svg}</div>
          <div class="anatomy-legend">
            <span>&#9632; Contorno corporal</span>
            <span style="color:var(--ivory);">&#9473; Estrutura óssea</span>
          </div>
        </div>
      </div>

      <div class="biometrics-grid">
        <div class="bio-card">
          <span>Comprimento / Envergadura</span>
          <strong>${sp.comprimento}</strong>
        </div>
        <div class="bio-card">
          <span>Altura / Porte</span>
          <strong>${sp.altura}</strong>
        </div>
        <div class="bio-card">
          <span>Massa Estimada</span>
          <strong>${sp.massa}</strong>
        </div>
      </div>

      <div class="detalhe-description">
        <h3>Descrição Biológica, Ecologia &amp; Hábitos</h3>
        <p>${sp.descricao}</p>
      </div>
    `;

    anexarFallbackImagem(
      document.getElementById("detail-paleoart-img"),
      sp.imagem,
      document.getElementById("detail-paleoart-fallback")
    );

    const jumpBtn = document.getElementById("detail-jump-lineage");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => irParaLinhagem(sp.linhagemId));
    }

    const birdsBtn = document.getElementById("archaeopteryx-birds-link");
    if (birdsBtn) {
      birdsBtn.addEventListener("click", () => irParaLinhagem("theropoda"));
    }
  }

  const searchInput = document.getElementById("species-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      termoBuscaEspecies = e.target.value;
      renderizarListaEspecies();
    });
  }

  document.querySelectorAll("#species-period-filters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#species-period-filters .filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      filtroPeriodoEspecies = btn.dataset.period || "all";
      renderizarListaEspecies();
    });
  });

  document.querySelectorAll("#species-diet-filters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#species-diet-filters .filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      filtroDietaEspecies = btn.dataset.diet || "all";
      renderizarListaEspecies();
    });
  });

  /* ABA 04: FONTES & CRÉDITOS */
  function renderizarFontes() {
    const fontesEl = document.getElementById("fontes-content");
    if (!fontesEl) return;

    const portaisHtml = `
      <div class="fontes-portals-grid">
        <div class="portal-card">
          <h3>Mundo Pré-Histórico</h3>
          <p>Portal brasileiro de divulgação paleontológica utilizado como referência taxonômica e de reconstituição.</p>
          <a href="https://mundopre-historico.blogspot.com/" target="_blank" rel="noopener noreferrer">https://mundopre-historico.blogspot.com/ &nearr;</a>
        </div>
        <div class="portal-card">
          <h3>Natural History Museum (NHM)</h3>
          <p>Acervo científico e diretório de dinossauros e vertebrados fósseis do Museu de História Natural de Londres.</p>
          <a href="https://www.nhm.ac.uk/discover/dinosaurs.html" target="_blank" rel="noopener noreferrer">https://www.nhm.ac.uk/discover/dinosaurs.html &nearr;</a>
        </div>
        <div class="portal-card">
          <h3>Colorado Plateau Geosystems</h3>
          <p>Reconstruções paleogeográficas globais utilizadas nos mapas de deriva continental do Permiano ao Cenozoico.</p>
          <a href="https://commons.wikimedia.org/wiki/Category:Paleogeographic_maps" target="_blank" rel="noopener noreferrer">Wikimedia Commons — Paleogeographic Maps &nearr;</a>
        </div>
        <div class="portal-card">
          <h3>Wikimedia Commons &amp; Acervos Paleoartísticos</h3>
          <p>Repositório de imagens científicas livres, ilustrações anatômicas e reconstituições em vida por paleoartistas.</p>
          <a href="https://commons.wikimedia.org/" target="_blank" rel="noopener noreferrer">https://commons.wikimedia.org/ &nearr;</a>
        </div>
      </div>
    `;

    const linhasMapas = MAPAS_PALEOGEOGRAFICOS.map(
      (m) => `
        <tr>
          <td><strong>${m.titulo}</strong></td>
          <td>${m.idade}</td>
          <td><code>${m.arquivo}</code></td>
          <td>${m.credito}</td>
        </tr>
      `
    ).join("");

    const linhasEspecies = ESPECIES.map(
      (sp) => `
        <tr>
          <td><em>${sp.nome}</em> ${sp.dietaEmoji}</td>
          <td>${PERIODOS[sp.periodo].nome}</td>
          <td><code>${sp.imagem}</code></td>
          <td><a href="${sp.fonteUrl}" target="_blank" rel="noopener noreferrer">${sp.fonteNome} &nearr;</a></td>
        </tr>
      `
    ).join("");

    fontesEl.innerHTML = `
      ${portaisHtml}

      <div class="credits-table-wrap">
        <table class="credits-table">
          <thead>
            <tr>
              <th>Mapa Paleogeográfico</th>
              <th>Idade Aproximada</th>
              <th>Arquivo Local</th>
              <th>Crédito / Origem</th>
            </tr>
          </thead>
          <tbody>${linhasMapas}</tbody>
        </table>
      </div>

      <div class="credits-table-wrap">
        <table class="credits-table">
          <thead>
            <tr>
              <th>Espécie</th>
              <th>Período</th>
              <th>Arquivo Local</th>
              <th>Fonte / Referência Visual</th>
            </tr>
          </thead>
          <tbody>${linhasEspecies}</tbody>
        </table>
      </div>
    `;
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      fecharModalEscolha();
      if (mapModal) mapModal.classList.add("hidden");
    }
  });

  renderizarArvore();
  renderizarLinhagens();
  renderizarMapasPaleogeograficos();
  renderizarListaEspecies();
  renderizarFontes();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", inicializarApp);
} else {
  inicializarApp();
}
