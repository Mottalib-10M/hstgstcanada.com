# Testeur 3 : Denise, 61 ans, retraitée à Québec

Question : « J'ai payé 287,44 $ chez un réparateur. Est-ce que les taxes sont correctes ? »
Base : les 32 captures du lot, rien d'autre.

## 1. Concept

- **Après 5 secondes** : une page pour calculer les taxes du Québec. Le titre « Calcul des taxes au Québec en 2026 : TPS et TVQ, ligne par ligne » correspond à ce qu'elle a vu dans Google. Elle est au bon endroit. Le nom « HST GST Canada » en haut la surprend : c'est de l'anglais, et elle ne sait pas si c'est le gouvernement.
- **Après 2 minutes** : elle tape ce qu'elle a payé, et le site retrouve le prix avant taxes et chaque taxe. Elle compare avec son reçu.
- **Clair ?** Oui pour l'essentiel. **Pour qui ?** Toute personne qui a une facture ; le bas du menu (« Entreprises ») n'est pas pour elle et le dit bien : « Si vous vendez et facturez la taxe ».
- **Bénéfice concret** : 250,00 $ de réparation, 12,50 $ de TPS, 24,94 $ de TVQ, 37,44 $ de taxes, total 287,44 $. Si son reçu montre ces chiffres, les taxes sont bonnes.

## 2. « Tout le monde peut-il comprendre ? »

**Oui pour le calcul, non pour les textes du dessous.** Ça décroche à quatre endroits :

1. « TPS » et « TVQ » ne sont écrits en toutes lettres nulle part dans ce qu'elle voit. Elle les reconnaît de ses reçus, sans savoir ce qu'ils veulent dire.
2. Le bouton « Enlever » : enlever quoi ? Elle ne veut rien enlever, elle veut vérifier.
3. Après le résultat, aucune phrase ne répond à « est-ce correct ? ». Elle doit conclure seule.
4. « Pourquoi 10,00 $ ne peut pas être un total au Québec » et « Une étape ou deux à la caisse » : « teneurs de livres », « ventilant un total rond », « arrondir le taux à deux décimales ». Elle arrête de lire.

## 3. Parcours écran par écran

**Son cas, page du Québec**

| Écran | Compris | Coince |
|---|---|---|
| `05-…-1` | Titre, « le total d'un reçu pour les enlever », « Total payé, taxes comprises », Québec déjà choisi. 287,44 avec la virgule, comme elle l'écrit. | La réponse « 250,00 $ » est au-dessus des questions : elle la croise avant d'avoir compris d'où elle sort. Le montant des taxes, ce qu'elle cherche, n'est pas sur ce premier écran. « Ajouter / Enlever » sans complément. |
| `05-…-suite1` | Le détail ligne par ligne se lit comme un reçu. C'est le meilleur écran. | « Ce que vous achetez » alors que c'est déjà payé. « Aujourd'hui : 14,975 % » sous « Taux à la date de la facture » : sa facture n'est pas d'aujourd'hui. « Total à payer 287,44 $ » : « Comment ça, à payer ? J'ai déjà payé ! » « Prix avant taxes 250,00 $ » écrit deux fois de suite. |
| `05-…-suite2` | « Comparez ces montants aux lignes de taxe de votre reçu » : enfin quoi faire. « Revenu Québec » la rassure. | Rien sur ce qu'elle fait si les montants diffèrent, ou si son reçu ne montre pas les taxes. « Radif Partners » : qui est-ce ? « estimation, pas un conseil fiscal » jette un doute sur un calcul pourtant exact. |
| `05-…-suite3` | « Une facture du Québec montre normalement les deux taxes séparément » : phrase très utile pour elle. Exemples 50, 100 et 1 200 $ clairs. | L'information utile est noyée au milieu du paragraphe. |
| `05-…-suite4` | Presque rien. | Le titre inquiète : « J'ai déjà vu des prix ronds, c'était une arnaque ? » Texte de comptable. |
| `05-…-suite5` | « Aucune des deux n'est une erreur » : un cent d'écart est normal. | Il faut lire tout le paragraphe pour l'apprendre. Puis « Vérifiez un total québécois » avec « 10 $ » : est-ce qu'elle doit recommencer ? |
| `05-…-suite6` | L'encadré jaune « pas votre résultat » évite une confusion. | 8,70 + 0,44 + 0,87 = 10,01 $, pas 10 $. Le texte promet que l'outil « vous dit quand il n'existe pas de réponse exacte », or aucun message ne s'affiche ici et la ligne du total manque. |
| `05-…-replis-1`, `-suite1` | Les provinces en français ; « Article ou service courant » déjà choisi. | Le mot « réparation » n'apparaît nulle part. Elle suppose que c'est un « service courant ». |
| `05-…-replis-suite2` | Même résultat que plus haut. | « Comment c'est calculé » et « Méthode de calcul » à quelques lignes l'un de l'autre : même chose ou pas ? |
| `05-…-replis-suite3` | Exemple sur 100 $. | Long bloc sans coupure : arrondis, « ISBN », entreprises. Rien pour elle. |

