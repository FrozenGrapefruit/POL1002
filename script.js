const topics = [
  {
    title: "Den demokratiske styringskjeden",
    probability: "Høy",
    source: "1) Den demokratiske styringskjeden.pptx, POL1002-notater",
    why: "Gjentatt som oversiktstema og egner seg til spørsmål om ansvar, delegering, kontroll og maktfordeling.",
    links: ["prinsipal-agent", "representasjon", "maktfordeling", "kontroll"],
    exam: "Forklar hvordan styringskjeden kan svekkes mellom folk, Storting, regjering og forvaltning."
  },
  {
    title: "Organisasjonsteori",
    probability: "Høy",
    source: "Organisasjonsteori I og II, Oppsummering.pptx",
    why: "Klassisk teorisammenligning: instrumentelt perspektiv mot institusjonelt, kultur og myte.",
    links: ["konsekvenslogikk", "passendelogikk", "stiavhengighet", "isomorfi"],
    exam: "Sammenlign instrumentelt perspektiv og kulturperspektiv i analyse av offentlig sektor."
  },
  {
    title: "Policyprosessen og stegmodellen",
    probability: "Høy",
    source: "U1, U2, Samlefil Marit Reitan",
    why: "Brukes som tankekart gjennom policy-delen: agenda, utforming, beslutning, iverksetting og evaluering.",
    links: ["teori og empiri", "idealmodell", "policy cycle", "analyse"],
    exam: "Drøft styrker og svakheter ved å bruke stegmodellen til å forstå offentlig politikk."
  },
  {
    title: "Politikkens innhold",
    probability: "Middels",
    source: "U2-Politikkens innhold",
    why: "Lowi, goder og uregjerlige problemer forklarer hvorfor saker gir ulik konflikt og styringsproblemer.",
    links: ["Lowi", "kollektive goder", "meritterende goder", "wicked problems"],
    exam: "Bruk Lowis typologi til å forklare hvorfor politikktyper gir ulike konfliktnivå."
  },
  {
    title: "Agendasetting",
    probability: "Middels",
    source: "U3-Agendasetting",
    why: "Kobler problemforståelser, kunnskap, aktører og Kingdons strømmer.",
    links: ["Kingdon", "problemstrøm", "policyvindu", "sosial konstruksjon"],
    exam: "Analyser hvordan et samfunnsproblem kommer på den politiske dagsordenen."
  },
  {
    title: "Samfunnsgrupper og politikkutforming",
    probability: "Middels",
    source: "U4-Samfunnsgrupper og politikkutforming",
    why: "Gir typiske sammenligninger av pluralisme, korporatisme, lobbyisme og hierarkisk styring.",
    links: ["korporatisme", "pluralisme", "lobbyisme", "samhandling"],
    exam: "Drøft hvordan organiserte interesser kan påvirke politikkutforming."
  },
  {
    title: "Virkemidler og samstyring",
    probability: "Høy",
    source: "U5-Virkemidler",
    why: "Hoods NATO-typologi og samstyring kobler valg av virkemiddel til statens styringskapasitet.",
    links: ["NATO", "nodalitet", "autoritet", "treasure", "organization"],
    exam: "Forklar ulike virkemiddeltyper og vurder når samstyring er egnet."
  },
  {
    title: "Beslutninger og institusjonalisme",
    probability: "Høy",
    source: "U6-Beslutninger",
    why: "Eksamen kan teste forskjellen mellom begrenset rasjonalitet, inkrementalisme og institusjonelle forklaringer.",
    links: ["begrenset rasjonalitet", "inkrementalisme", "aktør og struktur", "endring"],
    exam: "Sammenlign begrenset rasjonalitet og inkrementalisme som beslutningsteorier."
  },
  {
    title: "Iverksetting",
    probability: "Høy",
    source: "U7-Iverksetting",
    why: "Top-down, bottom-up, bakkebyråkrater, flernivåstyring og ACF gir mange drøftingskoblinger.",
    links: ["top-down", "bottom-up", "bakkebyråkrater", "ACF"],
    exam: "Drøft hvorfor vedtatt politikk kan endres når den iverksettes."
  },
  {
    title: "Evaluering",
    probability: "Middels",
    source: "U8-Evaluering",
    why: "Realistisk evaluering, bruk av kunnskap og kritiske perspektiver passer godt i kortsvar og essay.",
    links: ["virker det", "teoribasert evaluering", "kunnskapsbruk", "kritikk"],
    exam: "Forklar hva realistisk evaluering undersøker, og hvorfor evaluering kan være politisk."
  },
  {
    title: "Kommune og lokaldemokrati",
    probability: "Høy",
    source: "Det kommunale selvstyret, Kommunal politikk og organisering",
    why: "Oppsummeringen viser tidligere essay: fordeler og ulemper ved kommunalt selvstyre.",
    links: ["selvstyre", "formannskap", "parlamentarisme", "kommunedirektør"],
    exam: "Drøft fordeler og ulemper ved kommunalt selvstyre."
  },
  {
    title: "Reformer, NPM og velferdsstat",
    probability: "Middels",
    source: "Reformer i offentlig sektor, Velferdsstaten, U9-Digitalisering",
    why: "Binder sammen styring, organisering, ansvar, rettigheter, effektivitet og digitale styringsformer.",
    links: ["NPM", "post-NPM", "Esping-Andersen", "digitalisering"],
    exam: "Drøft hvordan reformer endrer forholdet mellom politisk styring, faglig autonomi og ansvar."
  }
];

