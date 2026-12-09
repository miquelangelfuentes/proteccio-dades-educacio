/* Definicions de consulta elaborades a partir de les fonts normatives; no són citacions literals. */
const termesAmpliats = [
  [
    "Accés no autoritzat",
    "Consulta, obtenció o ús de dades per una persona que no disposa dels permisos o de l’habilitació corresponents.",
    "SEG-03"
  ],
  [
    "Acte jurídic d’encàrrec",
    "Contracte o altre acte jurídic vinculant que regula el tractament per compte del responsable, d’acord amb l’article 28 del RGPD.",
    "BAS-08"
  ],
  [
    "Activitat de tractament",
    "Conjunt d’operacions amb dades personals que respon a una finalitat determinada.",
    "BAS-10"
  ],
  [
    "Afectació dels drets fonamentals",
    "Conseqüències que un tractament o l’ús d’un sistema d’IA pot tenir sobre els drets de les persones.",
    "IA-05"
  ],
  [
    "Avaluació d’impacte sobre els drets fonamentals (AIDF)",
    "Avaluació prevista a l’article 27 del Reglament d’IA per als responsables del desplegament i els sistemes d’alt risc inclosos en el seu àmbit d’aplicació.",
    "IA-05"
  ],
  [
    "Autoritat de control",
    "Autoritat pública independent que supervisa l’aplicació de la normativa de protecció de dades. A Catalunya, la competència de l’APDCAT o l’AEPD depèn de l’entitat i del tractament.",
    "BAS-07"
  ],
  [
    "Autorització del responsable",
    "Decisió del responsable que permet un tractament o ús d’una eina en unes condicions determinades. No equival al consentiment de la persona interessada ni substitueix la base jurídica.",
    "DIG-07"
  ],
  [
    "Autenticació",
    "Comprovació de la identitat d’una persona o sistema abans de permetre l’accés a un recurs.",
    "SEG-03"
  ],
  [
    "Biometria",
    "Tractament tècnic de característiques físiques, fisiològiques o conductuals. Quan les dades resultants permeten o confirmen la identificació unívoca, són dades biomètriques en el sentit del RGPD.",
    "REC-08"
  ],
  [
    "Canal institucional",
    "Mitjà de comunicació o de treball establert pel centre o l’Administració competent amb les condicions d’accés i ús corresponents.",
    "DIG-16"
  ],
  [
    "Comunicació de dades",
    "Operació que permet a un destinatari conèixer o rebre dades personals. Cal examinar-ne la finalitat, el destinatari i la base jurídica aplicable.",
    "BAS-04"
  ],
  [
    "Confidencialitat",
    "Propietat que permet garantir que les dades només són accessibles a persones o sistemes autoritzats. També és un deure del personal que les tracta.",
    "BAS-12"
  ],
  [
    "Consentiment explícit",
    "Consentiment manifestat de manera expressa, exigit en determinats supòsits del RGPD, com algunes excepcions al tractament de categories especials.",
    "REC-06"
  ],
  [
    "Conservació de dades",
    "Manteniment de les dades durant el temps necessari per a la finalitat del tractament, tenint en compte les obligacions legals aplicables.",
    "BAS-12"
  ],
  [
    "Consulta prèvia",
    "Consulta a l’autoritat de control abans d’un tractament quan l’avaluació d’impacte indica un risc alt que les mesures previstes no poden reduir prou, segons l’article 36 del RGPD.",
    "SEG-05"
  ],
  [
    "Control d’accés",
    "Mesures que limiten quines persones poden consultar, modificar o utilitzar determinada informació.",
    "SEG-03"
  ],
  [
    "Corresponsabilitat",
    "Situació en què dos o més responsables determinen conjuntament les finalitats i els mitjans d’un tractament, segons l’article 26 del RGPD.",
    "BAS-08"
  ],
  [
    "Dada biomètrica",
    "Dada personal obtinguda mitjançant un tractament tècnic específic de característiques físiques, fisiològiques o conductuals que permeten o confirmen la identificació unívoca d’una persona.",
    "REC-08"
  ],
  [
    "Dada de salut",
    "Dada personal relativa a la salut física o mental, inclosa la prestació de serveis sanitaris, que revela informació sobre l’estat de salut.",
    "REC-06"
  ],
  [
    "Dada personal",
    "Informació relativa a una persona física identificada o identificable, directament o indirectament.",
    "BAS-01"
  ],
  [
    "Dades agregades",
    "Dades agrupades per resumir característiques d’un conjunt. Cal valorar si els resultats permeten identificar alguna persona, especialment en grups petits.",
    "REC-09"
  ],
  [
    "Decisió automatitzada",
    "Decisió basada en un tractament automatitzat. L’article 22 del RGPD regula especialment les decisions basades únicament en aquest tractament que produeixen efectes jurídics o similars significatius.",
    "DRE-09"
  ],
  [
    "Decisió d’adequació",
    "Decisió de la Comissió Europea que reconeix un nivell de protecció adequat en un tercer país, territori, sector o organització internacional.",
    "DIG-09"
  ],
  [
    "Deure d’informació",
    "Obligació de facilitar a les persones interessades la informació exigida pels articles 13 o 14 del RGPD, segons com s’hagin obtingut les dades.",
    "BAS-11"
  ],
  [
    "Disponibilitat",
    "Propietat que permet que les persones autoritzades puguin accedir a les dades i als sistemes quan els necessiten.",
    "SEG-03"
  ],
  [
    "Dret a la limitació del tractament",
    "Dret a restringir el tractament en els supòsits de l’article 18 del RGPD, amb les condicions i excepcions que estableix.",
    "DRE-08"
  ],
  [
    "Dret a la portabilitat",
    "Dret, en determinades condicions, a rebre les dades facilitades en un format estructurat, d’ús comú i lectura mecànica, i a transmetre-les a un altre responsable.",
    "DRE-08"
  ],
  [
    "Dret d’accés",
    "Dret a saber si es tracten dades personals pròpies i, si escau, a accedir-hi i obtenir la informació i la còpia previstes a l’article 15 del RGPD.",
    "DRE-05"
  ],
  [
    "Dret d’oposició",
    "Dret a oposar-se a determinats tractaments en les condicions de l’article 21 del RGPD.",
    "DRE-08"
  ],
  [
    "Dret de rectificació",
    "Dret a corregir dades personals inexactes i completar les que siguin incompletes.",
    "DRE-06"
  ],
  [
    "Dret de supressió",
    "Dret a obtenir l’eliminació de dades personals en els supòsits de l’article 17 del RGPD, subjecte a les excepcions que estableix.",
    "DRE-07"
  ],
  [
    "Dret a la pròpia imatge",
    "Dret fonamental que protegeix la imatge de la persona. Té un règim jurídic propi i pot concórrer amb la protecció de dades.",
    "IMG-07"
  ],
  [
    "Elaboració de perfils",
    "Tractament automatitzat de dades personals que avalua aspectes d’una persona, com el rendiment, les preferències o el comportament.",
    "SEG-05"
  ],
  [
    "Esquema Nacional de Seguretat (ENS)",
    "Marc de principis i requisits de seguretat aplicable als sistemes inclosos en l’àmbit del Reial decret 311/2022.",
    "SEG-06"
  ],
  [
    "Exactitud",
    "Principi segons el qual les dades personals han de ser exactes i, quan calgui, estar actualitzades.",
    "BAS-12"
  ],
  [
    "Exercici de poders públics",
    "Base jurídica prevista a l’article 6.1.e del RGPD quan el tractament és necessari per exercir poders públics conferits al responsable i té l’empara normativa corresponent.",
    "BAS-05"
  ],
  [
    "Finalitat del tractament",
    "Propòsit determinat, explícit i legítim per al qual es tracten les dades personals.",
    "BAS-05"
  ],
  [
    "Garanties adequades de transferència",
    "Mecanismes de l’article 46 del RGPD que poden emparar transferències internacionals en absència d’una decisió d’adequació, amb drets exigibles i vies de recurs efectives.",
    "DIG-09"
  ],
  [
    "Identificació indirecta",
    "Possibilitat de determinar la identitat d’una persona combinant dades o utilitzant altres informacions raonablement accessibles.",
    "BAS-01"
  ],
  [
    "Integritat",
    "Propietat que protegeix les dades contra alteracions o destruccions no autoritzades.",
    "SEG-03"
  ],
  [
    "Interès superior del menor",
    "Principi que exigeix tenir en compte de manera primordial els drets i interessos dels infants en les decisions que els afecten.",
    "IMG-08"
  ],
  [
    "Interès vital",
    "Base jurídica de l’article 6.1.d del RGPD quan el tractament és necessari per protegir interessos vitals de la persona interessada o d’una altra persona física.",
    "REC-06"
  ],
  [
    "Interès legítim",
    "Base jurídica de l’article 6.1.f del RGPD, sotmesa a necessitat i ponderació dels drets i interessos de les persones. No s’aplica a les autoritats públiques quan exerceixen les seves funcions.",
    "BAS-05"
  ],
  [
    "Licitud",
    "Principi que exigeix que el tractament tingui una base jurídica vàlida i compleixi les condicions normatives aplicables.",
    "BAS-05"
  ],
  [
    "Limitació de la finalitat",
    "Principi que exigeix recollir dades per a finalitats determinades, explícites i legítimes i evitar usos posteriors incompatibles.",
    "BAS-05"
  ],
  [
    "Missió d’interès públic",
    "Base jurídica de l’article 6.1.e del RGPD per a tractaments necessaris per complir una missió d’interès públic que disposi de l’empara normativa corresponent.",
    "BAS-05"
  ],
  [
    "Notificació d’una bretxa",
    "Comunicació del responsable a l’autoritat competent, sense dilació indeguda i, si és possible, en un màxim de 72 hores des que en té constància, llevat que sigui improbable que comporti risc per als drets i les llibertats.",
    "SEG-07"
  ],
  [
    "Persona interessada",
    "Persona física a la qual es refereixen les dades personals tractades.",
    "BAS-01"
  ],
  [
    "Potestat parental",
    "Conjunt de drets i deures que corresponen als progenitors respecte dels fills menors d’acord amb la normativa civil aplicable.",
    "ACC-14"
  ],
  [
    "Protecció de dades des del disseny",
    "Incorporació de mesures de protecció de dades en determinar els mitjans del tractament i durant el seu desenvolupament, d’acord amb l’article 25 del RGPD.",
    "DIG-10"
  ],
  [
    "Protecció de dades per defecte",
    "Aplicació de mesures perquè, per defecte, només es tractin les dades necessàries per a cada finalitat específica.",
    "DIG-10"
  ],
  [
    "Registre d’activitats de tractament (RAT)",
    "Registre que documenta les activitats de tractament i la informació exigida per l’article 30 del RGPD.",
    "BAS-10"
  ],
  [
    "Reidentificació",
    "Procés pel qual una persona torna a ser identificada a partir de dades aparentment anònimes o pseudonimitzades i d’informació addicional.",
    "IA-06"
  ],
  [
    "Responsabilitat proactiva",
    "Obligació del responsable de complir els principis del RGPD i poder demostrar aquest compliment.",
    "BAS-12"
  ],
  [
    "Risc alt",
    "Nivell de risc per als drets i llibertats que pot activar obligacions específiques, com l’avaluació d’impacte o la comunicació d’una bretxa a les persones afectades.",
    "SEG-05"
  ],
  [
    "Servei addicional",
    "Funcionalitat d’una plataforma que va més enllà dels serveis vinculats a la funció educativa i que pot requerir una valoració separada de les finalitats i les garanties.",
    "DIG-08"
  ],
  [
    "Sistema d’IA d’alt risc",
    "Sistema classificat com a tal segons l’article 6 del Reglament d’IA, inclosos determinats usos educatius de l’annex III i amb les condicions i excepcions de la norma.",
    "IA-05"
  ],
  [
    "Subencarregat del tractament",
    "Altre encarregat a qui el primer encarregat recorre per executar activitats de tractament per compte del responsable, amb l’autorització i les garanties de l’article 28 del RGPD.",
    "SEG-04"
  ],
  [
    "Supervisió humana efectiva",
    "Intervenció de persones amb competència i capacitat per entendre, revisar i, quan correspongui, corregir o descartar els resultats d’un sistema automatitzat.",
    "IA-07"
  ],
  [
    "Tractament de dades",
    "Operació o conjunt d’operacions efectuades sobre dades personals, per mitjans automatitzats o no, en els termes del RGPD.",
    "BAS-06"
  ],
  [
    "Transparència",
    "Principi que exigeix que la informació sobre el tractament sigui accessible, comprensible i facilitada d’acord amb la normativa.",
    "BAS-11"
  ],
  [
    "Xifratge",
    "Transformació de la informació mitjançant tècniques criptogràfiques per impedir-ne la lectura a qui no disposi de les claus o els mitjans autoritzats.",
    "SEG-03"
  ]
];
