# Lost & Rich
Jeu solo mobile en français. Ouvrir docs/index.html. Android embarque docs/ dans les assets du WebView. Version 0.5.0, monnaie fictive, aucun achat.

[Feuille de route et idées de jeu](ROADMAP.md)
Moteur 3D local généré avec three@0.169.0 et esbuild@0.25.12 via `esbuild scripts/engine.js --bundle --minify --global-name=LR3 --outfile=docs/vendor/engine.js`.

## 0.3.4
Les valises contiennent de 2 à 8 objets distincts. La première partie guidée utilise trois objets fixes. Les poids par rareté sont 50 / 25 / 15 / 7 / 2,8 / 0,2 %. Si une catégorie est épuisée dans le lot, les poids restants sont renormalisés. Les prix sont adaptés à la salle de Dubaï. Le bilan crédite automatiquement la vente et le double fond à l’ouverture. Les prédictions se basent uniquement sur le prix de revente cumulé des objets.

Test local avec Node et jsdom 24 installé en développement — `node tests/cargo.cjs`.

## 0.4.0
Le passeport conserve la progression locale par profil, sans réinitialiser la collection. Une visite donne un tampon par jour local. Un niveau coûte 100 XP et donne 100 pièces. Les gains non réclamés s’accumulent même après le changement de jour. Les jours 2 et 5 débloquent un badge et un avatar permanents. Le billet du jour 6 impose une enchère VIP. Le double fond du jour 7 garantit 75 pièces à la prochaine victoire. Les dates et les gains du solo restent locaux et ne doivent pas être utilisés pour un classement en ligne.

En rotation, la valise classique est suivie des six thèmes à tour de rôle. Les cinq thèmes spécialisés ont 72 % de chances de réserver un emplacement à un objet de leur sélection. Les autres tirages utilisent les poids de journey.js. La valise mystère interdit le scanner. Les niveaux de rareté ne garantissent pas un bénéfice.

[Duels et configuration Firebase](firebase/README.md)