const comparisons = [
  ["Instrumentelt perspektiv", "Institusjonelt perspektiv", "Formell struktur, mål-middel-tenkning og ledelse som styring.", "Normer, kultur, passende atferd og organisasjoner som institusjoner.", "Bruk når oppgaven spør hvorfor organisasjoner handler som de gjør."],
  ["Kulturperspektiv", "Myteperspektiv", "Interne normer som vokser frem over tid, stiavhengighet.", "Eksterne rasjonaliserte oppskrifter, legitimitet, isomorfi og frikobling.", "Sterk kobling til reformer og offentlige organisasjoners omgivelser."],
  ["Top-down", "Bottom-up", "Vedtatte mål, klar styringskjede, kontroll og lojale iverksettere.", "Bakkebyråkrater, skjønn, lokale forhold og praksisfeltet.", "Bruk i essay om hvorfor politikk endres i møte med praksis."],
  ["Begrenset rasjonalitet", "Inkrementalisme", "Kognitive og informasjonsmessige begrensninger i beslutninger.", "Politikk endres i små steg fra eksisterende ordninger.", "Dette er flervalgsfavoritt fordi begrepene lett blandes."],
  ["Formannskapsmodell", "Parlamentarisme", "Proporsjonalitet, bred deltakelse, konsensus og fireårsperiode.", "Flertallsstyring, tillit/mistillit, klarere politiske skillelinjer.", "Koble til lokaldemokrati, ansvar og styring."],
  ["NPM", "Post-NPM", "Fristilling, marked, resultatstyring og ledelsesautonomi.", "Samordning, sentral styring, helhet og kontroll etter fragmentering.", "Godt essaytema om reformer i offentlig sektor."],
  ["Forklarende teori", "Normativ teori", "Beskriver og forklarer hvordan verden faktisk fungerer.", "Sier noe om hvordan verden bør være.", "Bruk i metodepregede spørsmål om teori og empiri."],
  ["Korporatisme", "Pluralisme", "Organiserte interesser trekkes formelt inn i politikkutforming.", "Mange aktører konkurrerer om innflytelse uten fast institusjonalisert kanal.", "Kobles til samfunnsgrupper, lobbyisme og demokratisk representasjon."]
];

const mcQuestions = [
  ["Teorisammenligning", "Hvilket utsagn viser tydeligst forskjellen mellom begrenset rasjonalitet og inkrementalisme?", ["Begrenset rasjonalitet handler om kognitive begrensninger i beslutninger, mens inkrementalisme beskriver små, gradvise politiske endringer.", "Begrenset rasjonalitet handler om at institusjoner tvinger fram atferd, mens inkrementalisme forklarer optimal beslutningstaking.", "Begge teoriene beskriver samme fenomen, men på ulike organisatoriske nivåer.", "Inkrementalisme handler om full informasjon, mens begrenset rasjonalitet handler om markedssvikt."], 0, "Beslutninger og institusjonalisme"],
  ["Organisasjonsteori", "Hva skiller instrumentelt perspektiv fra institusjonelt perspektiv?", ["Instrumentelt perspektiv vektlegger formell struktur og mål-middel-tenkning, mens institusjonelt perspektiv vektlegger normer, kultur og passende atferd.", "Instrumentelt perspektiv handler bare om private organisasjoner, mens institusjonelt perspektiv bare handler om staten.", "Instrumentelt perspektiv avviser ledelse, mens institusjonelt perspektiv forutsetter full rasjonalitet.", "Begge ser organisasjoner som nøytrale maskiner uten omgivelser."], 0, "Organisasjonsteori"],
  ["Politikkens innhold", "Hvorfor er uregjerlige problemer krevende for offentlig styring?", ["Fordi problemdefinisjon, årsaker, løsninger og mål ofte er omstridte og uklare.", "Fordi de alltid kan løses med ett juridisk vedtak.", "Fordi de bare gjelder små tekniske saker uten politisk konflikt.", "Fordi de ikke involverer private eller kommunale aktører."], 0, "Politikkens innhold"],
  ["Kommunal organisering", "Hva er en sentral forskjell mellom formannskapsmodell og parlamentarisk modell i kommunen?", ["Formannskapsmodellen bygger på proporsjonal representasjon, mens parlamentarisme bygger mer på flertall og tillit/mistillit.", "Formannskapsmodellen fjerner kommunestyret, mens parlamentarisme fjerner kommunedirektøren i alle saker.", "Parlamentarisme brukes bare i staten, aldri kommunalt.", "Det finnes ingen prinsipiell forskjell mellom modellene."], 0, "Kommune og lokaldemokrati"],
  ["Virkemidler", "Hva viser Hoods NATO-typologi?", ["Statens virkemidler kan forstås som nodalitet/informasjon, autoritet, treasure/økonomi og organization/organisering.", "Alle politiske problemer bør løses med militær organisering.", "Kommuner har fire nivåer av selvstyre.", "Evaluering kan bare gjøres etter at tiltaket er avsluttet."], 0, "Virkemidler og samstyring"],
  ["Agendasetting", "Hva er kjernen i Kingdons flerstrømsperspektiv?", ["Problemer, løsninger og politiske prosesser må kobles i et policyvindu.", "Alle saker følger en lineær beslutningskjede uten konflikt.", "Interesseorganisasjoner har alltid formell vetorett.", "Evaluering avgjør automatisk neste beslutning."], 0, "Agendasetting"],
  ["Iverksetting", "Hva kjennetegner bottom-up-perspektivet på iverksetting?", ["Det vektlegger bakkebyråkrater, skjønn og lokale tilpasninger.", "Det antar at klare mål alltid gir korrekt praksis.", "Det avviser at frontlinjen påvirker politikk.", "Det handler bare om Stortingets kontrollfunksjon."], 0, "Iverksetting"],
  ["Evaluering", "Hva undersøker realistisk evaluering særlig?", ["Hva som virker, for hvem, under hvilke betingelser og gjennom hvilke mekanismer.", "Bare om tiltaket er billigere enn planlagt.", "Bare om lovvedtaket ble vedtatt med flertall.", "Om byråkrater maksimerer budsjetter."], 0, "Evaluering"],
  ["Reformer", "Hva er en vanlig kritikk av NPM?", ["Reformene kan gi fragmentering, målepress og svakere helhetlig styring.", "Reformene gir alltid mer lokaldemokrati.", "Reformene avskaffer alle markedsmekanismer.", "Reformene handler bare om velferdsregimer."], 0, "Reformer, NPM og velferdsstat"],
  ["Styringskjeden", "Hva er prinsipal-agent-problemet?", ["At en prinsipal delegerer til en agent, men ikke fullt ut kan vite eller kontrollere agentens handlinger.", "At velgere alltid har perfekt informasjon om alle vedtak.", "At organisasjoner aldri påvirkes av omgivelser.", "At kommuner er føderale delstater."], 0, "Den demokratiske styringskjeden"],
  ["Velferdsstat", "Hva er Esping-Andersen kjent for i pensum?", ["Typologi over velferdsstatsregimer, blant annet liberale, konservative og sosialdemokratiske.", "Flerstrømsperspektivet på agendasetting.", "NATO-typologien for virkemidler.", "Top-down-modellen for iverksetting."], 0, "Reformer, NPM og velferdsstat"],
  ["Samfunnsgrupper", "Hva kjennetegner korporatisme?", ["Organiserte interesser trekkes institusjonalisert inn i politikkutforming.", "Politiske problemer løses uten organisasjoner.", "Alle aktører har lik ressursstyrke.", "Kortsvar må alltid være under 20 ord."], 0, "Samfunnsgrupper og politikkutforming"],
  ["Teori", "Hva skiller forklarende teori fra normativ teori?", ["Forklarende teori beskriver hvordan verden fungerer; normativ teori sier noe om hvordan den bør være.", "Forklarende teori er alltid moralsk, normativ teori er alltid empirisk.", "Det er ingen forskjell.", "Normativ teori brukes bare i økonomi."], 0, "Policyprosessen og stegmodellen"],
  ["Myteperspektiv", "Hva betyr frikobling i myteperspektivet?", ["Organisasjonen adopterer en oppskrift formelt, men praksis endres lite.", "Alle organisasjoner blir fullstendig like.", "Organisasjonskultur forsvinner.", "Politikere mister stemmerett."], 0, "Organisasjonsteori"],
  ["Digitalisering", "Hvorfor er digitalisering relevant som styringsutfordring?", ["Data og digitale systemer kan gjøre ansvar, transparens og kontroll mer komplekst.", "Digitalisering fjerner behovet for forvaltning.", "Digitalisering er bare et teknisk tema uten politiske konsekvenser.", "Digitalisering gjelder bare kommunale valg."], 0, "Reformer, NPM og velferdsstat"],
  ["Kommunalt selvstyre", "Hva betyr at kommunalt selvstyre er avledet statsmakt?", ["Kommunenes myndighet bygger på staten og kan reguleres av staten.", "Kommuner står over Stortinget.", "Kommuner er suverene føderale enheter.", "Kommunestyret kan oppheve Grunnloven."], 0, "Kommune og lokaldemokrati"],
  ["Lowi", "Hva viser Lowis typologi?", ["At ulike politikktyper kan gi ulike konfliktnivåer og former for tvang.", "At alle politiske saker er like konfliktfylte.", "At offentlig politikk bare handler om budsjetter.", "At evaluering alltid kommer før agendasetting."], 0, "Politikkens innhold"],
  ["ACF", "Hva er sentralt i Advocacy Coalition Framework?", ["Koalisjoner med trossystemer konkurrerer og lærer innenfor et policyfelt over tid.", "Beslutninger tas bare av én rasjonell aktør.", "Kommuner er alltid uten betydning.", "Evaluering er irrelevant for læring."], 0, "Iverksetting"],
  ["Forvaltning", "Hva er en klassisk rolle for direktorater?", ["Å avlaste departement og statsråd, og ofte gi faglig uavhengighet eller spesialisering.", "Å erstatte Stortinget.", "Å være kommunestyrets partigruppe.", "Å skrive eksamensoppgaver."], 0, "Den demokratiske styringskjeden"],
  ["Post-NPM", "Hva vektlegger post-NPM ofte som reaksjon på NPM?", ["Mer samordning, helhet og sentral styring.", "Mer fragmentering og mindre koordinering.", "At alle tjenester privatiseres.", "At evaluering forbys."], 0, "Reformer, NPM og velferdsstat"]
].map(([tag, q, options, answer, topic]) => ({
  tag, q, options, answer, topic,
  feedback: `Riktig svar peker mot ${topic}. Skill nøkkelbegrepet fra nabobegreper og koble det til analyse.`
}));

