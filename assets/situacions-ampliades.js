/* Casos ficticis de consulta, vinculats a les fitxes ampliades. */
const situacionsAmpliades = [
  [
    "CAS-31",
    "BAS-06",
    "Una llibreta de tutoria es queda a l’aula",
    "El tutor hi anota absències i observacions sobre la convivència. La llibreta es queda al calaix d’una aula que utilitzen altres grups.",
    "Deseu el registre en un lloc amb accés controlat o utilitza el sistema aprovat pel centre.",
    "Un registre manual organitzat també pot estar subjecte al RGPD. Les observacions personals poden identificar l’alumnat."
  ],
  [
    "CAS-32",
    "BAS-07",
    "La direcció rep una oferta per digitalitzar la matrícula",
    "Una empresa ofereix gestionar les sol·licituds i vol importar el registre existent.",
    "Abans de transferir dades, identifiqueu el responsable del tractament i seguiu el procediment de contractació i autorització aplicable.",
    "La competència de la direcció depèn de la titularitat, el tractament i les funcions atribuïdes. A Catalunya, consulteu la fitxa informativa corresponent."
  ],
  [
    "CAS-33",
    "BAS-08",
    "Dos centres creen un registre conjunt d’un projecte",
    "Els dos equips decideixen conjuntament quines dades de participants es recullen i per què. Una empresa allotja el registre.",
    "Determineu si els centres o les entitats titulars són corresponsables i formalitzeu les garanties de l’encàrrec del proveïdor.",
    "Importa qui decideix les finalitats i els mitjans essencials, no qui paga el servei."
  ],
  [
    "CAS-34",
    "BAS-09",
    "El centre vol preparar una enquesta sobre salut emocional",
    "L’equip d’orientació proposa un formulari amb dades que podrien revelar informació de salut.",
    "Trameteu al responsable i al DPD la proposta, amb la finalitat, els camps i els destinataris.",
    "El DPD assessora; el responsable decideix i ha d’acreditar el compliment."
  ],
  [
    "CAS-35",
    "BAS-10",
    "Un servei de tutoria digital no consta al registre",
    "El centre vol substituir les cites en paper per una aplicació que conserva notes de les entrevistes.",
    "Consulteu el RAT i comuniqueu la proposta al responsable abans d’implantar-la.",
    "Cal determinar si és un canvi d’un tractament existent o una activitat nova."
  ],
  [
    "CAS-36",
    "BAS-11",
    "Un formulari de contacte no informa del tractament",
    "Es demana el telèfon i l’adreça electrònica de les famílies per gestionar una activitat.",
    "Afegiu la informació de privadesa aprovada abans de recollir les dades.",
    "El deure d’informar existeix encara que el tractament no es basi en el consentiment."
  ],
  [
    "CAS-37",
    "BAS-12",
    "Un informe antic continua a la carpeta del curs anterior",
    "Les dades ja no es necessiten per a la tasca actual, però tot el professorat conserva l’accés.",
    "Reviseu els permisos i consulteu el termini de conservació abans de suprimir o arxivar el document.",
    "L’obligació de conservar un expedient no implica mantenir-lo accessible indiscriminadament."
  ],
  [
    "CAS-38",
    "SEG-03",
    "El claustre comparteix una carpeta amb informes reservats",
    "Un enllaç permet que qualsevol membre del domini obri els informes, encara que no atengui l’alumnat afectat.",
    "Restringiu els permisos segons les funcions assignades i comuniqueu qualsevol accés indegut pel circuit intern.",
    "Cal revisar tant l’exposició actual com si hi ha hagut una bretxa."
  ],
  [
    "CAS-39",
    "SEG-04",
    "Canvia el proveïdor que allotja una plataforma",
    "L’empresa anuncia que un nou subencarregat tindrà accés a les dades del centre.",
    "Comproveu el contracte i les condicions d’autorització del subencàrrec abans d’acceptar el canvi.",
    "Les garanties han d’abastar tots els proveïdors que intervenen en el tractament."
  ],
  [
    "CAS-40",
    "SEG-05",
    "Una aplicació vol predir el risc de fracàs escolar",
    "Es proposa combinar assistència, notes i observacions per elaborar perfils individuals.",
    "No inicieu proves amb dades personals. Presenteu el projecte al responsable i al DPD perquè valorin el risc i l’AIPD.",
    "El perfilat de menors i l’efecte de les prediccions sobre decisions educatives són factors rellevants."
  ],
  [
    "CAS-41",
    "SEG-06",
    "El proveïdor anuncia que compleix l’ENS",
    "L’equip digital vol donar per acabada la revisió de privadesa perquè el servei presenta un certificat.",
    "Verifiqueu l’abast del certificat i continueu l’avaluació de la base jurídica, els accessos i els riscos.",
    "El compliment de l’ENS no acredita per si sol la licitud de cada tractament."
  ],
  [
    "CAS-42",
    "SEG-07",
    "Desapareix una memòria USB amb expedients",
    "Una persona del centre no localitza un dispositiu que conté documentació identificativa.",
    "Activeu de seguida el circuit de bretxes i informeu del contingut, el xifratge i les mesures adoptades.",
    "El responsable ha de documentar l’incident i valorar la notificació i la comunicació a les persones afectades."
  ],
  [
    "CAS-43",
    "REC-04",
    "El formulari de matrícula demana la professió familiar",
    "El centre ha reutilitzat un formulari antic amb camps que ningú no sap per a què serveixen.",
    "Reviseu la necessitat de cada camp amb el responsable i suprimiu els que no tinguin una finalitat justificada.",
    "La disponibilitat d’una dada o la tradició de demanar-la no acrediten la seva necessitat."
  ],
  [
    "CAS-44",
    "REC-05",
    "Una família comunica una resolució judicial nova",
    "La informació sobre l’exercici de la potestat parental ha canviat durant el curs.",
    "Actualitzeu el registre pel procediment establert i comuniqueu les limitacions pertinents només a qui les necessiti.",
    "Cal distingir guarda, potestat parental i restriccions específiques de la resolució."
  ],
  [
    "CAS-45",
    "REC-06",
    "El menjador necessita instruccions sobre una al·lèrgia",
    "El tutor disposa d’un informe clínic amb informació que no és necessària per atendre l’alumne.",
    "Faciliteu al personal autoritzat les instruccions que necessita per prevenir i respondre a una reacció.",
    "La base jurídica i la condició de l’article 9 del RGPD han d’emparar el tractament de salut."
  ],
  [
    "CAS-46",
    "REC-07",
    "Un informe d’orientació conté informació familiar",
    "Es proposa penjar l’informe complet a l’espai de treball de tot el claustre.",
    "Limiteu l’accés a l’informe i faciliteu als altres docents només les orientacions necessàries per a la seva funció.",
    "El contingut de l’informe i les pautes d’intervenció poden requerir nivells d’accés diferents."
  ],
  [
    "CAS-47",
    "REC-08",
    "Es proposa controlar l’assistència amb reconeixement facial",
    "El proveïdor afirma que així s’evitaran errors en el registre diari.",
    "Deriveu la proposta al responsable abans de recollir cap dada biomètrica i examineu alternatives menys intrusives.",
    "La comoditat no basta per justificar un tractament biomètric destinat a identificar unívocament les persones."
  ],
  [
    "CAS-48",
    "REC-09",
    "Una enquesta de benestar identifica un grup molt petit",
    "El formulari no demana noms, però combina curs, edat i circumstàncies familiars poc habituals.",
    "Elimineu els camps que no calguin i reviseu si les combinacions permeten identificar alguna persona.",
    "Una enquesta sense noms no és necessàriament anònima."
  ],
  [
    "CAS-49",
    "REC-10",
    "Es vol reutilitzar la foto de matrícula al web",
    "La secretaria disposa d’una fotografia per identificar l’alumnat i l’equip de comunicació la vol publicar.",
    "Separeu els dos usos. Comproveu la base jurídica de la publicació abans de fer-la.",
    "La finalitat d’identificació interna no empara automàticament la difusió pública."
  ],
  [
    "CAS-50",
    "REC-11",
    "Una activitat opcional es vincula a una autorització d’imatge",
    "El formulari obliga a acceptar la publicació de fotografies per inscriure’s en una activitat educativa.",
    "Separeu la inscripció de l’autorització d’imatge i permeteu refusar aquest ús quan sigui opcional.",
    "El consentiment ha de ser lliure i específic."
  ],
  [
    "CAS-51",
    "IMG-04",
    "L’alumnat lliura vídeos per avaluar l’expressió oral",
    "Un docent d’idiomes proposa enregistrar una tasca avaluable i conservar els vídeos fins a tancar l’avaluació.",
    "Comproveu l’aprovació prèvia del responsable i les instruccions del centre. Informeu l’alumnat i les famílies, utilitzeu el canal aprovat i limiteu els accessos i la conservació.",
    "L’enregistrament necessari per avaluar i una publicació posterior dels vídeos tenen finalitats diferents."
  ],
  [
    "CAS-52",
    "IMG-05",
    "Una família enregistra una tutoria sense avisar",
    "Després d’una reunió, la família anuncia que conserva l’àudio per formular una queixa.",
    "Deriveu la situació al procediment del centre. Distingiu l’aportació de la gravació com a prova de la seva difusió pública.",
    "La licitud depèn de les circumstàncies, els drets implicats i l’ús de l’enregistrament."
  ],
  [
    "CAS-53",
    "IMG-06",
    "Un grup grava una pràctica de laboratori",
    "Els vídeos es fan per analitzar el procediment a classe. Més tard es proposa penjar-ne fragments al web.",
    "Conserveu els enregistraments educatius en un entorn restringit i valoreu separadament la nova finalitat.",
    "L’empara de la funció educativa no és una autorització general de difusió."
  ],
  [
    "CAS-54",
    "IMG-07",
    "Una família autoritza el web però no les xarxes socials",
    "El centre prepara la notícia d’una sortida i disposa de consentiments diferenciats per canal.",
    "Comproveu les autoritzacions abans de publicar i trieu imatges compatibles amb el canal previst.",
    "Si el consentiment és la base aplicable, cal respectar la finalitat i el canal acceptats."
  ],
  [
    "CAS-55",
    "IMG-08",
    "Els progenitors discrepen sobre la publicació d’una foto",
    "Un progenitor ha autoritzat la difusió i l’altre comunica expressament que s’hi oposa.",
    "Consulteu la direcció i no publiqueu la imatge mentre no s’hagi aclarit la discrepància.",
    "Cal examinar l’exercici de la potestat parental i la normativa aplicable al cas."
  ],
  [
    "CAS-56",
    "IMG-09",
    "Les famílies graven una cantada de Nadal",
    "Algunes persones volen compartir al perfil públic vídeos que identifiquen altres infants.",
    "Informeu abans de l’acte de les normes del centre i de les implicacions de la difusió pública.",
    "L’exempció domèstica no s’estén automàticament a les publicacions obertes."
  ],
  [
    "CAS-57",
    "IMG-10",
    "Es fan fotografies durant una sortida de camp",
    "El professorat les utilitza per documentar un projecte i una entitat local les demana per promocionar l’activitat.",
    "Valoreu la comunicació a l’entitat com un ús diferent i comproveu-ne la base jurídica.",
    "La captació educativa no legitima qualsevol reutilització per un tercer."
  ],
  [
    "CAS-58",
    "IMG-11",
    "Un alumne grava una discussió al pati",
    "El vídeo circula entre companys i una persona afectada ho comunica al tutor.",
    "Activeu el procediment de convivència i protecció aplicable. Eviteu difondre el vídeo fora dels canals necessaris.",
    "Preservar informació pertinent per investigar uns fets no equival a redistribuir-la."
  ],
  [
    "CAS-59",
    "IMG-12",
    "Un museu vol publicar les fotos del grup",
    "L’empresa que organitza la visita demana publicar imatges identificatives a les seves xarxes.",
    "Identifiqueu qui determina aquesta finalitat i quina base jurídica empara la publicació.",
    "Quan actua per a la seva pròpia promoció, l’entitat externa ha d’assumir les obligacions del responsable."
  ],
  [
    "CAS-60",
    "IMG-13",
    "Un docent vol enviar fotografies per WhatsApp",
    "Les imatges mostren diversos alumnes i es volen enviar a un grup amb telèfons personals de famílies.",
    "Feu servir, si escau, l’espai institucional d’accés restringit aprovat pel centre.",
    "El grup de missatgeria pot exposar tant les imatges com les dades de contacte dels membres."
  ],
  [
    "CAS-61",
    "IMG-14",
    "Es proposa instal·lar càmeres a l’aula",
    "L’equip docent vol reduir conflictes i enregistrar el comportament del grup de manera continuada.",
    "No instal·leu el sistema sense valorar amb el responsable la necessitat i la proporcionalitat i les alternatives.",
    "La vigilància permanent d’una aula afecta la intimitat de l’alumnat i del professorat."
  ],
  [
    "CAS-62",
    "IMG-15",
    "El claustre vol enregistrar una reunió",
    "Es vol conservar l’àudio per redactar l’acta, però s’hi tractaran dades personals d’alumnat.",
    "Reviseu les normes de l’òrgan, la finalitat de la gravació i qui hi podrà accedir.",
    "La necessitat de redactar l’acta no justifica qualsevol durada de conservació ni qualsevol difusió."
  ],
  [
    "CAS-63",
    "ACC-04",
    "Es prepara la llista provisional d’admissió",
    "La secretaria disposa d’un full amb noms, documents d’identitat i puntuacions completes.",
    "Seguiu el procediment de la convocatòria i publiqueu només les dades i durant el termini previstos.",
    "La publicitat del procediment no habilita a publicar tota la informació del full."
  ],
  [
    "CAS-64",
    "ACC-05",
    "Es vol anunciar una matrícula d’honor al web",
    "El centre vol felicitar públicament l’alumne després de comunicar-li el reconeixement.",
    "Distingiu la transparència del procediment de la difusió pública i comproveu la base aplicable.",
    "Comunicar el resultat als participants i publicar-lo a Internet són operacions diferents."
  ],
  [
    "CAS-65",
    "ACC-06",
    "Una convocatòria d’ajuts conté dades de vulnerabilitat",
    "La llista de beneficiaris inclou els motius pels quals s’ha concedit l’ajut.",
    "Reviseu els requisits de publicitat i apliqueu els mecanismes d’identificació previstos per la normativa.",
    "Cal evitar revelar informació sensible que la convocatòria no exigeixi publicar."
  ],
  [
    "CAS-66",
    "ACC-07",
    "Es penja una llista de reforç al passadís",
    "La llista identifica l’alumnat que necessita suport educatiu i la pot llegir qualsevol visitant.",
    "Retireu la informació innecessàriament exposada i utilitzeu un canal restringit.",
    "La pertinença a un grup de suport pot revelar circumstàncies personals."
  ],
  [
    "CAS-67",
    "ACC-08",
    "Es projecten les qualificacions de tota una classe",
    "El docent vol explicar els resultats de la prova mostrant una taula amb noms i notes.",
    "Faciliteu les notes individualment i, si voleu explicar resultats generals, utilitzeu informació agregada que no identifiqui l’alumnat.",
    "El grup no està legitimat per consultar les notes individuals dels companys."
  ],
  [
    "CAS-68",
    "ACC-09",
    "Un progenitor demana les notes d’un estudiant de 19 anys",
    "L’estudiant viu a casa i la família afirma que necessita conèixer els seus resultats.",
    "Tramiteu la petició pel circuit del responsable i examineu la base jurídica i les circumstàncies concretes.",
    "La majoria d’edat impedeix aplicar automàticament el règim d’accés dels menors; poden existir altres bases aplicables."
  ],
  [
    "CAS-69",
    "ACC-10",
    "Un docent consulta un expedient per curiositat",
    "Té accés al sistema del centre, però no exerceix cap funció relacionada amb aquell alumne.",
    "Limiteu els permisos i comuniqueu l’accés indegut segons el procediment intern.",
    "La possibilitat tècnica d’obrir un expedient no és una habilitació jurídica."
  ],
  [
    "CAS-70",
    "ACC-11",
    "L’equip docent necessita un pla d’actuació mèdica",
    "L’informe complet inclou antecedents que no són necessaris per respondre a una crisi.",
    "Compartiu les instruccions pertinents amb els professionals autoritzats i restringiu la resta de documentació.",
    "La protecció de les dades de salut exigeix ajustar la informació a les funcions de cada persona."
  ],
  [
    "CAS-71",
    "ACC-12",
    "Una família demana les absències d’una estudiant adulta",
    "La família vol continuar rebent automàticament els avisos d’assistència del curs anterior.",
    "Reviseu les condicions del tractament i la legitimació de la família abans de mantenir els avisos.",
    "Cal tenir en compte la majoria d’edat i les circumstàncies que poden justificar la comunicació."
  ],
  [
    "CAS-72",
    "ACC-13",
    "Es demana un informe complet de l’equip d’orientació",
    "El document conté dades de salut i referències a altres persones de la família.",
    "Trameteu la petició pel procediment d’accés i comproveu la identitat i la representació.",
    "Cal valorar l’abast de l’accés, les dades de tercers i la normativa aplicable a la informació clínica."
  ],
  [
    "CAS-73",
    "ACC-14",
    "Un avi demana les notes del net",
    "Afirma que el recull habitualment i que els progenitors li han encarregat aquesta gestió.",
    "Comproveu si hi ha una autorització vàlida abans de facilitar-li dades acadèmiques.",
    "La recollida habitual de l’infant no implica necessàriament autorització per consultar l’expedient."
  ],
  [
    "CAS-74",
    "ACC-15",
    "Arriba una petició de dades per correu policial",
    "El missatge demana una llista d’alumnes i no permet verificar fàcilment el remitent.",
    "Verifiqueu l’autoritat i l’abast de la petició pel canal oficial i documenteu la resposta.",
    "La comunicació s’ha d’ajustar a la base i els requisits legals de la petició concreta."
  ],
  [
    "CAS-75",
    "ACC-16",
    "Un centre estranger demana dades per a un intercanvi",
    "Sol·licita expedients complets i informació de salut per preparar una estada curta.",
    "Limiteu la informació a la necessària i comproveu les garanties internacionals quan correspongui.",
    "La finalitat de l’intercanvi i el país de destinació condicionen el tractament."
  ],
  [
    "CAS-76",
    "ACC-17",
    "L’Administració demana informació per expedir un títol",
    "La secretaria ha de trametre dades a través d’un sistema institucional.",
    "Utilitzeu el procediment oficial i faciliteu els camps necessaris per a aquesta competència.",
    "La comunicació a l’Administració ha d’estar vinculada a les funcions que té atribuïdes."
  ],
  [
    "CAS-77",
    "ACC-18",
    "El tutor detecta indicis de desprotecció",
    "Una conversa i altres observacions fan necessari valorar l’activació del protocol de protecció.",
    "Comuniqueu la situació a les figures competents i als serveis previstos pel protocol, sense difusions innecessàries.",
    "La normativa de protecció de menors pot establir deures de comunicació que no depenen del consentiment."
  ],
  [
    "CAS-78",
    "ACC-19",
    "Un servei sanitari demana una llista d’alumnes",
    "Vol preparar una campanya i sol·licita, a més, diagnòstics que consten al centre.",
    "Verifiqueu la competència, la finalitat i la base jurídica abans de facilitar informació.",
    "Les dades de salut requereixen també una condició de l’article 9 del RGPD."
  ],
  [
    "CAS-79",
    "ACC-20",
    "Una empresa de sortides demana dades familiars",
    "Per organitzar una activitat vol noms, adreces particulars i informació de contacte de les famílies.",
    "Demaneu que justifiqui quines dades necessita i identifiqueu si actua per compte del centre o per a finalitats pròpies.",
    "El rol de l’entitat i les dades necessàries per a la seguretat condicionen la comunicació."
  ],
  [
    "CAS-80",
    "DIG-05",
    "Un servei addicional té condicions pròpies",
    "Una plataforma aprovada ofereix una funció que reutilitza informació dels usuaris per millorar productes.",
    "Reviseu aquesta funció separadament i consulteu el responsable abans d’activar-la.",
    "El proveïdor pot actuar com a encarregat per a un servei i com a responsable per a un altre."
  ],
  [
    "CAS-81",
    "DIG-06",
    "Un departament proposa una aplicació de qüestionaris",
    "L’eina requereix crear comptes individuals, però el centre no n’ha revisat les condicions.",
    "Presenteu la proposta amb la documentació del servei pel circuit establert.",
    "L’aprovació ha de valorar el tractament concret, els riscos i les garanties."
  ],
  [
    "CAS-82",
    "DIG-07",
    "Un docent crea comptes sense autorització",
    "Vol provar una aplicació gratuïta i hi importa els noms i correus del grup.",
    "Atureu les noves altes i comuniqueu la situació al responsable perquè valori què cal fer amb les dades ja introduïdes.",
    "L’autonomia pedagògica no substitueix les instruccions del responsable."
  ],
  [
    "CAS-83",
    "DIG-08",
    "Una plataforma incorpora un assistent generatiu",
    "El servei ja s’utilitza al centre, però l’assistent pot llegir documents compartits pels usuaris.",
    "Comproveu l’autorització de la funció, els permisos, les finalitats i les condicions de tractament abans d’activar-la.",
    "L’existència d’un contracte per al servei principal no resol necessàriament les garanties del servei addicional."
  ],
  [
    "CAS-84",
    "DIG-09",
    "El suport tècnic accedeix a les dades des d’un altre país",
    "El proveïdor anuncia allotjament europeu, però algunes incidències són ateses fora de l’EEE.",
    "Comproveu si hi ha una transferència i quines garanties i mecanismes l’emparen.",
    "La ubicació física del servidor no és l’únic element que cal examinar."
  ],
  [
    "CAS-85",
    "DIG-10",
    "Els perfils són públics per defecte",
    "Una plataforma mostra noms i activitats de l’alumnat a persones que no formen part del grup.",
    "Restringiu els permisos i reviseu quines funcions es poden desactivar abans del desplegament.",
    "La configuració per defecte ha de limitar el tractament al necessari per a la finalitat."
  ],
  [
    "CAS-86",
    "DIG-11",
    "Una editorial vol reutilitzar resultats d’exercicis",
    "Ofereix analitzar les respostes de l’alumnat per desenvolupar productes nous.",
    "Reviseu les condicions de la llicència i consulteu la base jurídica de la nova finalitat.",
    "La prestació del servei educatiu no habilita automàticament els usos propis de l’editorial."
  ],
  [
    "CAS-87",
    "DIG-12",
    "Un docent desa informes en un núvol personal",
    "Ho fa per treballar des de casa perquè li resulta més còmode que el sistema del centre.",
    "Traslladeu el treball al servei autoritzat i comuniqueu al responsable la situació per valorar els accessos i les còpies.",
    "L’ús personal del compte no elimina les obligacions de confidencialitat i seguretat."
  ],
  [
    "CAS-88",
    "DIG-13",
    "Es vol desbloquejar un mòbil retirat",
    "S’ha produït un incident de convivència i es proposa examinar tots els missatges del dispositiu.",
    "Activeu el protocol aplicable i consulteu les persones competents abans de qualsevol accés al contingut.",
    "La retirada del dispositiu i l’accés a comunicacions privades són actuacions diferents."
  ],
  [
    "CAS-89",
    "DIG-14",
    "El web del centre mostra telèfons personals",
    "Es vol facilitar el contacte amb els tutors publicant els seus números particulars.",
    "Preferiu les dades corporatives i comproveu la base jurídica i la necessitat de qualsevol dada personal publicada.",
    "La informació de contacte institucional i la privada tenen implicacions diferents."
  ],
  [
    "CAS-90",
    "DIG-15",
    "Es vol penjar un vídeo identificatiu d’una festa",
    "El vídeo es va fer per a una activitat escolar i el centre el vol publicar en un perfil obert.",
    "Comproveu l’autorització de difusió i els consentiments aplicables; valoreu una versió no identificativa.",
    "La publicació a Internet té una finalitat i uns destinataris diferents de l’enregistrament educatiu."
  ],
  [
    "CAS-91",
    "DIG-16",
    "Un blog personal inclou treballs amb noms",
    "El docent hi publica materials de l’aula i comentaris d’avaluació que identifiquen l’alumnat.",
    "Retireu les dades exposades i utilitzeu els canals institucionals d’acord amb les instruccions del responsable.",
    "El blog personal pot comportar un tractament al marge de la funció docent autoritzada."
  ],
  [
    "CAS-92",
    "IA-04",
    "Una eina per crear fitxes ofereix perfils individuals",
    "El departament la feia servir per generar exercicis genèrics, però ara vol importar notes per personalitzar-los.",
    "Separeu els dos usos i presenteu la funció nova al responsable abans de tractar dades d’alumnat.",
    "Una eina idèntica pot tenir riscos i obligacions diferents segons la finalitat concreta."
  ],
  [
    "CAS-93",
    "IA-05",
    "Es vol automatitzar una recomanació d’itinerari",
    "Una eina analitza notes i observacions per suggerir quins estudis hauria de seguir cada alumne.",
    "Consulteu el responsable i el DPD sobre el risc, la classificació i les avaluacions exigibles abans de desplegar-la.",
    "La funció d’orientació pot afectar decisions significatives; cal examinar l’article 6 i l’annex III del Reglament d’IA."
  ],
  [
    "CAS-94",
    "IA-06",
    "Una redacció sense nom explica una experiència familiar",
    "El docent ha suprimit nom i cognoms, però pot reconèixer fàcilment l’autor a partir del relat.",
    "Utilitzeu una mostra fictícia o una versió que hagi estat efectivament anonimitzada, si és suficient.",
    "Si el docent o altres persones poden reidentificar l’alumne, encara hi ha dades personals."
  ],
  [
    "CAS-95",
    "IA-07",
    "Una eina proposa la nota de cada redacció",
    "El docent vol importar automàticament les qualificacions que genera el sistema.",
    "Atureu aquest desplegament fins que s’hagin comprovat l’autorització, l’avaluació d’impacte, la informació a l’alumnat i les famílies i la supervisió humana.",
    "El docent ha de poder revisar i corregir la proposta; cal valorar si és aplicable l’article 22 del RGPD."
  ],
  [
    "CAS-96",
    "IA-08",
    "Un informe d’avaluació es vol introduir en un compte personal d’IA",
    "El document conté diagnòstics i observacions identificatives i l’eina no està autoritzada per a aquest tractament.",
    "No l’introduïu. Consulteu les instruccions del responsable i, si és suficient, treballeu amb exemples ficticis.",
    "Cal comprovar la base jurídica i l’autorització, així com el rol i les condicions del proveïdor."
  ],
  [
    "CAS-97",
    "IA-09",
    "Un assistent genera una alerta de possible assetjament",
    "El centre vol llegir automàticament totes les converses de tots els grups per detectar situacions semblants.",
    "Seguiu el protocol de protecció i limiteu qualsevol accés a les converses al que sigui justificat i autoritzat.",
    "Una alerta concreta no habilita una vigilància indiscriminada ni substitueix les actuacions humanes."
  ],
  [
    "CAS-98",
    "IA-10",
    "Es vol generar una imatge a partir de la foto d’un alumne",
    "Un projecte de classe vol transformar retrats reals amb una eina generativa externa.",
    "Valoreu les garanties del tractament i utilitzeu material fictici o no identificatiu si permet assolir la finalitat.",
    "La manipulació d’una imatge identificativa pot afectar la protecció de dades i el dret a la pròpia imatge."
  ],
  [
    "CAS-99",
    "AFA-02",
    "L’AFA crea un formulari d’inscripció",
    "Demana dades de contacte, dades de pagament i informació familiar sense distingir quins camps són imprescindibles.",
    "Reviseu la necessitat de cada camp i informeu les persones associades del tractament.",
    "L’AFA és responsable dels tractaments que decideix per a les seves finalitats."
  ],
  [
    "CAS-100",
    "AFA-03",
    "L’AFA vol contactar amb totes les famílies",
    "Demana que la secretaria li exporti totes les adreces electròniques de matrícula.",
    "Valoreu difondre la convocatòria a través del centre i comproveu la base de qualsevol comunicació de dades.",
    "La finalitat pròpia de l’AFA no permet reutilitzar automàticament el registre del centre."
  ],
  [
    "CAS-101",
    "AFA-04",
    "L’AFA gestiona el menjador per encàrrec",
    "Necessita saber quins infants estan inscrits i quines instruccions alimentàries ha de seguir.",
    "Formalitzeu l’encàrrec, les instruccions, els accessos i les garanties abans de comunicar les dades.",
    "Cal distingir l’activitat per compte del centre de les activitats pròpies de l’associació."
  ],
  [
    "CAS-102",
    "AFA-05",
    "L’AFA publica una llista d’un viatge i fotografies",
    "La informació s’ha compartit en un espai obert i també en un grup de missatgeria.",
    "Comproveu la base de la difusió i valoreu canals restringits que no exposin les dades de contacte dels membres.",
    "Cal analitzar per separat la publicació d’imatges i l’exposició de dades de contacte."
  ],
  [
    "CAS-103",
    "DRE-04",
    "Una petició d’accés arriba a secretaria",
    "La persona demana informació sobre les seves dades, però el missatge no es tramita fins que acaba el trimestre.",
    "Registreu la data de recepció, comproveu la identitat i deriveu la sol·licitud de seguida.",
    "Els terminis per respondre es compten des de la recepció de la sol·licitud, amb les pròrrogues legals."
  ],
  [
    "CAS-104",
    "DRE-05",
    "Una família demana una còpia de tot l’expedient",
    "Hi ha anotacions que fan referència a altres infants i informes de salut.",
    "Tramiteu el dret d’accés i determineu quina informació s’ha de facilitar i quines limitacions són aplicables.",
    "El dret a obtenir una còpia de les dades no implica sempre lliurar documents íntegres sense protegir tercers."
  ],
  [
    "CAS-105",
    "DRE-06",
    "Es demana modificar un informe psicopedagògic",
    "La família assenyala una adreça incorrecta i discrepa de la valoració professional.",
    "Tramiteu la rectificació de les dades inexactes i indiqueu el procediment de revisió de la valoració quan correspongui.",
    "Una errada factual i el desacord amb una valoració tècnica no es resolen necessàriament pel mateix procediment."
  ],
  [
    "CAS-106",
    "DRE-07",
    "Un exalumne vol esborrar totes les actes acadèmiques",
    "Vol que el centre elimini tant els documents oficials com les còpies de treball que encara conserva.",
    "Consulteu les obligacions de conservació i tramiteu la supressió de les dades que ja no calgui conservar.",
    "El dret de supressió té excepcions, entre les quals les obligacions legals de conservació."
  ],
  [
    "CAS-107",
    "DRE-08",
    "Una família impugna una dada que es vol comunicar",
    "El centre està comprovant si és exacta i té pendent enviar-la a un servei extern.",
    "Tramiteu la petició i consulteu amb el responsable les condicions de la limitació durant la comprovació.",
    "La limitació, l’oposició i la portabilitat tenen requisits i efectes diferents."
  ],
  [
    "CAS-108",
    "DRE-09",
    "Un sistema assigna un itinerari sense revisió",
    "Les recomanacions es converteixen directament en una decisió que afecta l’accés a determinats estudis.",
    "Examineu amb el responsable la decisió, les garanties de l’article 22 i la possibilitat d’una revisió humana efectiva.",
    "Cal determinar si es basa únicament en el tractament automatitzat i si produeix efectes significatius."
  ],
  [
    "CAS-109",
    "PER-02",
    "Una persona s’incorpora a una activitat habitual amb menors",
    "El centre demana el certificat corresponent i algú proposa penjar-lo a una carpeta compartida.",
    "Seguiu el procediment de comprovació i limiteu l’accés a les persones autoritzades.",
    "La necessitat de comprovar el requisit no justifica difondre el document indiscriminadament."
  ],
  [
    "CAS-110",
    "PER-03",
    "Un estudiant en pràctiques demana tots els expedients",
    "Vol conèixer el context de l’alumnat abans d’observar una aula.",
    "Concediu només els accessos necessaris per a les tasques assignades i informeu de les obligacions de confidencialitat.",
    "Les pràctiques no donen una habilitació general per consultar dades del centre."
  ],
  [
    "CAS-111",
    "PER-04",
    "Una memòria universitària inclou captures de notes",
    "Les captures mostren noms, observacions i resultats individuals que l’estudiant ha vist durant les pràctiques.",
    "Substituïu-les per exemples ficticis o informació efectivament anonimitzada, seguint les instruccions del centre.",
    "El permís per consultar dades durant les pràctiques no autoritza la reutilització per a un TFG o TFM."
  ],
  [
    "CAS-112",
    "ANN-03",
    "Cal revisar un contracte d’encàrrec de tractament",
    "El centre rep unes condicions comercials i vol saber si inclouen les garanties que exigeix el RGPD.",
    "Consulteu els recursos oficials de l’annex II i deriveu la revisió contractual al responsable i al DPD.",
    "Un model orientatiu s’ha d’adaptar al servei i a les obligacions aplicables."
  ]
];
