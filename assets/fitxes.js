const fitxes = [
  {
    "id": "BAS-01",
    "tema": "base",
    "cap": "II",
    "inici": 7,
    "fi": 9,
    "nom": "Què és una dada personal?",
    "resum": "Una dada és personal si identifica una persona o permet identificar-la, també quan es combina amb altra informació. Un codi reversible continua sent una dada personal.",
    "pas": "Reviseu si una foto, un àudio, un codi o un conjunt de detalls permeten identificar algú en el context del centre.",
    "matisos": [
      "Identificació indirecta: una inicial, el grup i una circumstància poc habitual poden identificar un infant en una classe petita. També cal valorar el que saben les persones que rebran la informació.",
      "Pseudonimitzar és substituir l’identificador i separar la informació que permet recuperar-lo. L’RGPD continua aplicant-s’hi. Per parlar d’anonimització, cal valorar si la reidentificació és raonablement possible, també a partir del context."
    ],
    "exemple": "Una llista de notes amb números d’ordre continua contenint dades personals si el centre pot relacionar els números amb l’alumnat."
  },
  {
    "id": "BAS-02",
    "tema": "base",
    "cap": "II",
    "inici": 7,
    "fi": 9,
    "nom": "Dades sensibles i categories especials",
    "resum": "Les dades de salut i les biomètriques destinades a identificar unívocament una persona, entre d’altres, tenen una protecció reforçada. Les dades familiars o econòmiques mereixen cautela encara que no siguin categories especials.",
    "pas": "Abans de recollir dades de salut, confirmeu la finalitat, la base aplicable i la condició de l’article 9 de l’RGPD. Limiteu-ne l’accés a qui en té necessitat.",
    "matisos": [
      "El diagnòstic d’un infant i una instrucció que revela una al·lèrgia són dades de salut. Compartir la instrucció amb qui atén l’infant i donar accés general a l’informe clínic tenen abasts diferents.",
      "Per tractar categories especials cal una base de l’article 6 i una condició de l’article 9 de l’RGPD. Una fotografia o una veu, pel sol fet de ser-ho, no són dades biomètriques de categoria especial. Ho poden ser quan es tracten tècnicament per identificar una persona de manera unívoca."
    ],
    "exemple": "El personal de menjador que ha d’actuar davant una reacció pot necessitar el protocol i la informació pertinent, amb un accés més limitat que el de qui gestiona l’expedient."
  },
  {
    "id": "BAS-03",
    "tema": "base",
    "cap": "II",
    "inici": 9,
    "fi": 16,
    "nom": "Qui decideix i qui assessora?",
    "resum": "La persona responsable del tractament decideix per a què i com es tracten les dades. L’encarregada actua seguint instruccions documentades. El delegat o delegada de protecció de dades (DPD) assessora i supervisa.",
    "pas": "Identifiqueu el responsable en la informació de privadesa del tractament i utilitzeu el contacte del DPD del vostre centre o titularitat.",
    "matisos": [
      "El responsable decideix la finalitat i els mitjans essencials, i ha de poder demostrar que el tractament és conforme. El proveïdor encarregat ha de seguir les seves instruccions. Si utilitza dades per a finalitats pròpies, cal examinar aquest altre rol.",
      "El DPD assessora i supervisa. La decisió sobre el tractament i la responsabilitat de justificar-lo corresponen al responsable. La figura de benestar i protecció de l’alumnat té funcions diferents i participa quan escau segons el protocol."
    ],
    "exemple": "Abans de desplegar una aplicació nova, identifiqueu qui té competència per autoritzar-la i a qui s’ha de trametre la documentació del proveïdor."
  },
  {
    "id": "BAS-04",
    "tema": "base",
    "cap": "II",
    "inici": 16,
    "fi": 19,
    "nom": "Comunicacions, transferències i registre",
    "resum": "Comunicar dades a un altre responsable i donar accés a un proveïdor encarregat són operacions diferents. Un accés des de fora de l’Espai Econòmic Europeu pot requerir les garanties de transferència de l’RGPD.",
    "pas": "Documenteu la finalitat, els destinataris, les transferències previstes i el termini de conservació al registre que correspongui.",
    "matisos": [
      "Abans de comunicar dades, identifiqueu qui les rep i per a què les vol. Quan el receptor actua per compte del responsable, comproveu si cal un contracte d’encàrrec. Si decideix una finalitat pròpia, cal analitzar la comunicació entre responsables.",
      "La ubicació anunciada dels servidors no resol per si sola la qüestió de les transferències. Comproveu també des d’on s’hi accedeix i què fan els subencarregats."
    ],
    "exemple": "En un servei extern de suport tècnic, reviseu qui pot llegir les incidències i si el proveïdor pot accedir als fitxers adjunts des de fora de l’Espai Econòmic Europeu."
  },
  {
    "id": "BAS-05",
    "tema": "base",
    "cap": "III",
    "inici": 20,
    "fi": 26,
    "nom": "Base jurídica, consentiment i minimització",
    "resum": "La base jurídica depèn de la finalitat. La funció educativa pot emparar tractaments necessaris segons el marc aplicable. Quan la base és el consentiment, ha de ser lliure, específic, informat i revocable.",
    "pas": "Separeu la matrícula d’usos opcionals com la difusió pública d’imatges. Demaneu les dades necessàries per a cada finalitat i informeu del temps de conservació.",
    "matisos": [
      "Els tractaments necessaris per complir la funció educativa poden tenir una base diferent del consentiment. Convé identificar quina base s’aplica a cada ús i explicar-la en la informació de privadesa.",
      "Si el consentiment és la base, la negativa o la retirada han de ser possibles. L’edat per consentir el tractament no resol per si sola els requisits del dret a la pròpia imatge ni les condicions d’accés a l’eina."
    ],
    "exemple": "Separeu el registre d’assistència de l’autorització per publicar fotografies en un canal obert. Reviseu també durant quant temps és necessari mantenir cada registre."
  },
  {
    "id": "SEG-01",
    "tema": "seguretat",
    "cap": "IV",
    "inici": 27,
    "fi": 32,
    "nom": "Seguretat, ENS i avaluació d’impacte",
    "resum": "Les mesures tècniques i organitzatives s’ajusten al risc. L’avaluació d’impacte és prèvia quan el tractament pot comportar un risc alt. L’aplicació de l’ENS s’ha de comprovar segons l’entitat, el sistema i el servei.",
    "pas": "Reviseu els permisos, les còpies de seguretat i les mesures del proveïdor. Demaneu al DPD si cal una avaluació d’impacte abans d’implantar l’eina.",
    "matisos": [
      "Ajusteu les mesures al risc: permisos per funció, revisió d’accessos, còpies recuperables i canals adequats quan la informació és delicada. Incloeu els serveis que operen per compte del centre.",
      "Abans de posar en marxa un tractament susceptible de comportar risc alt, cal fer una avaluació d’impacte relativa a la protecció de dades. Si el risc alt persisteix sense mesures suficients, reviseu amb el DPD si cal consulta prèvia a l’autoritat."
    ],
    "exemple": "En un sistema que monitoritza l’activitat de tot l’alumnat, valoreu qui tindrà accés als registres, durant quant temps i com es podria assolir la finalitat amb menys dades."
  },
  {
    "id": "SEG-02",
    "tema": "seguretat",
    "cap": "IV",
    "inici": 32,
    "fi": 36,
    "nom": "Com actuar davant d’una bretxa?",
    "resum": "Notifiqueu internament l’incident de seguida. El responsable el documenta i, quan hi ha risc per a les persones, el notifica a l’autoritat competent sense dilació indeguda i, si és possible, en 72 hores des que en té constància.",
    "pas": "Conteniu l’incident, conserveu les evidències pels canals habilitats i faciliteu-ne la valoració al responsable. Si és probable un risc alt, valoreu amb el DPD la comunicació a les persones afectades i les excepcions de l’article 34.",
    "matisos": [
      "Una bretxa pot afectar la confidencialitat, la integritat o la disponibilitat de dades. Per exemple, un correu al destinatari equivocat pot ser una bretxa encara que el sistema informàtic funcioni correctament.",
      "El responsable ha de documentar totes les bretxes. Cal notificar l’autoritat competent tret que sigui improbable que hi hagi risc. En cas de risc alt probable, cal comunicar-la a les persones afectades sense dilació indeguda, llevat de les excepcions de l’article 34."
    ],
    "exemple": "Anoteu quan se n’ha tingut constància, què contenia el missatge i a qui ha arribat. Si en demaneu l’eliminació al destinatari equivocat, documenteu també aquesta actuació."
  },
  {
    "id": "REC-01",
    "tema": "recollida",
    "cap": "V",
    "inici": 37,
    "fi": 41,
    "nom": "Matrícula, situació familiar i salut",
    "resum": "La recollida ha d’estar lligada a la finalitat concreta. Per atendre una al·lèrgia poden ser necessàries instruccions d’actuació i accés restringit a determinat personal.",
    "pas": "Reviseu els camps de matrícula i d’activitats. Eviteu demanar informes complets quan una dada concreta permet atendre la necessitat.",
    "matisos": [
      "Distingiu dades imprescindibles per formalitzar la matrícula de dades que només calen per a un servei concret. Confirmeu a quin personal correspon accedir a cada camp.",
      "La informació familiar o sanitària es limita al que serveix per atendre l’alumnat. Si necessiteu una pauta per actuar en una urgència, valoreu si la pauta és suficient sense incorporar altres antecedents mèdics."
    ],
    "exemple": "Davant un canvi de custòdia o de persona autoritzada a recollir un infant, actualitzeu el registre i verifiqueu només la documentació necessària."
  },
  {
    "id": "REC-02",
    "tema": "recollida",
    "cap": "V",
    "inici": 41,
    "fi": 44,
    "nom": "Orientació educativa i biometria",
    "resum": "Els informes d’orientació poden contenir categories especials de dades. Els tractaments biomètrics per identificar alumnat requereixen valorar la prohibició general, les excepcions i les garanties aplicables.",
    "pas": "Per a serveis quotidians com l’accés a un espai, valoreu alternatives menys intrusives. Consulteu el DPD abans de plantejar un sistema biomètric.",
    "matisos": [
      "Els informes psicopedagògics poden contenir informació de salut, familiar i escolar. Doneu accés només a les persones que la necessiten per a la seva funció i distingiu l’informe complet de les orientacions útils per a l’aula.",
      "Si un sistema biomètric identifica persones, l’examen inclou les condicions dels articles 6 i 9, la necessitat i la proporcionalitat. Una alternativa viable menys intrusiva és rellevant en aquesta valoració."
    ],
    "exemple": "Abans de plantejar el control d’accés amb empremta, estudieu si els mecanismes ordinaris d’acreditació o supervisió permeten aconseguir el mateix objectiu."
  },
  {
    "id": "REC-03",
    "tema": "recollida",
    "cap": "V",
    "inici": 44,
    "fi": 48,
    "nom": "Enquestes, informació i recollida a l’aula",
    "resum": "Una enquesta anònima queda fora de l’RGPD si les persones no es poden reidentificar. Les respostes obertes, els identificadors de la plataforma i els grups petits poden revelar identitats.",
    "pas": "Trieu només els camps necessaris. Informeu sobre el tractament quan hi hagi dades personals i utilitzeu el canal de recollida aprovat.",
    "matisos": [
      "Una enquesta sense camp de nom pot continuar recollint dades personals si la plataforma registra l’usuari, l’adreça IP o altres identificadors. Les respostes obertes també poden identificar qui les ha escrit.",
      "Si la recollida tracta dades personals, informeu de la finalitat i de qui les tracta abans de començar. Distingiu una resposta necessària per a una tasca d’una participació voluntària en una consulta."
    ],
    "exemple": "Si voleu conèixer la percepció general d’un grup petit, eviteu creuar curs, edat i altres variables que permetin atribuir una resposta a una única persona."
  },
  {
    "id": "IMG-01",
    "tema": "imatge",
    "cap": "VI",
    "inici": 49,
    "fi": 54,
    "nom": "Fotografies i àudios d’una activitat educativa",
    "resum": "La captació necessària per a una activitat docent i la publicació en un web o xarxa social responen a finalitats diferents. Una activitat docent pot justificar un accés limitat al grup autoritzat.",
    "pas": "Definiu abans qui podrà veure la gravació, amb quina finalitat i durant quant de temps. Eviteu difondre-la des de comptes personals.",
    "matisos": [
      "Distingiu la captació, l’accés intern i la difusió oberta. El fet que es pugui gravar una exposició per fer-ne retorn a l’aula no autoritza automàticament a penjar-la al web del centre.",
      "Si la difusió es basa en el consentiment, delimiteu les finalitats i els canals. Abans de publicar, reviseu també la identificació indirecta, l’àudio i la informació visible al fons."
    ],
    "exemple": "Compartiu un vídeo d’avaluació només amb el grup autoritzat. Si el centre vol divulgar l’activitat, valoreu una fotografia de les mans o del resultat que no permeti identificar ningú."
  },
  {
    "id": "IMG-02",
    "tema": "imatge",
    "cap": "VI",
    "inici": 49,
    "fi": 54,
    "nom": "Famílies que graven festes o reunions",
    "resum": "La captació per a ús estrictament personal o familiar pot estar fora de l’RGPD. La publicació oberta i la gravació de reunions requereixen valorar separadament el context i els drets de les persones.",
    "pas": "Expliqueu les pautes del centre abans de l’acte. Eviteu incloure altres infants en publicacions obertes sense valorar-ne la base i els drets.",
    "matisos": [
      "Una gravació feta per una família dins d’un àmbit exclusivament personal o domèstic es valora diferent d’una publicació oberta. La presència d’altres infants i el canal de difusió canvien l’anàlisi.",
      "En una reunió o tutoria, distingiu la gravació per part d’una persona participant de la seva comunicació posterior. La guia examina situacions concretes i els drets implicats."
    ],
    "exemple": "Comuniqueu les condicions de l’acte abans de començar i indiqueu el canal institucional si el centre ofereix imatges a les famílies."
  },
  {
    "id": "IMG-03",
    "tema": "imatge",
    "cap": "VI",
    "inici": 55,
    "fi": 57,
    "nom": "Videovigilància, control laboral i reunions",
    "resum": "La instal·lació de càmeres i la gravació d’òrgans col·legiats requereixen finalitats definides, necessitat i proporcionalitat. Els espais amb expectatives especials de privadesa exigeixen una valoració reforçada.",
    "pas": "Consulteu la direcció i el DPD abans de gravar. Documenteu la finalitat, el termini de conservació, les persones amb accés i la informació que s’ha de facilitar.",
    "matisos": [
      "Per instal·lar videovigilància, documenteu la necessitat, els espais captats, la informació als afectats i les persones autoritzades. Protegiu els espais de privadesa reforçada i eviteu captacions més àmplies del que cal.",
      "El control laboral i la gravació d’una sessió d’un òrgan col·legiat tenen finalitats pròpies. En el segon cas, reviseu si cal conservar la gravació, qui l’ha de poder consultar i com es protegeix la informació personal tractada."
    ],
    "exemple": "Abans de gravar un consell escolar, definiu si es registra la sessió per redactar l’acta o per una altra finalitat i fixeu qui pot consultar l’enregistrament."
  },
  {
    "id": "ACC-01",
    "tema": "acces",
    "cap": "VII",
    "inici": 58,
    "fi": 61,
    "nom": "Publicació d’admissió, premis i ajuts",
    "resum": "Publiqueu només la informació que exigeixi o empari el procediment i retireu-la quan deixi de ser necessària. Alguns ajuts poden revelar situacions de vulnerabilitat.",
    "pas": "Feu servir el canal i el grau d’identificació que estableixi la convocatòria. Eviteu afegir camps per comoditat.",
    "matisos": [
      "Comproveu quina informació ha de figurar a cada llista i durant quant temps s’ha de poder consultar. Eviteu reutilitzar el mateix grau d’identificació per a procediments amb bases i finalitats diferents.",
      "La guia distingeix l’admissió de la difusió d’ajuts i premis. Si una dada permet inferir una situació de vulnerabilitat, reviseu amb més cura què s’ha de publicar i quin canal preveu la convocatòria."
    ],
    "exemple": "Abans de penjar una llista, comproveu si el procediment exigeix publicació oberta o preveu un espai de consulta restringit."
  },
  {
    "id": "ACC-02",
    "tema": "acces",
    "cap": "VII",
    "inici": 62,
    "fi": 64,
    "nom": "Qualificacions i accés per part de les famílies",
    "resum": "Les qualificacions s’han de facilitar per canals amb accés controlat. L’accés dels progenitors depèn, entre altres factors, de l’edat, la potestat parental i les limitacions judicials aplicables.",
    "pas": "Comproveu la identitat i la legitimació abans de donar accés. Reviseu les resolucions vigents amb el centre si hi ha una separació, restriccions o alumnat major d’edat.",
    "matisos": [
      "Feu arribar les qualificacions individualment per un canal autenticat. La consulta d’una nota no inclou automàticament l’accés a dades de salut, informes interns o dades de tercers presents en un expedient.",
      "En cas de separació, comproveu la potestat parental i les limitacions judicials. La convivència amb un únic progenitor no és per si sola motiu per excloure l’altre. Si l’alumne és major d’edat, valoreu separadament la base per comunicar informació."
    ],
    "exemple": "Quan s’aporta una resolució judicial, reviseu amb el responsable quins accessos afecta abans de canviar els permisos de la plataforma."
  },
  {
    "id": "ACC-03",
    "tema": "acces",
    "cap": "VII",
    "inici": 64,
    "fi": 67,
    "nom": "Comunicacions a altres centres i serveis",
    "resum": "Una sol·licitud de dades de serveis socials, sanitaris, policials, judicials o d’un altre centre s’ha de valorar segons la finalitat, la competència i la base jurídica. En contextos de protecció de la infància hi pot haver deures de comunicació.",
    "pas": "Comproveu el destinatari, documenteu la petició i envieu només les dades necessàries pel canal aprovat. Seguiu els protocols de protecció quan el cas ho requereixi.",
    "matisos": [
      "Distingiu una comunicació obligatòria per norma d’una petició informal. Comproveu la competència del destinatari, la finalitat i les dades que necessita. Una acreditació genèrica no justifica lliurar un expedient complet.",
      "Si hi ha risc o indicis de violència contra un menor, seguiu el protocol de protecció aplicable i els deures de comunicació que corresponguin. Documenteu la decisió i limiteu la informació al que cal comunicar."
    ],
    "exemple": "Davant una petició de serveis socials, verifiqueu la identitat i el canal, i identifiqueu quines dades de la petició són pertinents per al cas."
  },
  {
    "id": "DIG-01",
    "tema": "digital",
    "cap": "VIII",
    "inici": 68,
    "fi": 72,
    "nom": "Plataformes, aplicacions i proveïdors",
    "resum": "El responsable valora la necessitat, les garanties i les condicions del servei abans d’incorporar una plataforma. Si el proveïdor és encarregat, el tractament s’ha de regular pel que disposa l’article 28 de l’RGPD.",
    "pas": "Feu servir els serveis aprovats. Consulteu els usos propis del proveïdor, els subencarregats, les transferències i la supressió de dades en acabar el servei.",
    "matisos": [
      "Abans de l’alta, reviseu quines dades demana el servei, qui hi té accés, quins subencarregats utilitza i què passa amb les dades quan s’acaba el contracte. Comproveu des d’on hi poden accedir els equips de suport.",
      "Si el proveïdor tracta dades per compte del centre, formalitzeu l’encàrrec i comproveu que el contracte cobreix instruccions, seguretat, subencàrrecs i retorn o supressió de la informació. Els usos propis requereixen una anàlisi separada."
    ],
    "exemple": "Abans d’importar una classe sencera, pregunteu si la mateixa activitat es pot fer sense comptes individuals ni recollida d’estadístiques."
  },
  {
    "id": "DIG-02",
    "tema": "digital",
    "cap": "VIII",
    "inici": 73,
    "fi": 76,
    "nom": "Llibres digitals i comptes de l’alumnat",
    "resum": "L’accés a un llibre digital pot comportar identificació, seguiment i tractaments amb finalitats diferents. La justificació de la funció educativa s’ha de valorar per a cada ús.",
    "pas": "Reviseu quins camps demana l’alta, qui pot veure l’activitat de l’alumnat i com es desactiven els comptes.",
    "matisos": [
      "Distingiu l’accés al llibre del registre d’activitat o del seguiment individual que ofereix la plataforma. Reviseu si els comptes requereixen noms complets, correus personals o informació que l’activitat no necessita.",
      "Comproveu qui pot consultar les dades d’ús i quina finalitat declara l’editorial. Quan s’acaba el curs o la llicència, reviseu la baixa dels comptes i la conservació dels resultats."
    ],
    "exemple": "Si l’editorial demana un correu personal per activar una llicència, comproveu si hi ha accés amb un codi o un compte educatiu gestionat pel centre."
  },
  {
    "id": "DIG-03",
    "tema": "digital",
    "cap": "VIII",
    "inici": 77,
    "fi": 78,
    "nom": "Mòbils personals i accés al contingut",
    "resum": "Les normes d’ús del mòbil i el possible accés a fitxers, converses o imatges són qüestions diferents. La retirada temporal d’un dispositiu en aplicació de les normes del centre no és una autorització general per accedir-hi.",
    "pas": "Seguiu les normes d’organització i funcionament del centre. Si hi ha indicis de violència o risc, activeu el protocol aplicable i consulteu les persones responsables.",
    "matisos": [
      "Les normes del centre poden regular quan es fa servir el mòbil i què passa si s’incompleixen. La retirada temporal d’un aparell i l’accés a les seves converses o fitxers són actuacions diferents.",
      "Quan hi ha un indici d’assetjament o risc, canalitzeu-lo pel protocol de protecció i demaneu l’assessorament que correspongui. Eviteu convertir una incidència en una revisió general del dispositiu."
    ],
    "exemple": "Si un infant mostra voluntàriament un missatge preocupant, documenteu el que cal per activar el protocol sense copiar converses alienes al cas."
  },
  {
    "id": "DIG-04",
    "tema": "digital",
    "cap": "VIII",
    "inici": 78,
    "fi": 81,
    "nom": "Web, xarxes socials i missatgeria",
    "resum": "La difusió pública d’imatges identificables o dades escolars s’ha de valorar segons la finalitat, la base jurídica i la necessitat. En missatgeria, els grups poden exposar telèfons i altres dades als membres.",
    "pas": "Prioritzeu canals institucionals i permisos limitats. Si escau consentiment per a la difusió, separeu-lo per finalitat i canal.",
    "matisos": [
      "En un web o xarxa oberta, reviseu quines persones són identificables i qui pot reutilitzar el material. Un espai institucional restringit i una publicació oberta tenen destinataris diferents.",
      "Per a la relació entre docents i famílies, la guia prioritza els canals institucionals. Si es preveu una excepció amb una eina autoritzada, limiteu-la als avisos logístics i eviteu compartir-hi informació acadèmica sensible."
    ],
    "exemple": "Envieu els avisos generals per la plataforma del centre. Reserveu les notes i els informes per als canals amb accés individual."
  },
  {
    "id": "IA-01",
    "tema": "ia",
    "cap": "VIII",
    "inici": 82,
    "fi": 85,
    "nom": "Governança de les eines d’IA",
    "resum": "La incorporació d’IA amb dades personals requereix revisar la finalitat, el rol del proveïdor, les dades necessàries i els riscos. El Reglament d’IA pot afegir requisits segons l’ús.",
    "pas": "Consulteu el DPD i la direcció abans d’implantar l’eina. Comproveu el règim aplicable i si cal una avaluació d’impacte.",
    "matisos": [
      "Descriviu què es vol fer amb l’eina, quines dades necessita i com afecta l’alumnat. Crear material genèric, orientar un itinerari i avaluar aprenentatges són usos amb riscos diferents.",
      "Si el proveïdor actua com a encarregat, delimiteu els usos per contracte i comproveu que les dades no es reutilitzen per a finalitats pròpies com l’entrenament. Reviseu separadament l’AIPD de l’RGPD i, quan pertoqui, l’avaluació de drets fonamentals del Reglament d’IA."
    ],
    "exemple": "Una aprovació per generar exercicis genèrics no cobreix automàticament l’ús de la mateixa eina per valorar redaccions o elaborar perfils."
  },
  {
    "id": "IA-02",
    "tema": "ia",
    "cap": "VIII",
    "inici": 85,
    "fi": 87,
    "nom": "Correcció, qualificacions i dades d’alumnat",
    "resum": "Una eina que ajuda a redactar retorn i un sistema que decideix una qualificació tenen efectes diferents. Una decisió exclusivament automatitzada amb efectes jurídics o similars està subjecta a l’article 22 de l’RGPD.",
    "pas": "Feu servir eines aprovades i, sempre que sigui possible, mostres sense dades personals. Mantingueu una revisió docent efectiva i documenteu com es pot corregir o qüestionar el resultat.",
    "matisos": [
      "Treure el nom acostuma a deixar el treball identificable si es pot relacionar amb l’ordre de lliurament, un codi, la lletra, la veu o el relat d’una experiència personal. Feu servir exemples ficticis quan la finalitat ho permeti.",
      "La guia distingeix la comparació automàtica de respostes tancades de la valoració de respostes obertes. Per a usos d’IA en l’avaluació, l’AEPD indica autorització del responsable, avaluació d’impacte prèvia, informació a alumnat i famílies i supervisió humana efectiva."
    ],
    "exemple": "Si l’eina proposa una nota, el docent ha de poder examinar la resposta i la rúbrica, apartar-se del resultat i justificar la nota final. Si la decisió és només automatitzada i té efectes jurídics o similars, reviseu l’article 22 i les seves garanties."
  },
  {
    "id": "IA-03",
    "tema": "ia",
    "cap": "VIII",
    "inici": 86,
    "fi": 89,
    "nom": "Ús d’IA per part de l’alumnat",
    "resum": "Cal valorar l’edat, les condicions del servei, el tractament de converses i la supervisió. Tenir accés a un tauler docent no justifica per si sol la lectura generalitzada de converses.",
    "pas": "Expliqueu què es desa i qui hi pot accedir. Oferiu una alternativa quan l’activitat es pugui fer sense obrir comptes o sense introduir dades personals.",
    "matisos": [
      "Abans d’autoritzar l’ús, reviseu l’edat mínima del servei, els comptes educatius gestionats, la persistència de converses, els usos del proveïdor i les transferències. La guia desaconsella exigir comptes personals externs com a condició d’una tasca.",
      "La lectura de converses requereix una finalitat legítima, una base adequada i un accés necessari i proporcionat. L’AEPD diferencia les converses de comptes personals de les generades amb una eina del centre. També exigeix valorar per separat els mecanismes d’alerta."
    ],
    "exemple": "Davant una alerta vinculada amb un possible cas d’assetjament, seguiu el circuit de protecció. L’existència d’una alerta no habilita una lectura indiscriminada de les converses del grup."
  },
  {
    "id": "AFA-01",
    "tema": "comunitat",
    "cap": "IX",
    "inici": 90,
    "fi": 91,
    "nom": "Dades de les associacions de famílies",
    "resum": "L’AFA sol actuar com a responsable en les activitats pròpies. La pertinença a la comunitat escolar no dona accés automàtic a les dades del centre.",
    "pas": "Distingiu l’activitat pròpia de l’AFA d’un servei prestat sota instruccions del centre. Informeu les famílies i reviseu el canal i la base abans de compartir llistats o imatges.",
    "matisos": [
      "Quan l’AFA organitza activitats pròpies i decideix com usa les dades, li corresponen les obligacions del responsable. Si actua per compte del centre en un servei concret, cal delimitar les instruccions i valorar l’encàrrec.",
      "Comproveu si passar els correus de totes les famílies és imprescindible per a la finalitat. Un grup de missatgeria pot exposar els telèfons dels participants als altres membres."
    ],
    "exemple": "Abans de compartir la base de dades de matrícula, valoreu si el centre pot enviar un avís per un canal institucional, amb l’encaix que correspongui."
  },
  {
    "id": "DRE-01",
    "tema": "drets",
    "cap": "X",
    "inici": 91,
    "fi": 93,
    "nom": "Dret d’accés a les dades",
    "resum": "Verifiqueu identitat i representació. El responsable ha de respondre, per regla general, en un mes. La pròrroga, si escau, s’ha de comunicar dins del primer mes. L’accés s’ha de compatibilitzar amb els drets d’altres persones.",
    "pas": "Registreu la data de recepció i deriveu la sol·licitud al canal oficial. Reviseu si la còpia inclou dades de tercers.",
    "matisos": [
      "L’accés inclou informació sobre el tractament i una còpia de les dades personals. En preparar-la, reviseu si hi ha informació d’altres persones i com es protegeixen els seus drets.",
      "El termini general és d’un mes des de la recepció. Quan la complexitat o el nombre de sol·licituds ho justifiquen, es pot ampliar fins a dos mesos més. Cal informar de l’ampliació i del motiu dins del primer mes."
    ],
    "exemple": "Si una família demana l’expedient sencer, identifiqueu què correspon a l’alumne i què és informació de tercers abans de preparar la resposta."
  },
  {
    "id": "DRE-02",
    "tema": "drets",
    "cap": "X",
    "inici": 93,
    "fi": 94,
    "nom": "Rectificació i supressió",
    "resum": "El dret de rectificació permet corregir dades inexactes. La supressió està subjecta a requisits i excepcions, com les obligacions legals de conservació.",
    "pas": "Distingiu un error de dades d’una discrepància amb una valoració professional. Reviseu el calendari de conservació abans de suprimir documentació.",
    "matisos": [
      "La rectificació permet esmenar dades inexactes o completar dades incompletes. Una discrepància amb una valoració professional pot requerir la via acadèmica o administrativa corresponent.",
      "La supressió depèn del motiu pel qual es van recollir les dades i de si hi ha un deure legal de conservar-les. La retirada del consentiment s’ha de valorar respecte del tractament que es basava en aquell consentiment."
    ],
    "exemple": "Corregiu una data de contacte inexacta. Si es demana eliminar documentació de l’expedient oficial, comproveu els terminis i les obligacions de conservació."
  },
  {
    "id": "DRE-03",
    "tema": "drets",
    "cap": "X",
    "inici": 94,
    "fi": 95,
    "nom": "Oposició, limitació i portabilitat",
    "resum": "L’oposició i la limitació tenen supòsits específics. La portabilitat s’aplica, entre altres condicions, si el tractament és automatitzat i es basa en el consentiment o el contracte.",
    "pas": "Identifiqueu la base jurídica i el dret exercit. Si hi ha dubtes, consulteu el DPD i deixeu constància de la resposta.",
    "matisos": [
      "L’oposició de l’article 21 depèn de la base del tractament i dels motius plantejats. La limitació restringeix temporalment l’ús en els supòsits de l’article 18, per exemple mentre es verifica l’exactitud de dades impugnades.",
      "La portabilitat afecta dades facilitades per la persona quan es compleixen les condicions de l’article 20. Si la petició es refereix a una decisió exclusivament automatitzada, reviseu l’article 22 i les garanties aplicables."
    ],
    "exemple": "Si una família discrepa d’una dada i en demana la limitació, registreu la petició i distingiu aquesta mesura provisional de la rectificació definitiva."
  },
  {
    "id": "PER-01",
    "tema": "comunitat",
    "cap": "XI",
    "inici": 95,
    "fi": 96,
    "nom": "Personal, pràctiques i deure de confidencialitat",
    "resum": "L’accés del personal i dels estudiants en pràctiques es limita a les seves funcions. La guia també tracta l’acreditació exigible en activitats amb contacte habitual amb menors.",
    "pas": "Doneu permisos ajustats a la tasca i retireu-los quan acabi. Eviteu traslladar dades identificables de l’alumnat a treballs acadèmics personals.",
    "matisos": [
      "Les persones en pràctiques tenen accés a les dades necessàries per a la seva tasca, amb les garanties i instruccions del centre. El deure de confidencialitat continua un cop acabades les pràctiques.",
      "La certificació en activitats amb contacte habitual amb menors té una finalitat pròpia. Reviseu qui en verifica el compliment i quina informació cal conservar segons el procediment aplicable."
    ],
    "exemple": "Per a una memòria universitària, feu servir situacions fictícies o anonimitzades. El fet d’haver observat una classe durant les pràctiques no habilita la reutilització de dades identificables per a aquesta finalitat."
  },
  {
    "id": "ANN-01",
    "tema": "imatge",
    "cap": "Annex I",
    "inici": 97,
    "fi": 100,
    "nom": "Gravacions i criteris jurisprudencials",
    "resum": "L’annex recull criteris i casos que la guia utilitza per explicar el context de les gravacions en l’àmbit escolar.",
    "pas": "Consulteu el cas de partida si hi ha dubtes sobre qui grava, quina finalitat té i si després es comunica o difon el material.",
    "matisos": [
      "Per llegir els casos, distingiu qui participa en la conversa, qui capta l’àudio o la imatge i qui l’acaba rebent. La finalitat de conservar una gravació pot ser diferent de la de publicar-la.",
      "Els criteris jurisprudencials depenen dels fets i dels drets en joc. Quan un cas del centre s’hi assembla, identifiqueu també les diferències abans d’extreure’n una conclusió."
    ],
    "exemple": "Mentre es valora una gravació aportada per una família, distingiu la seva aportació al procediment de la difusió pública del mateix arxiu."
  },
  {
    "id": "ANN-02",
    "tema": "base",
    "cap": "Annexos II i III",
    "inici": 101,
    "fi": 104,
    "nom": "Recursos oficials i marc normatiu",
    "resum": "Els darrers annexos recullen recursos de privadesa i seguretat i les normes de referència de la guia.",
    "pas": "Comenceu per la norma consolidada, les pautes de l’autoritat competent i els protocols vigents del centre.",
    "matisos": [
      "Per resoldre un dubte, localitzeu primer el procés en joc i la data del document. Consulteu la disposició consolidada i les orientacions vigents de l’autoritat competent.",
      "A Catalunya, comproveu també els documents d’organització i gestió de centres i el circuit de privadesa corresponent a la titularitat del centre. El catàleg enllaça aquestes fonts a la pàgina de correspondències."
    ],
    "exemple": "Per revisar una eina nova, combineu la fitxa de plataformes amb la informació del responsable, les condicions del proveïdor i les orientacions aplicables a aquell ús."
  }
];
