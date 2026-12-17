# Duels privés en test

Le mode « À deux sur ce téléphone » est disponible sans compte ni réseau. Deux personnes se passent le téléphone et déposent leurs offres à tour de rôle. Les égalités laissent le lot invendu.

## Mise en ligne de Realtime Database

1. Dans Firebase Console, vérifier le projet lost-and-rich et créer Realtime Database en mode verrouillé si nécessaire. L’adresse prévue dans docs/duel.js est https://lost-and-rich-default-rtdb.europe-west1.firebasedatabase.app. Si elle diffère, adapter duelDB avant la distribution.
2. Dans Règles, conserver une sauvegarde des règles actuelles. Pour une base neuve verrouillée uniquement, publier database.rules.json. Dans une base partagée, fusionner uniquement la branche duelsV1 sous rules après vérification des droits parents. Une permission globale en lecture exposerait les tirages privés.
3. Vérifier Firebase Authentication. Avec deux comptes de test distincts, créer un salon sur un appareil, rejoindre avec le code sur l’autre, puis vérifier les trois résultats. Un compte anonyme suffit. Le code se retrouve dans le champ de reprise sur le même appareil.

## Fonctionnement

La salle attend cinq minutes. Le second joueur déclenche un compte à rebours de quatre secondes. Chaque manche accepte une première offre de 50 puis des hausses de 25 jusqu’à 500. Les règles utilisent l’heure du serveur et l’identité Firebase. Chaque côté écrit trois nombres une seule fois. La lecture de chaque paire est différée jusqu’à la fin des 14 secondes. Les clients additionnent ces deux nombres et calculent les mêmes lots et bénéfices. Aucun score n’est écrit par les clients. La partie avance en cas de déconnexion.

Le classement se limite à la salle. Les pseudos, UID, offres et tirages restent dans la base. Prévoir nettoyage des salons expirés, protection contre les abus, quotas et supervision avant ouverture publique. Ne pas utiliser pour des gains réels ou des récompenses globales.

## Tests locaux

Utiliser Node 24, jsdom 24 et l’émulateur officiel Database sur 127.0.0.1 port 9199. Lancer successivement node tests/duels.cjs, node tests/live-duel.cjs et node tests/local-duel.cjs. Le premier installe les règles dans le namespace local demo-lost. Pour régénérer les règles, exécuter node firebase/generate.cjs.
