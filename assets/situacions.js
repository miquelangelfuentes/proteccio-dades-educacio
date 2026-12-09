const situacions = [
  ["CAS-01", "SEG-02", "Un correu amb dades ha arribat a la família equivocada", "Una circular individual amb informació d’un infant s’envia per error a una altra família.", "Comuniqueu-ho immediatament pel circuit intern, limiteu la difusió i faciliteu al responsable la valoració del risc."],
  ["CAS-02", "IMG-01", "Es vol penjar una actuació a les xarxes del centre", "La gravació s’havia fet per revisar l’actuació amb el grup. Després es proposa publicar-ne un fragment obert.", "Reviseu la nova finalitat i la base jurídica. Valoreu un fragment on no es pugui identificar l’alumnat."],
  ["CAS-03", "ACC-02", "Un progenitor demana les qualificacions", "El centre rep una sol·licitud de qualificacions i hi ha una resolució judicial relacionada amb la família.", "Verifiqueu la identitat i les limitacions de la resolució abans de facilitar informació pel canal institucional."],
  ["CAS-04", "DIG-01", "Una aplicació gratuïta demana els correus de tot el grup", "L’eina no es troba al catàleg de serveis aprovats i exigeix crear comptes amb noms i correus.", "No feu l’alta mentre el centre no n’hagi revisat la necessitat, les condicions i el flux de dades. Valoreu una alternativa sense comptes."],
  ["CAS-05", "IA-02", "Es vol demanar a una IA que revisi treballs de l’alumnat", "Els treballs inclouen noms i detalls personals. El docent vol obtenir suggeriments de retroacció.", "Utilitzeu mostres fictícies o efectivament anonimitzades quan n’hi hagi prou. Reviseu la resposta i feu-vos càrrec de la retroacció final."],
  ["CAS-06", "AFA-01", "L’AFA sol·licita el llistat de correus de les famílies", "L’associació vol difondre les seves activitats i proposa aprofitar els contactes de matrícula.", "Valoreu que el centre faci arribar la convocatòria pel seu canal, si escau, sense cedir el llistat. Abans d’una cessió, cal establir-ne la base."],
];
const termes = [
  ["Avaluació d’impacte (AIPD)", "Anàlisi prèvia exigible quan és probable que un tractament comporti un risc alt per als drets i les llibertats.", "SEG-01"],
  ["Anonimització", "Procés que impedeix raonablement identificar una persona a partir de les dades i d’altra informació disponible.", "REC-03"],
  ["Base jurídica", "Condició de l’RGPD que legitima un tractament per a una finalitat determinada.", "BAS-05"],
  ["Bretxa de dades", "Incident de seguretat que comporta pèrdua, alteració, destrucció, comunicació o accés no autoritzat a dades personals.", "SEG-02"],
  ["Categories especials", "Categories de dades que l’article 9 de l’RGPD protegeix amb requisits reforçats.", "BAS-02"],
  ["Consentiment", "Manifestació lliure, específica, informada i inequívoca que permet un tractament quan és la base aplicable.", "BAS-05"],
  ["Delegat o delegada de protecció de dades (DPD)", "Figura que assessora i supervisa el compliment i serveix de punt de contacte en protecció de dades.", "BAS-03"],
  ["Encarregat del tractament", "Persona o entitat que tracta dades per compte del responsable i sota les seves instruccions.", "DIG-01"],
  ["Minimització", "Principi que limita les dades a les adequades, pertinents i necessàries per a la finalitat.", "BAS-05"],
  ["Pseudonimització", "Substitució d’identificadors amb informació addicional separada. Si es pot reidentificar la persona, les dades continuen sent personals.", "BAS-01"],
  ["Responsable del tractament", "Persona o entitat que determina les finalitats i els mitjans del tractament.", "BAS-03"],
  ["Transferència internacional", "Comunicació de dades a un destinatari en un tercer país o una organització internacional, quan s’aplica el capítol V de l’RGPD.", "BAS-04"],
];