mcQuestions.push(
  {
    tag: "Storting og regjering",
    q: "Hva betyr parlamentarisme?",
    options: ["Regjeringen må ha Stortingets tillit for å bli sittende.", "Domstolene velger regjering.", "Kommunedirektøren leder Stortinget.", "Direktorater vedtar grunnlovsendringer."],
    answer: 0,
    topic: "Den demokratiske styringskjeden",
    feedback: "Parlamentarisme handler om tillitsforholdet mellom regjering og Storting."
  },
  {
    tag: "Forvaltning",
    q: "Hva er et viktig demokratisk problem ved lange delegeringskjeder?",
    options: ["Det kan bli vanskeligere å kontrollere om agentene handler i tråd med politiske mål.", "Alle beslutninger blir automatisk mer representative.", "Velgere får direkte instruksjonsrett over alle byråkrater.", "Forvaltningen mister all fagkunnskap."],
    answer: 0,
    topic: "Den demokratiske styringskjeden",
    feedback: "Lang delegering gjør kontroll, ansvar og informasjon sentralt."
  },
  {
    tag: "Organisasjonskultur",
    q: "Hva betyr stiavhengighet i kulturperspektivet?",
    options: ["Tidlige normer og verdier kan prege senere utvikling i organisasjonen.", "Alle organisasjoner velger alltid ny struktur fritt.", "Kultur skapes bare av formelle organisasjonskart.", "Institusjoner endres fullstendig ved hvert vedtak."],
    answer: 0,
    topic: "Organisasjonsteori",
    feedback: "Stiavhengighet viser hvordan historiske valg og formative år binder senere handlingsrom."
  },
  {
    tag: "Myteperspektiv",
    q: "Hvorfor kan offentlige organisasjoner adoptere populære organisasjonsoppskrifter?",
    options: ["For å oppnå legitimitet i omgivelsene.", "Fordi oppskriften alltid garanterer bedre resultater.", "Fordi loven krever identisk struktur i alle organisasjoner.", "For å fjerne behovet for ledelse."],
    answer: 0,
    topic: "Organisasjonsteori",
    feedback: "Myteperspektivet vektlegger legitimitet og institusjonelle omgivelser."
  },
  {
    tag: "Stegmodellen",
    q: "Hva er en vanlig svakhet ved stegmodellen?",
    options: ["Den kan gi inntrykk av at politikk er mer lineær og ryddig enn den ofte er.", "Den gjør det umulig å analysere offentlig politikk.", "Den avviser at evaluering finnes.", "Den gjelder bare private bedrifter."],
    answer: 0,
    topic: "Policyprosessen og stegmodellen",
    feedback: "Stegmodellen er nyttig som tankekart, men politikk overlapper og går ofte frem og tilbake."
  },
  {
    tag: "Policyinnhold",
    q: "Hva kjennetegner kollektive goder?",
    options: ["Det er vanskelig å ekskludere noen fra bruk, og én persons bruk reduserer ikke nødvendigvis andres bruk.", "De kan bare brukes av én person om gangen.", "De produseres alltid av kommuner.", "De er alltid moralsk kontroversielle."],
    answer: 0,
    topic: "Politikkens innhold",
    feedback: "Kollektive goder begrunner ofte offentlig inngrep når markedet ikke leverer godt nok."
  },
  {
    tag: "Agendasetting",
    q: "Hva betyr at politiske problemer er sosialt konstruerte?",
    options: ["At aktører, kunnskap og kategorier påvirker hva som oppfattes som et problem.", "At problemer ikke finnes i virkeligheten.", "At bare forskere kan sette dagsorden.", "At alle problemer har én objektiv løsning."],
    answer: 0,
    topic: "Agendasetting",
    feedback: "Poenget er ikke at problemer er falske, men at problemforståelser formes politisk og sosialt."
  },
  {
    tag: "Virkemidler",
    q: "Hva er autoritet i Hoods NATO-typologi?",
    options: ["Bruk av lover, regler, påbud og forbud.", "Bruk av penger og økonomiske tilskudd.", "Bruk av statens plassering i informasjonsnettverk.", "Bruk av offentlige organisasjoner som direkte tjenesteapparat."],
    answer: 0,
    topic: "Virkemidler og samstyring",
    feedback: "Autoritet viser til statens rettslige styringskapasitet."
  },
  {
    tag: "Beslutninger",
    q: "Hva er et sentralt poeng i inkrementalisme?",
    options: ["Beslutningstakere bygger ofte videre på eksisterende politikk med små endringer.", "Beslutningstakere har full informasjon og optimaliserer alltid.", "Institusjoner har ingen betydning.", "Alle alternativer vurderes samtidig."],
    answer: 0,
    topic: "Beslutninger og institusjonalisme",
    feedback: "Inkrementalisme handler om små skritt, forhandlinger og begrenset endring."
  },
  {
    tag: "Evaluering",
    q: "Hvorfor kan evaluering være politisk?",
    options: ["Fordi valg av kriterier, kunnskapsbruk og tolkning kan påvirke makt og videre politikk.", "Fordi evaluering bare skjer i valgkamp.", "Fordi evaluering alltid gir ett nøytralt svar.", "Fordi evaluering er forbudt i forvaltningen."],
    answer: 0,
    topic: "Evaluering",
    feedback: "Evaluering handler om kunnskap, men også om hvilke verdier og kriterier som teller."
  },
  {
    tag: "Kommune",
    q: "Hva er en mulig fordel ved kommunalt selvstyre?",
    options: ["Lokal tilpasning og nærhet mellom innbyggere og beslutningstakere.", "Likhet i alle tjenester uansett lokale forhold.", "At staten mister alt ansvar.", "At kommuner blir uavhengige stater."],
    answer: 0,
    topic: "Kommune og lokaldemokrati",
    feedback: "Fordeler må ofte veies mot ulikhet, kapasitet og statlig kontrollbehov."
  },
  {
    tag: "Digitalisering",
    q: "Hvorfor kan algoritmisk styring skape ansvarliggjøringsproblemer?",
    options: ["Beslutninger kan bli vanskeligere å forklare, etterprøve og plassere ansvar for.", "Algoritmer gjør all politikk demokratisk.", "Digitalisering fjerner behovet for regler.", "Alle digitale systemer er transparente."],
    answer: 0,
    topic: "Reformer, NPM og velferdsstat",
    feedback: "Digitalisering kan endre forholdet mellom informasjon, kontroll og demokratisk ansvar."
  }
);

