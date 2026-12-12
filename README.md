# Protecció de dades en l’àmbit educatiu

Catàleg en català a partir de la *Guía sobre protección de datos personales en el ámbito educativo*, publicada per l’AEPD el novembre de 2026. El catàleg conté 112 fitxes de consulta amb exemples ficticis i enllaços als apartats de la guia íntegra. També hi ha 112 casos pràctics ficticis i un glossari de 74 termes. La pàgina de correspondències recull fonts i procediments aplicables a Catalunya.

## Obriu i modifiqueu el catàleg

Obriu `index.html` localment. També podeu executar `python3 -m http.server 8000` i obrir <http://localhost:8000>. A GitHub Pages, seleccioneu **Deploy from a branch**, la branca `main` i l’arrel `/ (root)`.

- `assets/fitxes.js` i `assets/fitxes-ampliades.js` contenen les fitxes de consulta i les referències als apartats i pàgines de la guia.
- `assets/situacions.js` i `assets/situacions-ampliades.js` contenen els casos ficticis, un per fitxa. `assets/glossari-ampliat.js` complementa el glossari inicial. Les definicions són de síntesi pròpia, no citacions literals.
- `app.js` implementa la cerca, els filtres i els enllaços directes.
- `correspondencies.html` recull les fonts catalanes i el marc normatiu.
- `style.css` defineix el disseny i carrega la tipografia Inter localment.

## Decisions d’adaptació

Les fitxes s’organitzen per temes i consultes que poden sorgir als centres. Cada fitxa enllaça a la pàgina corresponent de la guia oficial. L’AEPD numera l’interior del document a partir de la pàgina que segueix la portada. L’URL del PDF compta la portada.

El catàleg conté una síntesi pròpia i enllaça a la guia original de l’AEPD. Els casos són ficticis. Les fonts catalanes es mantenen en una pàgina específica per facilitar la consulta al responsable i al DPD. La síntesi està pendent de validació jurídica humana.

La cerca i els filtres s’executen al navegador. No s’incorporen comptes, emmagatzematge de cerques, enviament de dades ni analítica. La tipografia és local. Els enllaços a les fonts externes s’activen quan la persona lectora els segueix.

## Autoria i llicències

Font principal: [guia original de l’AEPD, novembre de 2026](https://www.aepd.es/guias/guia-proteccion-datos-ambito-educativo.pdf). Codi propi sota [GNU GPL v3](LICENSE.txt) (GPL-3.0-only). La síntesi pròpia manté la llicència [MIT](LICENSE-MIT-previous.txt). Les versions anteriors sota MIT mantenen els permisos concedits. Vegeu [l’abast de la llicència](LICENSE-SCOPE.md). Inter, de Rasmus Andersson, sota [SIL OFL 1.1](fonts/OFL.txt).

S’ha utilitzat IA per redactar la síntesi i implementar el web. S’han contrastat els apartats amb la guia i s’han consultat fonts oficials catalanes.

## Guia íntegra de l’AEPD

`guia-original.html` permet consultar l’edició de novembre de 2026. El PDF a `assets/` conserva els bytes del document original. `assets/guia-aepd-text.js` conté el text substantiu de la guia amb referències de pàgina i un índex temàtic per cercar en local. El lector omet la portada, l’índex imprès i la presentació institucional, disponibles al PDF. L’índex remet als complements pertinents de l’APDCAT, disponibles a la pàgina de correspondències. Origen de les dades: Agència Espanyola de Protecció de Dades. [Condicions de reutilització](https://www.aepd.es/la-agencia/datos-abiertos).

La versió catalana (revisió 2026-12-09-r7) es carrega des de `assets/guia-aepd-ca-revisada.js`; els títols es llegeixen sempre de `assets/guia-aepd-titols-ca.js`, revisats manualment. El fitxer `assets/guia-aepd-text-ca.js` és una còpia anterior conservada per compatibilitat, no la font que utilitza el lector actual. Les actualitzacions automàtiques generen un esborrany separat i no sobreescriuen el corpus publicat. En la revisió r7 s’han llegit els 1.137 blocs del text català extret, corresponents a 189 entrades dels onze capítols i els tres annexos. S’han modificat 757 blocs respecte de la revisió anterior, conservant els identificadors, les pàgines, els tipus de bloc, les referències numèriques i els URL. El contrast amb el castellà s’ha fet selectivament en passatges dubtosos; no és una col·lació bilingüe exhaustiva. La frase interrompuda de l’apartat `digital-22` (p. 79) i les notes 1 i 4 que no consten en el text extret remeten al PDF original. Queda pendent la comprovació íntegra de l’extracció amb el PDF. El contrast normatiu del 9 de desembre de 2026 ha donat lloc a precisions editorials a `correspondencies.html#precisions`, separades del text traduït. No constitueix una validació jurídica professional.
