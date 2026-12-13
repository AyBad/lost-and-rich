# Lost & Rich
Jeu solo mobile en français. Ouvrir docs/index.html. Android embarque docs/ dans les assets du WebView. Version 0.3.4, monnaie fictive, aucun achat.

[Feuille de route et idées de jeu](ROADMAP.md)
Moteur 3D local généré avec three@0.169.0 et esbuild@0.25.12 via `esbuild scripts/engine.js --bundle --minify --global-name=LR3 --outfile=docs/vendor/engine.js`.

## 0.3.4
Les valises contiennent de 2 à 8 objets distincts. La première partie guidée utilise trois objets fixes. Les poids par rareté sont 50 / 25 / 15 / 7 / 2,8 / 0,2 %. Si une catégorie est épuisée dans le lot, les poids restants sont renormalisés. Les prix sont adaptés à la salle de Dubaï. Le bilan crédite automatiquement la vente et le double fond à l’ouverture. Les prédictions se basent uniquement sur le prix de revente cumulé des objets.

Test local avec Node et jsdom 24 installé en développement — `node tests/cargo.cjs`.
