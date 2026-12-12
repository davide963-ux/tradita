// Single source of truth for page copy. Keeping text out of components makes a
// later EN/IT translation a matter of adding parallel objects, not editing JSX.

export const brand = {
  name: "MBRESA",
  tagline: "Project Albania Experience",
  city: "Tiranë",
};

// Absolute hrefs ("/#…") so the same nav works from every route.
export const nav = [
  { href: "/#koncepti", label: "Koncepti" },
  { href: "/#eksperienca", label: "Eksperienca" },
  { href: "/#formatet", label: "Formatet" },
  { href: "/senduku", label: "Sënduku" },
  { href: "/#perse", label: "Përse ne" },
] as const;

export const hero = {
  eyebrow: "Një shtëpi e vjetër shqiptare në zemër të Tiranës",
  title: ["Përjeto Shqipërinë…", "jo thjesht vizitoje!"],
  lead: "Eksperienca autentike, shije vendase dhe mikpritje e vërtetë — ashtu siç bëhej në kohët e gjyshërve tanë.",
  cta: { href: "#formatet", label: "Zbulo eksperiencat" },
  ctaSecondary: { href: "#koncepti", label: "Si funksionon" },
};

export const concept = {
  title: "Koncepti",
  text: "Një eksperiencë 3–4 orëshe ku vizitorët përfshihen në përgatitjen e ushqimeve tradicionale, provojnë pije vendase, dëgjojnë histori shqiptare dhe përjetojnë mikpritjen tonë — rreth sofrës, pranë oxhakut, si në një shtëpi të vërtetë shqiptare.",
  facts: [
    { value: "3–4", label: "orë eksperiencë" },
    { value: "1", label: "sofër e përbashkët" },
    { value: "∞", label: "histori për të treguar" },
  ],
};

export const experience = {
  title: "Eksperienca që ofrojmë",
  items: [
    { title: "Gatim së bashku", text: "Hapim petët me okllai dhe gatuajmë byrek, fërgesë e tavë si në fshat." },
    { title: "Histori të dikurshme", text: "Rrëfime për Shqipërinë e vjetër, zakonet, besën dhe këngët e moçme." },
    { title: "Sofra shqiptare", text: "Një tryezë e ulët me shije autentike, raki shtëpie dhe bukë të ngrohtë." },
    { title: "Atmosferë familjare", text: "Mikpritje e vërtetë: “Shtëpia e shqiptarit është e Zotit dhe e mikut.”" },
  ],
};

export const formats = {
  title: "Formatet e mundshme",
  items: [
    { title: "Albanian Table", subtitle: "Sofra shqiptare", text: "Një tryezë tradicionale për grupe, me pjata të përbashkëta dhe pije vendase." },
    { title: "The Albanian Home Experience", subtitle: "Një ditë në shtëpi", text: "Eksperienca e plotë: gatim, sofër, histori dhe muzikë në ambientin e shtëpisë." },
    { title: "Private Albanian Experience", subtitle: "Private & e personalizuar", text: "Për çifte, familje ose ekipe — menu dhe program sipas dëshirës suaj." },
  ],
};

// Old Albanian objects shown on /senduku (the dowry chest page).
// `model` describes the 3D model shown in the display case; while it is null the
// page shows the line icon with a "coming soon" badge. Sketchfab models are embedded
// via their official iframe and MUST keep the author credit (license requirement).
export type SketchfabModel = {
  kind: "sketchfab";
  id: string; // the hex id from the Sketchfab URL
  title: string;
  author: string;
  authorUrl: string;
  url: string;
};

export type Heirloom = {
  key: "qeleshe" | "xhubleta" | "lahuta" | "ibrik" | "djep" | "furka";
  name: string;
  text: string;
  story: string;
  material: string;
  model: SketchfabModel | null;
};