**Menus**

| Écran | Compris | Coince |
|---|---|---|
| `06-menu-1`, `-suite1` | Français, « Votre province : Québec », « Pour un achat, un reçu ou une facture ». | « Calcul de la TVH » en premier : sigle inconnu, pas une taxe du Québec. « Calcul inverse des taxes » : elle ne devine pas que c'est son cas. Aucune ligne « Vérifier un reçu ». « Crédits de taxe sur les intrants » : charabia, mais rangé sous « Entreprises ». |
| `02-menu-1`, `-suite1` | Même disposition, en anglais. | Elle ne le lit pas. |

**Accueil (en anglais)**

| Écran | Compris | Coince |
|---|---|---|
| `01-accueil-1`, `-replis-1` | Même allure que la page française ; bouton « FR ». | Tout est en anglais, « GST, HST, PST and QST » : quatre sigles dans le titre. Si elle tape l'adresse du site, elle tombe ici et peut repartir. « FR » est petit et n'est pas écrit « Français ». |
| `01-accueil-suite1`, `-replis-suite1`, `-replis-suite2` | Bouton « Quebec », 14.975%. | « Small supplier limit $30,000 » ne la concerne pas. |
| `01-accueil-suite2` à `-suite5`, `-replis-suite3` | Un tableau par province. | Treize blocs à faire défiler, Québec en onzième. « Divisor 1.14975 » : aucune idée. |
| `01-accueil-suite6` à `-suite9` | Les chiffres seulement. | Longs textes en anglais. Elle n'irait pas jusque-là. |
| `01-accueil-suite10` à `-suite12` | Rien. | Entreprises, budget fédéral, 2027 : hors de sa question. |

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile ? | Évidence |
|---|---|---|---|---|
| Taper le total payé | Oui | Oui, « Total payé, taxes comprises » est parfait | Oui | 5/5 |
| Ajouter / Enlever | Oui | À moitié, il faut relire l'introduction | Indispensable | 3/5 |
| Province | Oui, déjà remplie | Oui | Oui | 5/5 |
| Ce que vous achetez | Oui | À peu près, pas de mot « réparation » | Moyen | 3/5 |
| Taux à la date de la facture | Oui | Non, « Aujourd'hui » la trouble | Non pour elle | 2/5 |
| Résultat du haut | Oui | Oui, mais placé avant les questions | Oui, sans le montant des taxes | 3/5 |
| Détail ligne par ligne | Oui, en descendant | Oui, sauf « Total à payer » | Très utile | 4/5 |
| Copier le lien / Imprimer | Oui | Imprimer oui, « Copier le lien » peu | Imprimer oui | 3/5 |
| « Vérifiez un total québécois » (second outil) | Tard | Non, double du premier | Non | 2/5 |
| Menu | Oui | En partie | Peu | 3/5 |
| Changement de langue | Petit « EN » / « FR » | Moyennement | Oui si elle arrive sur l'anglais | 3/5 |

## 5. Enchaînement et navigation