const shortQuestions = [
  ["Hva er et meritterende gode, og hvorfor kan myndighetene ønske å øke bruken av slike goder? Gi ett eksempel.", "Politikkens innhold", ["meritterende", "gode", "myndighetene", "eksempel"]],
  ["Forklar prinsipal-agent-problemet i den demokratiske styringskjeden.", "Den demokratiske styringskjeden", ["prinsipal", "agent", "delegering", "kontroll"]],
  ["Hva betyr bakkebyråkrat, og hvorfor er begrepet viktig for iverksetting?", "Iverksetting", ["bakkebyråkrat", "skjønn", "frontlinje", "iverksetting"]],
  ["Hva er et policyvindu i Kingdons flerstrømsperspektiv?", "Agendasetting", ["problem", "løsning", "politisk", "vindu"]],
  ["Forklar forskjellen mellom forklarende og normativ teori.", "Policyprosessen og stegmodellen", ["forklarende", "normativ", "hvordan", "bør"]],
  ["Hva menes med realistisk evaluering?", "Evaluering", ["virker", "for hvem", "betingelser", "mekanisme"]],
  ["Hva er samstyring, og når kan det være egnet?", "Virkemidler og samstyring", ["samstyring", "aktører", "kompleks", "avhengighet"]],
  ["Hva er frikobling i myteperspektivet?", "Organisasjonsteori", ["formell", "praksis", "oppskrift", "legitimitet"]]
].map(([q, topic, keywords]) => ({ tag: "Kortsvar", q, topic, keywords }));

