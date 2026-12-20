# Instructions pour l'assistant de code — Compteur MT

## Contexte
Application d'analyse de facture électrique moyenne tension (Maroc), en français.
Un seul fichier `index.html` : moteur de calcul JavaScript + interface + graphiques canvas.
Aucune dépendance externe, aucun serveur : elle doit fonctionner hors ligne par double-clic.

## Règles métier (ne jamais les enfreindre)
- RC = pHP×ConsHP + pHPL×ConsHPL + pHC×ConsHC
- RP = (Pf/12) × PS
- RDPS = 1,5 × (Pf/12) × (PA − PS) si PA > PS, sinon 0
- PA = IM / cos φ (IM en kW) ; si le cos φ de facture est fourni, il prime sur le calcul Q/P
- Majoration = 2 × (seuil − cos φ) × (RC + RP + RDPS) si cos φ < seuil
- Bonification (si activée) = même formule négative au-dessus du seuil ; jamais de bonification
  symétrique présentée pour un contrat 0,8 sans l'activer explicitement
- Seuil cos φ : 0,8 (MT général) ou 0,9 (formule de cours) — toujours paramétrable
- Compensation : Qc = P × (tan φ1 − tan φ2) ; batterie dimensionnée sur le mois de Qc maximal ;
  heures équivalentes = P / IM ; gradin = standard supérieur (25, 50, 75, 100, 125, 150, 175,
  200, 250, 300, 350, 400, 450, 500)
- Après compensation, la PA d'un mois déjà au-dessus de l'objectif ne change pas
- PS optimale : balayage entier minimisant RP + RDPS + majoration ; rapporter la zone plate

## Valeurs de référence (le test doit toujours passer)
Cas XYZ : TTC 1 185 002,02 ; PS optimale 764 (zone 747–806) ; PS après compensation 748 ;
batterie mars 333,7 kVAr → 350 ; gain 43 661,39 ; majoration février @0,9 = 5 083,75, @0,8 = 0.
Après toute modification du moteur : lancer `node tests/engine.test.js`.

## Style
- Interface en français uniquement, police normale (Segoe UI), chiffres tabulaires, grands nombres lisibles
- Tous les paramètres modifiables par saisie au clavier (pas de curseurs)
- Concatenation de chaînes plutôt que template literals imbriqués dans le HTML généré
- Graphiques canvas maison (pas de bibliothèque) ; toujours garder contre clientWidth = 0
- Ne pas casser l'import .xlsx / CSV / collage Excel / JSON ni les exports