- De Google à la page, puis au résultat : direct. Pas d'inscription, pas de courriel demandé, pas de publicité visible sur les captures. Pour une personne méfiante, c'est important.
- L'ordre est bon : montant, détail, « Étape suivante ». Mais cette étape s'arrête trop tôt : elle ne dit pas quoi conclure.
- Sous le résultat, la page glisse vite de « votre reçu » à des subtilités de caisse enregistreuse. Le second outil, réglé sur 10 $, donne l'impression de repartir à zéro.
- L'adresse nue du site mène à l'accueil anglais. Les captures ne montrent pas l'accueil français, donc je ne peux pas dire où mène « Accueil » depuis sa page.

## 6. Difficultés classées

1. **Pas de conclusion à sa question** (`05-…-suite2`). Elle a les chiffres, mais personne ne lui dit « c'est correct si… » ni quoi faire sinon.
   Remplacement : « **Vérifiez votre reçu :** il devrait montrer 12,50 $ de TPS et 24,94 $ de TVQ. Un écart d'un cent est normal. Si l'écart est plus grand, demandez une explication au commerçant. »
2. **« Enlever » ne dit pas quoi** (`05-…-1`). Elle hésite et risque de rester sur « Ajouter », donc d'obtenir un total faux et plus élevé.
   Remplacement : « Ajouter les taxes à un prix » / « Retrouver les taxes d'un total payé ».
3. **Sigles jamais expliqués** (toute la page).
   Remplacement, sous le titre ou dans le détail : « TPS (taxe fédérale sur les produits et services) » et « TVQ (taxe de vente du Québec) ».
4. **« Total à payer » pour une somme déjà payée** (`05-…-suite1`). Moment d'inquiétude pour quelqu'un qui craint l'arnaque.
   Remplacement, quand « Enlever » est choisi : « Total payé ». De même, « Ce que vous avez acheté ».
5. **Le montant des taxes manque sur le premier écran** (`05-…-1`). Elle voit 250,00 $, pas 37,44 $.
   Remplacement dans le bandeau du haut : « Prix avant taxes 250,00 $ · Taxes 37,44 $ ».
6. **Qui est derrière le site ?** (`05-…-1`, `05-…-suite2`). Nom anglais avec « Canada », auteur inconnu, et « estimation ».
   Remplacement : « Site indépendant et gratuit, sans lien avec le gouvernement. Taux vérifiés auprès de Revenu Québec. Ce calcul ne remplace pas un conseil fiscal. »
7. **L'exemple à 10 $ contredit le texte** (`05-…-suite4` à `-suite6`). Les lignes font 10,01 $, sans avertissement, alors que la page promet d'avertir.
   Remplacement, sous le résultat : « Aucun prix ne donne exactement 10,00 $. Le plus proche, 8,70 $, donne 10,01 $. » Ajouter la ligne du total, ou retirer ce second outil.
8. **Date et type d'achat** (`05-…-suite1`). « Aujourd'hui » pour une facture passée, et pas de « réparation ».
   Remplacement : « Taux actuel, depuis 2013 : 14,975 % » et « Article ou service courant (réparation, meuble, appareil…) ».

## 7. À garder

- Le titre et l'introduction : « le total d'un reçu », « comme sur une facture québécoise ».
- « Total payé, taxes comprises » : impossible de se tromper.
- Québec déjà choisi, la virgule acceptée, le signe $ après le montant.
- Le détail ligne par ligne, qui retombe exactement sur 287,44 $.
- « Comparez ces montants aux lignes de taxe de votre reçu. »
- Le lien vers Revenu Québec.
- « Une facture du Québec montre normalement les deux taxes séparément » : à remonter près du résultat.
- « pas votre résultat » sur l'exemple.
- Les gros caractères et l'absence de demande de renseignements personnels.

## 8. Notes

Clarté : 8/10
Facilité : 7/10
Utilité : 8/10

- Clarté : dès le premier écran, elle sait que la page calcule les taxes du Québec à partir d'un reçu. Les sigles et le nom anglais empêchent mieux.
- Facilité : le résultat vient vite, mais elle hésite sur « Enlever » et doit descendre pour voir les taxes.
- Utilité : les montants exacts de son reçu sont là. Il manque la phrase qui conclut.