export const heirlooms: {
  title: string;
  lead: string;
  intro: string;
  teaser: string;
  cta: string;
  modelPending: string;
  items: Heirloom[];
} = {
  title: "Sënduku i kujtimeve",
  lead: "Objekte të vjetra që do t'i shihni, prekni dhe dëgjoni gjatë vizitës.",
  intro:
    "Në çdo shtëpi shqiptare, sënduku ruante gjërat më të çmuara: pajën e nuses, veshjet e festës, kujtimet e brezave. Hapeni sëndukun tonë dhe rrotullojini objektet nga çdo anë, sikur t'i mbanit në dorë.",
  teaser: "Qeleshja, xhubleta, lahuta, djepi… objektet e gjyshërve tanë, të gjitha në një vend.",
  cta: "Hap sëndukun",
  modelPending: "Modeli 3D së shpejti",
  items: [
    {
      key: "qeleshe",
      name: "Qeleshja",
      text: "Kapela e bardhë prej leshi, simbol i burrërisë dhe nderit.",
      story: "Qeleshja punohet me dorë nga leshi i deles, i shtypur derisa bëhet shajak i fortë. Forma dhe lartësia ndryshojnë nga krahina në krahinë, dhe për shumë burra ishte pjesa që nuk mungonte kurrë nga veshja.",
      material: "Lesh i shtypur (shajak)",
      model: null,
    },
    {
      key: "xhubleta",
      name: "Xhubleta",
      text: "Veshja e lashtë e grave të Veriut, mbi 4000 vjet histori.",
      story: "Fundi në formë kambane, i qepur me rripa shajaku dhe i zbukuruar me gajtanë, vishej nga gratë e Malësisë. Çdo zbukurim tregonte moshën, krahinën dhe gjendjen e gruas që e mbante.",
      material: "Shajak, lesh dhe gajtan",
      model: null,
    },
    {
      key: "lahuta",
      name: "Lahuta",
      text: "Instrumenti me një tel që shoqëronte këngët e kreshnikëve.",
      story: "Lahuta gdhendet nga një copë e vetme druri dhe luhet me hark. Pranë oxhakut, lahutari këndonte për Mujin e Halilin, duke e ruajtur historinë gojë më gojë.",
      material: "Dru i gdhendur, tel prej qime kali",
      model: {
        kind: "sketchfab",
        id: "dc9c89f8df524d6795c95a4774a75b97",
        title: "Lahute, MuStruMu di Reggio Calabria",
        author: "domediati",
        authorUrl: "https://sketchfab.com/domediati",
        url: "https://sketchfab.com/3d-models/lahute-mustrumu-di-reggio-calabria-dc9c89f8df524d6795c95a4774a75b97",
      },
    },
    {
      key: "ibrik",
      name: "Ibriku i bakrit",
      text: "Ena e bakrit për ujë e kafe, që shkëlqen pranë oxhakut.",
      story: "Bakërxhinjtë e farkëtonin me çekiç dhe e kallajisnin nga brenda. Ibriku i ndritshëm ishte krenaria e shtëpisë dhe shenjë që miku pritej gjithmonë me ujë të freskët.",
      material: "Bakër i farkëtuar, i kallajisur",
      model: null,
    },
    {
      key: "djep",
      name: "Djepi",
      text: "Djepi prej druri, i gdhendur me motive mbrojtëse.",
      story: "Djepi gdhendej nga babai ose gjyshi dhe trashëgohej brez pas brezi. Mbi të vendoseshin motive dhe hajmali që mendohej se e mbronin foshnjën nga syri i keq.",
      material: "Dru arre ose pishe, i gdhendur",
      model: null,
    },
    {
      key: "furka",
      name: "Furka",
      text: "Vegla me të cilën gjyshet tjerrnin leshin për qilima.",
      story: "Me furkën nën sqetull dhe boshtin në dorë, gratë tjerrnin leshin edhe kur ecnin pas bagëtive. Prej këtij peri thureshin qilimat, shajaku dhe veshjet e gjithë familjes.",
      material: "Dru, lesh i patjerrë",
      model: null,
    },
  ],
};

export const why = {
  title: "Përse MBRESA?",
  items: [
    "Një përvojë unike dhe autentike",
    "Kontakt i drejtpërdrejtë me kulturën shqiptare",
    "Një kujtim i paharrueshëm nga Shqipëria",
  ],
  quote: "Një histori, një kulturë, një lidhje njerëzore me Shqipërinë.",
};

export const footer = {
  note: "MBRESA — Project Albania Experience · Tiranë, Shqipëri",
};
