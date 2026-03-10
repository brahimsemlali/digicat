# Application de gestion d'offres de carrelage

Application web moderne et responsive pour présenter et gérer les produits de carrelage par catégories commerciales:

- Offre de stock
- Liquidation
- Promotion
- Outlet

Toute l'interface utilisateur est en français.

## Stack

- React + TypeScript + Vite
- React Router
- Supabase (base de données, authentification, stockage images)
- Sonner (notifications)

## Fonctionnalités

### Espace public

- Connexion obligatoire pour accéder à l'application
- Accueil avec 4 cartes catégories
- Compteur de produits par catégorie
- Liste des produits par catégorie
- Recherche par nom/référence/description
- Cartes produits avec image, quantité, catégorie, référence et description
- Bouton WhatsApp \"Demander ce produit\" sur chaque carte produit avec message prérempli

### Espace admin (protégé)

- Connexion admin via Supabase Auth
- Tableau de bord (stats rapides)
- CRUD complet produits
- Gestion de la taille / format du carrelage
- Marquage admin des produits vendus
- Changement de catégorie
- Mise à jour quantité m²
- Upload d'image avec aperçu
- Filtre par catégorie
- Confirmation avant suppression

## Structure des fichiers

- `src/App.tsx`: routes principales
- `src/layouts/AppShell.tsx`: layout global + navigation
- `src/pages/public/*`: pages côté utilisateur
- `src/pages/admin/*`: pages admin protégées
- `src/components/*`: composants UI réutilisables
- `src/lib/supabase.ts`: client Supabase
- `src/lib/auth.ts`: vérification du rôle admin
- `src/lib/products.ts`: services produits + upload image
- `supabase/schema.sql`: schéma DB + RLS + policies
- `supabase/migrations/20260310_add_size_and_sold_to_products.sql`: migration pour base existante
- `supabase/storage.sql`: bucket et policies stockage

## Variables d'environnement

Créer un fichier `.env` à partir de `.env.example`:

```bash
cp .env.example .env
```

Variables requises:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## Mise en place Supabase

1. Exécuter le contenu de `supabase/schema.sql` dans l'éditeur SQL Supabase.
2. Exécuter le contenu de `supabase/storage.sql`.
3. Créer un utilisateur admin via Supabase Auth.
4. Marquer cet utilisateur admin:

```sql
update public.profiles
set is_admin = true
where id = 'UUID_DE_L_UTILISATEUR';
```

## Lancer le projet

```bash
pnpm install
pnpm dev
```

Vérifications:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm e2e
```

## Notes

- Tous les utilisateurs doivent se connecter pour accéder aux pages publiques.
- Les utilisateurs non admin ne peuvent pas accéder aux routes `/admin/*`.
- Les produits sont lisibles publiquement, mais modifiables uniquement par admin (RLS).
- Les images sont stockées dans le bucket public `product-images`.