const essays = [
  ["Kommunalt selvstyre", "Drøft fordeler og ulemper ved kommunalt selvstyre.", "1. Definer kommunalt selvstyre som avledet statsmakt og lokaldemokratisk prinsipp.\n2. Fordeler: nærhet, demokratisk deltakelse, lokal tilpasning, effektiv problemløsning.\n3. Ulemper: ulikhet mellom kommuner, statlig kontrollbehov, kapasitet, rettighetskonflikter.\n4. Koble til formannskapsmodell/parlamentarisme og forholdet stat-kommune.\n5. Vurdering: selvstyre er mest overbevisende når det balanseres mot likeverdige tjenester."],
  ["Stegmodellen", "Drøft styrker og svakheter ved stegmodellen som analyseverktøy i offentlig politikk.", "1. Presenter modellen: agenda, utforming, beslutning, iverksetting, evaluering.\n2. Styrke: gir orden, begreper og plassering av teorier.\n3. Svakhet: politikk er sjelden lineær; steg overlapper og konflikter fortsetter.\n4. Koble Kingdon, virkemidler, iverksetting og evaluering inn som korreksjoner.\n5. Vurdering: best som tankekart, svak som presis årsaksmodell."],
  ["Organisasjonsperspektiver", "Sammenlign instrumentelt perspektiv, kulturperspektiv og myteperspektiv i analyse av offentlig sektor.", "1. Instrumentelt: organisasjoner som redskap, formell struktur, mål-middel.\n2. Kultur: institusjon, normer, stiavhengighet og passende atferd.\n3. Myte: rasjonaliserte oppskrifter fra omgivelser, legitimitet, isomorfi/frikobling.\n4. Sammenlign syn på endring, ledelse og omgivelser.\n5. Vurdering: perspektivene forklarer ulike sider av samme organisasjon."],
  ["Iverksetting", "Drøft hvorfor vedtatt politikk ikke alltid blir politikk i praksis.", "1. Definer iverksetting og skillet mellom vedtak og praksis.\n2. Top-down: mål, kontroll, klare virkemidler og styringskjede.\n3. Bottom-up: bakkebyråkrater, skjønn, lokale forhold.\n4. Flernivåstyring og ACF: koalisjoner, læring og konflikt over tid.\n5. Vurdering: vellykket iverksetting krever både styring og tilpasning."],
  ["Reformer og styring", "Drøft hvordan NPM, post-NPM og digitalisering endrer offentlig styring.", "1. NPM: fristilling, marked, resultatstyring, make/let the managers manage.\n2. Kritikk: fragmentering, kontrollproblemer, ulikhet, svekket politisk styring.\n3. Post-NPM: samordning, sentral styring og helhet.\n4. Digitalisering: data, algoritmer, nodalitet, ansvarliggjøring og transparens.\n5. Vurdering: reformer løser noen problemer, men skaper nye styringsdilemmaer."],
  ["Demokratisk styringskjede", "Drøft hvordan den demokratiske styringskjeden kan svekkes i moderne offentlig styring.", "1. Presenter kjeden: folk, Storting, regjering, forvaltning og tilbake til borgerne.\n2. Delegering og prinsipal-agent-problem: informasjonstap og kontrollbehov.\n3. Maktfordeling, mindretallsparlamentarisme og forvaltningens faglige rolle.\n4. Koble til reformer, direktorater, tilsyn og digitalisering.\n5. Vurdering: kjeden er nyttig idealmodell, men må suppleres med kompleks styringsanalyse."]
].map(([title, prompt, outline]) => ({ title, prompt, outline }));

const rubric = [
  ["Begrepspresisjon", "Definer nøkkelbegreper kort, men vis hva de brukes til analytisk."],
  ["Teorisammenligning", "Sett teorier opp mot hverandre: antakelser, forklaringskraft og svakheter."],
  ["Kobling til pensum", "Bruk forelesningstemaer på tvers, særlig organisasjon, policyprosess og styring."],
  ["Eksempler", "Ett relevant eksempel er bedre enn tre løse. Knytt eksempelet direkte til teorien."],
  ["Drøfting", "Vis betingelser: når stemmer teorien, når blir den utilstrekkelig?"],
  ["Konklusjon", "Svar på oppgaven med en vurdering, ikke bare en oppsummering."]
];

const weekPlan = [
  ["Dag 1:", "Styringskjeden + organisasjonsteori. Øv på prinsipal-agent og instrumentelt/institusjonelt."],
  ["Dag 2:", "Stegmodellen + politikkens innhold. Lag kortsvar på Lowi, goder og wicked problems."],
  ["Dag 3:", "Agendasetting + virkemidler. Koble Kingdon til Hoods NATO og samstyring."],
  ["Dag 4:", "Beslutninger + iverksetting + evaluering. Øv på begrenset rasjonalitet, inkrementalisme og bakkebyråkrater."],
  ["Dag 5:", "Kommune + reformer + velferdsstat + digitalisering. Skriv to essaydisposisjoner."],
  ["Dag 6:", "Kjør prøveeksamen. Marker alle feil som repetisjon."],
  ["Dag 7:", "Kun svake temaer, sammenligningskort og korte definisjoner."]
];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

function readStoredWeak() {
  try {
    return JSON.parse(localStorage.getItem("pol1002Weak") || "{}");
  } catch (error) {
    return {};
  }
}

function writeStoredWeak(value) {
  try {
    localStorage.setItem("pol1002Weak", JSON.stringify(value));
  } catch (error) {
    // File-based browser previews can block storage. The page still works without persistence.
  }
}

function readStoredStatus() {
  try {
    return JSON.parse(localStorage.getItem("pol1002Status") || "{}");
  } catch (error) {
    return {};
  }
}

function writeStoredStatus(value) {
  try {
    localStorage.setItem("pol1002Status", JSON.stringify(value));
  } catch (error) {
    // File previews may block storage. Status still works for this session.
  }
}

const state = {
  mode: "mc",
  currentQuestion: 0,
  currentEssay: 0,
  weak: readStoredWeak(),
  topicStatus: readStoredStatus(),
  exam: null,
  timer: null
};

