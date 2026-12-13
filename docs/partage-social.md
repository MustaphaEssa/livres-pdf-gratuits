# Partage automatique sur Instagram, Pinterest et TikTok

`scripts/social-post.ts` publie au plus un livre par réseau à chaque passage.
`scripts/facebook-post.ts` (Facebook) reste inchangé. Un réseau sans identifiants est ignoré.

Les identifiants et jetons se saisissent **sur le serveur, par vous** : ne les envoyez ni
dans une conversation ni dans git.

## Essayer sans rien publier

```bash
SOCIAL_DRY_RUN=1 ./node_modules/.bin/tsx scripts/social-post.ts
```

L'image publiée se voit à l'adresse `/social/<réseau>/<slug-du-livre>.jpg`.

## Instagram (le plus simple : même application que Facebook)

Le compte `free_pdf_ebooks` est déjà professionnel et relié à la page Facebook.

1. Dans l'[explorateur de l'API Graph](https://developers.facebook.com/tools/explorer),
   choisissez l'application `livrespdfgratuits`, ajoutez `pages_show_list`,
   `pages_read_engagement`, `pages_manage_posts`, `instagram_basic` et
   `instagram_content_publish`, générez le jeton et autorisez la page du site.
2. Sur le serveur : `./node_modules/.bin/tsx scripts/social-auth.ts instagram`, puis collez
   le jeton et la clé secrète de l'application (rien ne s'affiche).

L'assistant obtient le jeton de page permanent, vérifie ses droits, remplace
`FACEBOOK_PAGE_TOKEN`, montre la première publication et demande avant d'activer Instagram.

Les liens ne sont pas cliquables dans les légendes : le texte renvoie au lien de la bio.

## Pinterest par flux RSS (sans validation de l'application)

Pinterest lit `https://livrespdfgratuits.com/pinterest/fr.xml` et `/pinterest/en.xml`, et crée
les épingles lui-même sous 24 h. Avec `PINTEREST_VIA_RSS=1`, `social-post.ts` ajoute un livre au
flux au lieu d'appeler l'API (quota `PINTEREST_PER_DAY`).

1. Revendiquez le site dans Pinterest (compte professionnel).
2. Sur ordinateur : Paramètres → Créer des épingles en masse → Publication automatique →
   Connecter un flux RSS, une fois par langue.

## Pinterest par l'API

1. Créez une application sur <https://developers.pinterest.com> avec le compte professionnel.
   Adresse de retour : `https://livrespdfgratuits.com/api/social/callback`.
2. `./node_modules/.bin/tsx scripts/social-auth.ts pinterest config` (identifiant et clé).
3. `… pinterest url`, autorisez, puis `… pinterest code <code>`.
4. `… pinterest boards`, puis `… pinterest board <id>`.

**Accès « Trial » : les épingles ne sont visibles que par vous.** Pour qu'elles soient
publiques, demandez l'accès « Standard » (vidéo de démonstration montrant la connexion et la
création d'une épingle). Le jeton se renouvelle tout seul si le script tourne au moins tous
les 60 jours.

## TikTok

Le script envoie des **brouillons** : TikTok vous notifie et vous publiez depuis
l'application. La publication directe et publique exige un audit par TikTok.

1. Créez une application sur <https://developers.tiktok.com> avec « Content Posting API » et
   les autorisations `user.info.basic` et `video.upload` (le mode « Sandbox » permet
   d'essayer avec votre compte).
2. Vérifiez la propriété de l'adresse `https://livrespdfgratuits.com/social/` (rubrique
   « URL properties ») : sans cela TikTok refuse les images.
3. Adresse de retour : `https://livrespdfgratuits.com/api/social/callback`.
4. `./node_modules/.bin/tsx scripts/social-auth.ts tiktok config` (clé et secret).
5. `./node_modules/.bin/tsx scripts/social-auth.ts tiktok url`, puis `… tiktok code <code>`.

## Cron

En place sur le serveur (ligne séparée de celle de Facebook, qui passe toutes les 3 h) :

```cron
30 */2 * * * cd /home/vcp/livrespdfgratuits && ./node_modules/.bin/tsx scripts/social-post.ts >> /home/vcp/social-post.log 2>&1
```

## Réglages

| Variable | Défaut |
|---|---|
| `SOCIAL_NETWORKS` | `instagram,pinterest,tiktok` |
| `INSTAGRAM_PER_DAY` / `PINTEREST_PER_DAY` / `TIKTOK_PER_DAY` | 2 / 6 / 2 (0 = désactivé) |
| `INSTAGRAM_LANGS` / `PINTEREST_LANGS` / `TIKTOK_LANGS` | `en` / `en,fr` / `en` (fr et en disponibles) |
| `SOCIAL_REDIRECT_URI` | `<site>/api/social/callback` |
| `PINTEREST_API_URL` | `https://api.pinterest.com/v5` |

Les livres déjà publiés sont notés dans la table `SocialShare` (un par réseau). Les
publications faites à la main avant ce script n'y figurent pas.
