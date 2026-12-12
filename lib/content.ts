// Single source of truth for page copy. Keeping text out of components makes a
// later EN/IT translation a matter of adding parallel objects, not editing JSX.

export const brand = {
  name: "MBRESA",
  tagline: "Project Albania Experience",
  city: "Tiranë",
};

export const nav = [
  { href: "#koncepti", label: "Koncepti" },
  { href: "#eksperienca", label: "Eksperienca" },
  { href: "#formatet", label: "Formatet" },
  { href: "#senduku", label: "Sënduku" },
  { href: "#perse", label: "Përse ne" },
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

// Old Albanian objects shown in the "Sënduku" (dowry chest) section.
export const heirlooms = {
  title: "Sënduku i kujtimeve",
  lead: "Objekte të vjetra që do t'i shihni, prekni dhe dëgjoni gjatë vizitës.",
  items: [
    { key: "qeleshe", name: "Qeleshja", text: "Kapela e bardhë prej leshi, simbol i burrërisë dhe nderit." },
    { key: "xhubleta", name: "Xhubleta", text: "Veshja e lashtë e grave të Veriut, mbi 4000 vjet histori." },
    { key: "lahuta", name: "Lahuta", text: "Instrumenti me një tel që shoqëronte këngët e kreshnikëve." },
    { key: "ibrik", name: "Ibriku i bakrit", text: "Ena e bakrit për ujë e kafe, që shkëlqen pranë oxhakut." },
    { key: "djep", name: "Djepi", text: "Djepi prej druri, i gdhendur me motive mbrojtëse." },
    { key: "furka", name: "Furka", text: "Vegla me të cilën gjyshet tjerrnin leshin për qilima." },
  ],
} as const;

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
