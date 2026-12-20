# Compteur MT — Analyse et optimisation de facture moyenne tension

Application web autonome (un seul fichier HTML, aucune installation, fonctionne hors ligne)
qui reconstitue une facture d'électricité moyenne tension mois par mois, puis calcule
les décisions d'optimisation : puissance souscrite optimale, batterie de condensateurs,
migration horaire et seuil cos φ.

Projet réalisé dans le cadre du module Efficacité Énergétique (EST Agadir, Bachelor SIE).

## Utilisation

- Ouvrir `index.html` dans un navigateur (double-clic), ou la version publiée sur GitHub Pages.
- Importer une facture : fichier Excel `.xlsx`, CSV, collage depuis Excel, ou projet JSON.
- Tout est modifiable : prix, prime fixe, seuil cos φ (0,8 ou 0,9), bonification, TVA,
  relevés mensuels, objectif de compensation, puissance testée, migration horaire.
- Vue **Recommandations** : actions classées par gain annuel, avec investissement
  estimé (prix batterie en DH/kVAr modifiable), délai de retour et étapes concrètes.
  La recommandation n°1 est mise en avant dès l'Aperçu.

## Modèle de calcul

- Énergie : `RC = pHP×ConsHP + pHPL×ConsHPL + pHC×ConsHC`
- Prime de puissance : `RP = (Pf/12) × PS`
- Dépassement : `RDPS = 1,5 × (Pf/12) × (PA − PS)` si `PA > PS`
- Puissance appelée : `PA = IM / cos φ` (IM en kW)
- Majoration : `2 × (seuil − cos φ) × (RC + RP + RDPS)` si `cos φ < seuil`
- Compensation : `Qc = P × (tan φ1 − tan φ2)`, batterie dimensionnée sur le mois
  de plus forte énergie réactive, heures équivalentes `P / IM`, gradin standard supérieur.

Le seuil cos φ dépend du contrat : 0,8 en MT général, 0,9 dans la formule de cours
avec bonification au-dessus. L'application traite les deux régimes.

## Jeu de données de référence (vérifié)

Cas « XYZ » (12 mois, PS 1100 kVA) : TTC annuel **1 185 002,02 DH**, prix moyen 1,3835 DH/kWh,
PS optimale 764 kVA (zone plate 747–806), après compensation à 0,99 : 748 kVA,
batterie **333,7 kVAr → gradin 350** (dimensionnée sur mars), gain total **43 661,39 DH/an**.
Ces valeurs sont verrouillées par `tests/engine.test.js`.

## Tests

```bash
node tests/engine.test.js
```

Le test extrait le moteur de calcul de `index.html` et vérifie les valeurs de référence.

## Structure

- `index.html` — application complète (moteur + interface + graphiques)
- `data/exemple-facture.csv` — exemple d'import
- `tests/engine.test.js` — vérification numérique du moteur
- `.github/muse-instructions.md` — règles métier pour l'assistant de code
