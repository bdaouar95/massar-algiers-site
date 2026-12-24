# Site Massar 2027 (direction « Nuit & Or »)

Site statique bilingue français / arabe, sans outil de construction. En ligne sur https://massar-agency.com (GitHub Pages, domaine acheté chez Hostinger le 02/12/2026, renouvellement à 19,99 $ en déc. 2027 : transférer chez Cloudflare avant). Dépôt public `massar-algiers-site` : ne jamais rien y mettre de privé. Le fichier `CNAME` (nom de domaine) ne doit jamais être supprimé.

## Les pages

| Page | Fichiers | Contenu |
|---|---|---|
| Accueil | `index.html`, `landing.js`, `landing.css` | Les 4 univers, pourquoi nous, méthode, FAQ, contact |
| Études | `etudes.html`, `etudes.js`, `etudes.css` | 7 pays, film « Mama, j'y suis », nos étudiants, consultation gratuite |
| Travail en Europe | `travail.html`, `travail.js` | 6 pays, profils, services, engagements, profil gratuit |
| Voyages & billetterie | `voyages.html`, `voyages.js` | 4 destinations, billets avion et bateau, visas, devis gratuit |
| Omra | `omra.html`, `omra.js`, `omra.css` | Inclus, hôtels, chambres, devis gratuit |

`univers.css` complète les pages Travail et Voyages. Tous les textes FR et AR sont en haut de chaque fichier `.js` (objet `C`).

## Règles à ne jamais casser

- Aucun frais d'agence affiché. Aucun prix ni date pour la Omra et les voyages (devis sur WhatsApp)
- Jamais « visa garanti », « admission garantie » ou « emploi garanti »
- Études : ne pas écrire que le visa n'est pas garanti, mettre en avant « des pays parmi les plus ouverts aux étudiants algériens »
- Travail : on vend des services (dossier, traductions, rendez-vous, visa, billet, accueil), jamais « un contrat de travail »
- Crédits des photos Wikimedia obligatoires (liste `CREDITS` dans `etudes.js` et `voyages.js`)
- Illustrations Higgsfield (`assets/img`, `assets/omra`) : jamais présentées comme des photos de clients

## Numéros (mis à jour le 24/12/2026)

- Principal partout : 0660 44 71 67 (WhatsApp)
- Études et Travail : 0660 44 71 67 (numéro unique)
- Voyages et Omra : 2e numéro 0660 88 42 29

## Après chaque modification

Changer le numéro `?v=` des fichiers CSS et JS dans les pages HTML (la date du jour), sinon les téléphones gardent l'ancienne version. Puis `/commit` pour mettre en ligne.

## Aperçus de partage (WhatsApp, Facebook)

Images 1200 × 630 dans `assets/og/`. Les adresses `og:image`, `og:url` et `canonical` sont écrites en entier : à changer si le domaine change.

## Dossiers d'images

- `assets/img` : accueil et univers (Higgsfield)
- `assets/etudes` : universités (Wikimedia) et `nos-etudiants` (vraies photos, avec accord)
- `assets/voyages` : destinations (Wikimedia)
- `assets/omra` : illustrations Omra (Higgsfield)
- `assets/video` : vidéos de fond et film « Mama, j'y suis »
- `assets/og` : aperçus de partage
- `assets/logo` : symbole du logo (marine, blanc, noir, avatar rond)
