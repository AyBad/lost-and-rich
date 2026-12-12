# Lost & Rich · Carnet de voyage

Idées à développer après la v0.1.0. Les montants en pièces virtuelles sont à tester. Une partie doit tenir entre deux stations, même sans son. Toutes les récompenses de progression restent accessibles sans payer ni regarder de publicité.

## 1 · Un passeport dans la poche

À la première connexion du jour, une seule fenêtre affiche le tampon du jour, les cadeaux disponibles et une mission courte. Deux boutons permettent de « Tout récupérer » ou de « Jouer maintenant ». Les cadeaux attendent dans la boîte du jeu. Aucun écran ne recouvre une enchère.

| Visite sur un jour distinct | Cadeau |
| --- | --- |
| 1 | 100 pièces |
| 2 | Autocollant de Dubaï |
| 3 | Indice sur la valeur d’un objet en solo |
| 4 | 150 pièces |
| 5 | Réaction de chat « Bien joué ! » |
| 6 | Billet pour une enchère solo spéciale |
| 7 | Valise à double fond et tampon doré |

Un jour manqué ne retire aucun tampon. À chaque page terminée, le passeport propose une nouvelle destination. Les doublons d’autocollants peuvent être échangés contre les motifs manquants.

### Missions à essayer

- **Dernier appel** — Passe ton tour sur une valise surévaluée. Si son acheteur perd des pièces, gagne le badge « Flair ». On peut réussir une mission en laissant gagner un rival.
- **Correspondance** — Retrouve dans deux valises les moitiés d’une carte postale. Assemble-les du pouce pour révéler le code du double fond et un souvenir pour le musée. Les fragments sont conservés entre les trajets.
- **Voyage léger** — Réalise un bénéfice avec une valise de moins de 5 kg pour gagner 75 pièces.
- **Vol collectif** — Le clan réunit 20 objets différents en un week-end. Chaque participant reçoit une livrée de valise aux couleurs du clan.

Les missions terminées déclenchent un petit tampon animé au bilan. Un seul bouton récupère tous les gains. Les bonus de solo ne modifient jamais les budgets ni les indices en compétition classée.

## 2 · Paramètres et assistance

- Choisir la langue dès le premier lancement puis dans les paramètres. Prévoir français, anglais et arabe avec interface de droite à gauche.
- Régler séparément musique, effets, vibrations et animations. Ajouter un mode transport silencieux avec compte à rebours visuel.
- Gérer les rappels, les e-mails facultatifs, la confidentialité, le chat, les joueurs bloqués et la suppression du compte.
- Signaler un problème depuis les paramètres ou le bilan. Proposer une catégorie, un texte et une capture facultative. Afficher les données jointes avant envoi (version, appareil, référence de partie). Conserver le brouillon hors ligne. Donner un numéro de suivi et répondre dans la boîte du jeu.
- Tester la conservation des préférences après fermeture, y compris sans réseau.

## 3 · Courrier des joueurs et futur tableau de bord

Depuis le tableau de bord, un administrateur autorisé pourra rédiger un message par langue, joindre un cadeau, sélectionner un joueur, les participants à une enchère interrompue, une version ou toute la communauté. Prévoir aperçu, envoi test, nombre de destinataires, confirmation, programmation et historique des opérations. Suivre séparément les envois, les échecs et les cadeaux récupérés.

**Incident — Votre enchère a été interrompue**

> Nous avons recrédité votre mise de 250 pièces. Deux billets vous attendent aussi dans votre courrier. Merci pour votre patience !

**Mise à jour — Bienvenue à Tokyo !**

> Une nouvelle escale ouvre aujourd’hui. Récupérez votre autocollant Tokyo et cherchez la première moitié de la carte postale dans les bagages.

Le remboursement se fait automatiquement après vérification de la mise réellement débitée. Le cadeau est distinct. Envoyer un e-mail via un service dédié aux adresses vérifiées selon les préférences et le type de message. Prévoir un désabonnement pour les annonces facultatives. Le lien ouvre la boîte du jeu après connexion. Les joueurs sans e-mail y retrouvent les mêmes cadeaux.

Le serveur vérifie les droits, le destinataire et la campagne. Enregistrer ensemble le crédit et la récupération unique par joueur et par campagne. Tester le double clic, le renvoi du mail, la perte de connexion et une ouverture simultanée sur deux appareils. Aucun secret d’envoi dans le client.

## 4 · Suivi des versions

Conserver le solo hors ligne. Prévoir un projet Firebase distinct de Kawarjia pour les comptes et services connectés. Pour chaque version jouable, publier sur GitHub les changements, le lien APK et le lien Safari avec son niveau d’accès.

## 5 · Plan de réalisation et de vérification

Chaque case représente un résultat à vérifier dans une version jouable. La cocher avec un lien vers la version et le test. Les phases indiquent l’ordre proposé. Les fonctions sociales et commerciales peuvent sortir séparément.

### A · La première partie et le trajet quotidien