function saveWeak() {
  writeStoredWeak(state.weak);
  renderWeakList();
  renderPracticeStats();
}

function markWeak(topic) {
  state.weak[topic] = (state.weak[topic] || 0) + 1;
  saveWeak();
  return state.weak[topic];
}

function setTopicStatus(topic, status) {
  state.topicStatus[topic] = status;
  writeStoredStatus(state.topicStatus);
  renderTopics($("#topicSearch")?.value || "");
  renderWeakList();
  renderPracticeStats();
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function sample(array, count) {
  return shuffle(array).slice(0, Math.min(count, array.length));
}

function prepareQuestion(question) {
  const correct = question.options[question.answer];
  const options = shuffle(question.options).map((text) => ({
    text,
    correct: text === correct
  }));
  return { ...question, shuffledOptions: options };
}

function countWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function setView(id) {
  $$(".tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.view === id));
  $$(".view").forEach((view) => view.classList.toggle("active", view.id === id));
}

function renderPriorityDashboard() {
  $("#priorityDashboard").innerHTML = topics.filter((topic) => topic.probability === "Høy").map((topic) => `
    <article class="priority-card ${topic.probability.toLowerCase()}">
      <div>
        <span>${topic.probability}</span>
        <h3>${topic.title}</h3>
      </div>
      <p>${topic.why}</p>
      <p><strong>Typisk oppgave:</strong> ${topic.exam}</p>
    </article>
  `).join("");
}

function renderWeekPlan() {
  $("#weekPlan").innerHTML = weekPlan.map(([day, task]) => `
    <div class="plan-row"><strong>${day}</strong><span>${task}</span></div>
  `).join("");
}

function renderRubric() {
  $("#rubric").innerHTML = rubric.map(([title, text]) => `
    <article class="rubric-item"><h3>${title}</h3><p>${text}</p></article>
  `).join("");
}

function renderTopics(filter = "") {
  const query = filter.trim().toLowerCase();
  $("#topicGrid").innerHTML = topics
    .filter((topic) => [topic.title, topic.source, topic.why, topic.exam, ...topic.links].join(" ").toLowerCase().includes(query))
    .map((topic) => {
      const status = state.topicStatus[topic.title] || "";
      const label = status === "kan" ? "Kan" : status === "halvveis" ? "Kan sånn halvveis" : status === "kanikke" ? "Kan ikke" : "Ikke vurdert";
      return `
      <article class="topic-card ${status ? `status-${status}` : ""}">
        <div class="card-head">
          <h3>${topic.title}</h3>
          <span class="probability">${topic.probability}</span>
        </div>
        <p class="status-label"><strong>Status:</strong> ${label}</p>
        <p><strong>Kilde:</strong> ${topic.source}</p>
        <p>${topic.why}</p>
        <p><span class="risk">Mulig oppgave:</span> ${topic.exam}</p>
        <div class="tag-row">${topic.links.map((link) => `<span class="tag">${link}</span>`).join("")}</div>
        <div class="status-actions" aria-label="Marker kunnskapsnivå">
          <button type="button" class="status-button can ${status === "kan" ? "active" : ""}" data-status-topic="${topic.title}" data-status="kan">Kan</button>
          <button type="button" class="status-button partial ${status === "halvveis" ? "active" : ""}" data-status-topic="${topic.title}" data-status="halvveis">Kan sånn halvveis</button>
          <button type="button" class="status-button cannot ${status === "kanikke" ? "active" : ""}" data-status-topic="${topic.title}" data-status="kanikke">Kan ikke</button>
        </div>
      </article>
    `;
    }).join("");
}

function renderComparisons() {
  $("#compareGrid").innerHTML = comparisons.map(([left, right, leftText, rightText, use]) => `
    <article class="compare-card">
      <div class="compare-cols">
        <div><h3>${left}</h3><p>${leftText}</p></div>
        <div><h3>${right}</h3><p>${rightText}</p></div>
      </div>
      <p><strong>Eksamensbruk:</strong> ${use}</p>
    </article>
  `).join("");
}

function renderQuestion() {
  const bank = state.mode === "mc" ? mcQuestions : shortQuestions;
  const item = bank[state.currentQuestion % bank.length];
  $("#questionTag").textContent = item.tag;
  $("#questionText").textContent = item.q;
  $("#resultBox").textContent = "";
  $("#answerArea").innerHTML = "";

  if (state.mode === "mc") {
    const prepared = prepareQuestion(item);
    prepared.shuffledOptions.forEach((option) => {
      const button = document.createElement("button");
      button.className = "answer-option";
      button.type = "button";
      button.textContent = option.text;
      button.addEventListener("click", () => {
        $$(".answer-option").forEach((btn) => btn.disabled = true);
        button.classList.add(option.correct ? "correct" : "wrong");
        [...$("#answerArea").children].forEach((child, childIndex) => {
          if (prepared.shuffledOptions[childIndex].correct) child.classList.add("correct");
        });
        if (!option.correct) markWeak(item.topic);
        $("#resultBox").textContent = option.correct ? item.feedback : `Ikke helt. ${item.feedback}`;
      });
      $("#answerArea").appendChild(button);
    });
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.rows = 7;
  textarea.placeholder = "Svar på maks 100 ord. Definisjon + forklaring + eksempel + analytisk relevans.";
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Få sensorfeedback";
  button.addEventListener("click", () => {
    const feedback = assessShortAnswer(textarea.value, item);
    if (feedback.score < 3) markWeak(item.topic);
    $("#resultBox").innerHTML = feedback.html;
  });
  $("#answerArea").append(textarea, button);
}

function assessShortAnswer(text, item) {
  const lower = text.toLowerCase();
  const words = countWords(text);
  const hits = item.keywords.filter((word) => lower.includes(word)).length;
  const hasExample = /eksempel|for eksempel|norge|kommune|staten|vaksine|utdanning|nav|helse/i.test(text);
  const hasAnalysis = /fordi|derfor|viser|forklarer|konsekvens|innebærer|påvirker/i.test(text);
  let score = hits + (hasExample ? 1 : 0) + (hasAnalysis ? 1 : 0) - (words > 100 ? 1 : 0);
  score = Math.max(0, Math.min(5, score));
  const level = score >= 4 ? "Sterkt kortsvar" : score >= 3 ? "Nesten eksamensklart" : "Må strammes inn";
  return {
    score,
    html: `<strong>${level}</strong><br>Ord: ${words}/100. Treffer ${hits}/${item.keywords.length} nøkkelord. ${hasExample ? "Har eksempel." : "Mangler tydelig eksempel."} ${hasAnalysis ? "Har analytisk kobling." : "Mangler hvorfor dette er viktig."}`
  };
}

function renderEssays() {
  $("#essayList").innerHTML = essays.map((essay, index) => `
    <button type="button" class="essay-choice ${index === state.currentEssay ? "active" : ""}" data-essay="${index}">${essay.title}</button>
  `).join("");
  $$(".essay-choice").forEach((button) => button.addEventListener("click", () => {
    state.currentEssay = Number(button.dataset.essay);
    renderEssays();
    renderEssayWorkspace();
  }));
}

function renderEssayWorkspace() {
  const essay = essays[state.currentEssay];
  $("#essayTitle").textContent = essay.title;
  $("#essayPrompt").textContent = essay.prompt;
  $("#outlineBox").placeholder = essay.outline;
  $("#outlineFeedback").textContent = "";
}

function scoreCurrentOutline() {
  const text = $("#outlineBox").value.toLowerCase();
  const words = countWords(text);
  const checks = [
    ["definisjon", /definer|definisjon|begrep/],
    ["teori", /teori|perspektiv|modell|typologi/],
    ["sammenligning", /sammenlign|derimot|mens|til forskjell/],
    ["eksempel", /eksempel|norge|kommune|staten|nav|helse|utdanning/],
    ["drøfting", /drøft|fordel|ulempe|svakhet|styrke|på den andre siden/],
    ["konklusjon", /konklusjon|vurdering|samlet|derfor/]
  ];
  const hits = checks.filter(([, regex]) => regex.test(text)).map(([label]) => label);
  const level = hits.length >= 5 && words >= 80 ? "Sterk disposisjon" : hits.length >= 3 ? "Lovende, men bygg ut drøftingen" : "For tynn til essay";
  $("#outlineFeedback").innerHTML = `<strong>${level}</strong><br>Du treffer ${hits.length}/6 sjekkpunkter: ${hits.join(", ") || "ingen tydelige"}. Sensor vil se definisjon, teori, sammenligning, eksempel, drøfting og konklusjon.`;
}

function buildExam() {
  const selectedMc = sample(mcQuestions, 20).map(prepareQuestion);
  const selectedShort = sample(shortQuestions, 6);
  const selectedEssays = sample(essays, 2);
  state.exam = { started: Date.now(), mc: selectedMc, short: selectedShort, essays: selectedEssays };
  $("#examPaper").innerHTML = `
    <section class="exam-section"><h3>Del 1: Flervalg</h3>${selectedMc.map((q, i) => `
      <fieldset class="exam-question" data-mc="${i}">
        <legend>${i + 1}. ${q.q}</legend>
        ${q.shuffledOptions.map((option, j) => `<label class="exam-option" data-option="${j}"><input type="radio" name="mc-${i}" value="${j}"> <span>${option.text}</span></label>`).join("")}
      </fieldset>
    `).join("")}</section>
    <section class="exam-section"><h3>Del 2: Kortsvar</h3>${selectedShort.map((q, i) => `
      <label class="exam-question">${i + 1}. ${q.q}<textarea rows="5" data-short="${i}" placeholder="Maks 100 ord"></textarea></label>
    `).join("")}</section>
    <section class="exam-section"><h3>Del 3: Essay</h3>
      <p>Velg én av to oppgaver.</p>
      ${selectedEssays.map((essay, i) => `<label><input type="radio" name="essay-choice" value="${i}"> ${essay.prompt}</label>`).join("")}
      <textarea rows="12" id="examEssayText" placeholder="Skriv essay eller disposisjon her"></textarea>
    </section>
    <div class="result" id="examResult"></div>
  `;
  updateExamProgress();
  startTimer();
}

function startTimer() {
  clearInterval(state.timer);
  state.timer = setInterval(() => {
    const elapsed = Math.floor((Date.now() - state.exam.started) / 1000);
    const remaining = Math.max(0, 5 * 60 * 60 - elapsed);
    const h = String(Math.floor(remaining / 3600)).padStart(2, "0");
    const m = String(Math.floor((remaining % 3600) / 60)).padStart(2, "0");
    const s = String(remaining % 60).padStart(2, "0");
    $("#examTimer").textContent = `${h}:${m}:${s}`;
  }, 1000);
}

function updateExamProgress() {
  if (!state.exam) return;
  $("#examProgress").textContent = "Prøven er i gang. Lever når du vil se resultat og repetisjonstemaer.";
}

function finishExam() {
  if (!state.exam) {
    $("#examProgress").textContent = "Start prøven først.";
    return;
  }
  clearInterval(state.timer);
  let correct = 0;
  state.exam.mc.forEach((q, i) => {
    const chosen = document.querySelector(`input[name="mc-${i}"]:checked`);
    const fieldset = document.querySelector(`[data-mc="${i}"]`);
    fieldset.querySelectorAll(".exam-option").forEach((label, optionIndex) => {
      label.classList.remove("correct-option", "wrong-option", "missed-option");
      if (q.shuffledOptions[optionIndex]?.correct) label.classList.add("correct-option");
    });
    if (chosen && q.shuffledOptions[Number(chosen.value)]?.correct) {
      correct += 1;
      fieldset.classList.add("correct");
    } else {
      fieldset.classList.add("wrong");
      if (chosen) {
        fieldset.querySelector(`[data-option="${chosen.value}"]`)?.classList.add("wrong-option");
      } else {
        fieldset.classList.add("missed-option");
      }
      markWeak(q.topic);
    }
  });
  const shortFeedback = state.exam.short.map((q, i) => assessShortAnswer(document.querySelector(`[data-short="${i}"]`).value, q));
  shortFeedback.forEach((feedback, i) => {
    if (feedback.score < 3) markWeak(state.exam.short[i].topic);
  });
  const essayText = $("#examEssayText").value;
  const essayWords = countWords(essayText);
  const essaySignals = ["teori", "perspektiv", "eksempel", "drøft", "vurdering", "konklusjon"].filter((word) => essayText.toLowerCase().includes(word)).length;
  $("#examResult").innerHTML = `
    <strong>Resultat</strong><br>
    Flervalg: ${correct}/20 riktig.<br>
    Kortsvar: ${shortFeedback.map((f) => f.score).join(", ")} av 5 i sensorfilteret.<br>
    Essay: ${essayWords} ord og ${essaySignals}/6 signaler for drøftende struktur.<br>
    Repetisjonslisten er oppdatert med temaer der du bommet eller svarte tynt.
  `;
  $("#examProgress").textContent = `Levert: ${correct}/20 flervalg riktig.`;
}

function renderWeakList() {
  const statusEntries = topics
    .filter((topic) => ["kanikke", "halvveis"].includes(state.topicStatus[topic.title]))
    .sort((a, b) => {
      const order = { kanikke: 0, halvveis: 1 };
      return order[state.topicStatus[a.title]] - order[state.topicStatus[b.title]];
    });
  const weakEntries = Object.entries(state.weak)
    .filter(([topic]) => !statusEntries.some((item) => item.title === topic))
    .sort((a, b) => b[1] - a[1]);

  if (!statusEntries.length && !weakEntries.length) {
    $("#weakList").innerHTML = "<p>Ingen røde eller gule temaer ennå. Marker temaer under Temaer-fanen, eller svar på oppgaver.</p>";
    return;
  }

  $("#weakList").innerHTML = `
    ${statusEntries.map((topic) => {
      const status = state.topicStatus[topic.title] === "kanikke" ? "Kan ikke" : "Kan sånn halvveis";
      const action = state.topicStatus[topic.title] === "kanikke" ? "Les kilden først, skriv ett kortsvar, og ta 3 flervalg om temaet." : "Repeter sammenligningskort og skriv en kort disposisjon.";
      return `<div class="recommend-row ${state.topicStatus[topic.title]}">
        <strong>${topic.title}</strong>
        <span>${status}</span>
        <p><b>Les her:</b> ${topic.source}</p>
        <p><b>Gjør dette:</b> ${action}</p>
        <button type="button" data-jump="practice">Øv på oppgaver</button>
      </div>`;
    }).join("")}
    ${weakEntries.map(([topic, count]) => `<div class="weak-row"><strong>${topic}</strong><span>${count} feil/svake svar</span></div>`).join("")}
  `;
}

function renderPracticeStats() {
  const total = Object.values(state.weak).reduce((sum, value) => sum + value, 0);
  const red = Object.values(state.topicStatus).filter((status) => status === "kanikke").length;
  const yellow = Object.values(state.topicStatus).filter((status) => status === "halvveis").length;
  $("#practiceStats").textContent = total || red || yellow
    ? `${red} røde temaer, ${yellow} gule temaer og ${total} feil/svake svar er registrert.`
    : "Ingen repetisjonstreff ennå.";
}

function renderSourceMap() {
  $("#sourceMap").innerHTML = topics.map((topic) => `
    <div class="source-row"><strong>${topic.title}</strong><span>${topic.source}</span></div>
  `).join("");
}

function bindEvents() {
  $$(".tab").forEach((tab) => tab.addEventListener("click", () => setView(tab.dataset.view)));
  $$("[data-jump]").forEach((button) => button.addEventListener("click", () => setView(button.dataset.jump)));
  $("#topicSearch").addEventListener("input", (event) => renderTopics(event.target.value));
  $("#topicGrid").addEventListener("click", (event) => {
    const button = event.target.closest("[data-status-topic]");
    if (!button) return;
    setTopicStatus(button.dataset.statusTopic, button.dataset.status);
  });
  $("#weakList").addEventListener("click", (event) => {
    const button = event.target.closest("[data-jump]");
    if (!button) return;
    setView(button.dataset.jump);
  });
  $("#newQuestion").addEventListener("click", () => {
    const bank = state.mode === "mc" ? mcQuestions : shortQuestions;
    state.currentQuestion = Math.floor(Math.random() * bank.length);
    renderQuestion();
  });
  $$(".mode").forEach((button) => button.addEventListener("click", () => {
    $$(".mode").forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    state.mode = button.dataset.mode;
    const bank = state.mode === "mc" ? mcQuestions : shortQuestions;
    state.currentQuestion = Math.floor(Math.random() * bank.length);
    renderQuestion();
  }));
  $("#copyOutline").addEventListener("click", () => {
    $("#outlineBox").value = essays[state.currentEssay].outline;
    $("#wordCount").textContent = `${countWords($("#outlineBox").value)} ord`;
    $("#outlineFeedback").textContent = "Malen er lagt inn. Gjør den til din egen ved å legge til eksempel og vurdering.";
  });
  $("#scoreOutline").addEventListener("click", scoreCurrentOutline);
  $("#outlineBox").addEventListener("input", () => {
    $("#wordCount").textContent = `${countWords($("#outlineBox").value)} ord`;
  });
  $("#startExam").addEventListener("click", buildExam);
  $("#finishExam").addEventListener("click", finishExam);
  $("#clearWeak").addEventListener("click", () => {
    state.weak = {};
    state.topicStatus = {};
    writeStoredStatus(state.topicStatus);
    renderTopics($("#topicSearch")?.value || "");
    saveWeak();
  });
}

function init() {
  state.currentQuestion = Math.floor(Math.random() * mcQuestions.length);
  renderPriorityDashboard();
  renderWeekPlan();
  renderRubric();
  renderTopics();
  renderComparisons();
  renderQuestion();
  renderEssays();
  renderEssayWorkspace();
  renderWeakList();
  renderPracticeStats();
  renderSourceMap();
  bindEvents();
}

init();
