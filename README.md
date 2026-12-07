# MiraBoard — Landing page

Site marketing pour un service de **fake dashboards** (Shopify, Stripe, Revolut, etc.), inspiré du concept de DashSim mais avec un **thème et un design complètement différents**.

## Design

- **Thème** : Light / clean, accents émeraude-teal
- **Typo** : Inter + Instrument Serif
- **Ambiance** : Premium, claire, orientée créateurs de contenu
- **Différent de DashSim** : pas de dark blue, pas de glassmorphism sombre, structure et hiérarchie visuelle distinctes

## Contenu

- Hero avec preview cards
- Catalogue des dashboards
- Section « Pourquoi nous »
- Comment ça marche (4 étapes)
- Pour qui (audiences)
- FAQ accordéon
- CTA final
- Footer complet avec disclaimers légaux

## Lancer localement

Ouvre simplement `index.html` dans un navigateur, ou :

```bash
# Avec un serveur local (recommandé)
npx serve .
# ou
python3 -m http.server 3000
```

Puis va sur http://localhost:3000

## Déploiement

Compatible Vercel, Netlify, Cloudflare Pages, GitHub Pages, etc.

```bash
# Exemple Vercel
vercel
```

## Notes importantes

- Ceci est une **landing page statique**. Les boutons « Créer mon compte » / « Voir l’offre » pointent vers des ancres ou des `#` pour le moment.
- Les vrais simulateurs pixel-perfect (Shopify admin, Stripe dashboard, etc.) ne sont **pas inclus**. C’est un projet beaucoup plus lourd (reverse UI + maintenance).
- Les disclaimers légaux sont présents et doivent être conservés / renforcés si tu commercialises le service.
- Usage responsable uniquement.

## Prochaines étapes possibles

1. Ajouter de vraies pages produit (`/shopify`, `/stripe`…)
2. Intégrer un vrai système d’auth + paiement (Stripe)
3. Construire les simulateurs eux-mêmes (le cœur du produit)
4. Ajouter un vrai blog / statut / support

---

Créé pour démonstration. Non affilié à Shopify, Stripe, Revolut, Apple ou toute autre marque mentionnée.