- [ ] Accueil avec Jouer, passeport, collection, courrier et réglages. Un joueur pressé lance une partie en deux gestes au maximum.
- [ ] Première enchère guidée, facultative et rejouable. Montrer comment scanner, enchérir, passer et calculer la marge. Pas de publicité pendant la découverte.
- [ ] Faire tourner la valise 3D, examiner les étiquettes et ouvrir les fermoirs au doigt. Prévoir un bouton équivalent et une illustration légère sur appareil peu puissant.
- [ ] Donner des indices cohérents avec le contenu. Au bilan, expliquer ce que l’indice permettait de déduire, afficher prix, frais, revente et bénéfice net.
- [ ] Sauvegarder le lot et les mises en solo. Après un appel, un tunnel ou une fermeture au moment du gain, reprendre le même lot ou retrouver le reçu sans double débit.
- [ ] Permettre de rejouer à solde nul, hors ligne et sans pub. Tester aussi le stockage plein et prévenir si la sauvegarde échoue.
- [ ] Vérifier son coupé, utilisation à une main, petites tailles d’écran, encoche, texte agrandi, contraste, lecteur d’écran et animations réduites.

### B · Donner une histoire aux trouvailles

- [ ] Choisir entre vendre, restaurer avec devis ou exposer au musée. Protéger les favoris contre une vente accidentelle et expliquer le traitement des doublons.
- [ ] Débloquer destinations, vitrines, titres et apparences par les collections. Afficher la prochaine récompense et la condition exacte.
- [ ] **Le vol disparu**. Une photo, une clé et une étiquette trouvées sur plusieurs trajets révèlent une consigne secrète. L’album conserve les indices et propose un indice gratuit après trois essais. Récompense proposée, une vitrine animée.
- [ ] Relier les missions et le passeport de la section 1 au bilan. Tester changement de fuseau, jour manqué, double clic et récupération différée. Les rappels sont facultatifs avec horaires silencieux.
- [ ] Mesurer sur des parties gratuites le temps avant la première amélioration et la fréquence des faillites. Ajuster les prix si un joueur sans achat ni pub reste bloqué.

### C · Comptes et continuité entre appareils

- [ ] Commencer en invité sans réseau. Expliquer le risque de perte avant désinstallation. Lier ensuite le profil à un compte sans écraser une sauvegarde existante.
- [ ] Tester Firebase Anonyme, e-mail vérifié, réinitialisation du mot de passe et Google sur Safari et Android. Prévoir le navigateur système ou le SDK natif pour Google sur Android.
- [ ] Afficher dernière synchronisation, conflits et profil actif. Tester deux appareils, déconnexion sur appareil partagé, changement de compte, export et suppression.
- [ ] Séparer les résultats locaux des soldes compétitifs validés par le serveur. Tester les règles Firebase avec deux comptes distincts et un visiteur anonyme.

### D · Rivalités et communauté

- [ ] Défi quotidien avec mêmes lots et budget pour tous. Partager le résultat sans dévoiler les lots aux amis qui n’ont pas encore joué.
- [ ] Salles publiques et privées par code, invitations, revanche, adversaires simulés identifiés, annulation si la salle reste vide.
- [ ] Le serveur tranche les égalités, valide mises, heure de fin et gains. Afficher la règle de départage. Tester deux mises simultanées et une reconnexion après adjudication.
- [ ] Ligues, classements amis et monde, saisons et historique. Expliquer promotions, remises à zéro et récompenses. Surveiller ententes et scores anormaux.
- [ ] Réactions rapides puis chat de salle et de clan. Avant ouverture, définir les protections par âge, le filtrage, les limites de fréquence, le blocage, les signalements et les recours. Messages privés désactivés par défaut.
- [ ] Clans avec rôles, défis communs, succession du responsable et visites de musées à visibilité réglable.

### E · Avant toute transaction réelle

- [ ] Afficher prix final, devise, contenu, durée et conditions. Distinguer cadeaux, achat permanent sans pubs imposées et pass saisonnier. Prévoir un parcours gratuit complet.
- [ ] Utiliser les achats de test des plateformes. Vérifier les reçus côté serveur, restaurer les droits permanents et traiter annulation, paiement en attente, remboursement et achat interrompu.
- [ ] Proposer la vidéo bonus avec gain annoncé. Tester absence de pub, interruption, retour tardif et notification en double. Ne créditer qu’une fois et permettre de continuer sans vidéo.
- [ ] Conserver les valises mystères accessibles avec les seules pièces gagnées en jeu. Aucun avantage acheté en classé. Vérifier les obligations de chaque marché avant publication.

### F · Exploitation et administration futures

- [ ] Ajouter le bouton Lost & Rich dans Mon espace sur Thynext. Vérifier la session et les droits propres au jeu côté serveur, y compris lors d’un accès direct.
- [ ] Prévoir une API pour Hermes local avec identité révocable, lecture seule au départ, quotas, simulation, journal et suspension. Exiger une validation humaine pour envois collectifs, changements de prix et sanctions. Réserver la suppression au propriétaire.
- [ ] Relier assistance, compensations et courrier de la section 3. Tester un envoi limité avant diffusion et pouvoir arrêter une campagne.
- [ ] Prévoir alertes de panne et de coûts, sauvegardes avec essai de restauration, maintenance, désactivation ciblée des fonctions et retour à une version stable.
- [ ] Suivre avec les consentements appropriés le tutoriel, la première victoire, les abandons, les retours à J1/J7, les erreurs, les revenus et les remboursements. Exclure les messages et adresses e-mail des statistiques.
- [ ] Avant diffusion publique, vérifier confidentialité, durées de conservation, âge cible, licences, fiches de boutique, support, signature de production et mise à jour depuis la version précédente.

Utiliser la [fiche de vérification](RELEASE_CHECKLIST.md) à chaque livraison.
