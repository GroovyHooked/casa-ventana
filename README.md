# Finca Ventanas

Site vitrine et de demande de réservation bilingue (**EN / FR**) pour **Finca Ventanas**, une villa privée entre océan Pacifique et forêt tropicale à **Cabo Matapalo** (péninsule d’Osa, Puntarenas, Costa Rica).

- **Capacité** : 3 suites privées, jusqu’à 6 voyageurs
- **Équipements** : piscine à débordement sans chlore (traitée au peroxyde d’hydrogène), autonomie solaire et eau pure, potager biologique sous serre et poulailler
- **Saisons & tarifs** : Haute Saison (décembre à avril, 890 \$ / nuit, min. 3 nuits) · Saison Verte (mai à novembre, 690 \$ / nuit, min. 3 nuits)

---

## Stack technique

- **Framework** : [Next.js 15](https://nextjs.org/) (App Router, `output: 'standalone'`)
- **UI** : React 19, TypeScript 5, Tailwind CSS v4, `motion`, `lucide-react`
- **Emails** : [Resend](https://resend.com/) (`POST /api/booking`)
- **Disponibilités** : flux iCal Airbnb (`GET /api/availability`)
- **Outillage galerie** : Node.js + [`@google/genai`](https://www.npmjs.com/package/@google/genai) (optionnel, pour les légendes bilingues)
- **Qualité** : ESLint 9

---

## Fonctionnalités principales

- **Routage bilingue (`en` / `fr`)** avec balises `hreflang`, métadonnées OpenGraph, `sitemap.ts`, `robots.ts`, `manifest.ts` et données structurées JSON-LD (`components/StructuredData.tsx`).
- **Guides locaux & pages légales** :
  - `/en/osa-peninsula-corcovado` · `/fr/peninsule-osa-corcovado`
  - `/en/getting-to-cabo-matapalo` · `/fr/acces-cabo-matapalo`
  - `/en/privacy` · `/fr/confidentialite`
  - `/en/terms` · `/fr/conditions` (également consultables en modal via `LegalModal`)
- **Calendrier de disponibilités en temps réel** : synchronisation du flux `.ics` Airbnb avec mise en cache CDN (`s-maxage=1800, stale-while-revalidate=3600`) et prise en compte du fuseau horaire du Costa Rica (`UTC-6`).
- **Demande de réservation** : formulaire modal (`BookingModal`) avec validation côté client et serveur, calcul de séjour (saison, nuits minimum, estimation), options de conciergerie (chef privé, yoga, transfert aéroport, courses), champ honeypot anti-spam et notification email via Resend.
- **Galerie photo optimisée** : 190 photos dans `public/images/gallery/` réparties en 3 catégories (`exterieurs`, `interieurs`, `domaine`), lightbox interactive et optimisation automatique AVIF/WebP via `next/image`.
- **Analytics (optionnel)** : intégration Google Analytics 4 si `NEXT_PUBLIC_GA_MEASUREMENT_ID` est défini.

---

## Structure du projet

```text
app/
  (root)/                    # Redirection / entrée racine
  [locale]/                  # Pages localisées (en, fr) : accueil, guides, pages légales
  api/
    availability/route.ts    # GET — Proxy et parsing du flux iCal Airbnb
    booking/route.ts         # POST — Validation et envoi email via Resend
  manifest.ts                # Web app manifest
  robots.ts                  # Règles robots.txt
  sitemap.ts                 # Sitemap XML multilingue
  icon.tsx / apple-icon.tsx  # Icônes générées dynamiquement
components/                  # Sections UI, modales (Booking, Lightbox, Legal), calendrier, SEO
hooks/                       # Hooks React (use-availability, use-mobile)
lib/
  availability.ts            # Règles de saison, durée min., tarifs et calcul de séjour
  ical.ts                    # Parsing du flux iCal (.ics) et expansion de plages de dates
  i18n.tsx / translations.ts # Contexte i18n et dictionnaires FR/EN
  guides-data.ts             # Contenu bilingue des guides locaux
  villa-data.ts              # Données de la villa, suites, espaces et galerie photo
  site-config.ts             # Constantes globales, chemins localisés et coordonnées
scripts/
  import-gallery.mjs         # Script d’optimisation et d’import de photos dans la galerie
public/images/gallery/       # Photos optimisées de la villa et du domaine
design/                      # Maquettes HTML et prompt de référence
```

---

## Installation & développement

### Prérequis

- Node.js 20+
- npm

### Démarrer en local

```bash
npm install
cp .env.example .env.local
# Renseignez les variables d'environnement dans .env.local
npm run dev
```

L’application est ensuite accessible sur [http://localhost:3000](http://localhost:3000).

---

## Variables d’environnement

Consultez [`.env.example`](.env.example) pour le modèle complet :

| Variable | Requis | Rôle |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommandé | URL canonique de production (ex. `https://fincaventanas.com`) pour les métadonnées, `hreflang`, sitemap et OpenGraph. |
| `AIRBNB_ICAL_URL` | Pour le calendrier | URL privée du flux iCal (`.ics`) Airbnb. Variable **serveur uniquement**, ne jamais la commiter. |
| `RESEND_API_KEY` | Pour les réservations | Clé API [Resend](https://resend.com/api-keys) utilisée par `POST /api/booking`. |
| `BOOKING_RECIPIENT_EMAIL` | Pour les réservations | Adresse email destinataire des demandes de disponibilité. |
| `BOOKING_FROM_EMAIL` | Optionnel | Expéditeur Resend (ex. `Finca Ventanas <concierge@fincaventanas.com>` ; `onboarding@resend.dev` en test). |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optionnel | Identifiant Google Analytics 4 (`G-XXXXXXXXXX`). |
| `GEMINI_API_KEY` | Optionnel | Clé API Gemini utilisée pour les appels serveur / la génération de légendes via `scripts/import-gallery.mjs`. |
| `APP_URL` | Optionnel | URL publique de l’application (utilisée dans les environnements Cloud Run / AI Studio). |

---

## Scripts disponibles

| Commande | Description |
| --- | --- |
| `npm run dev` | Lance le serveur de développement Next.js. |
| `npm run build` | Compile l’application pour la production (`output: 'standalone'`). |
| `npm run start` | Démarre le serveur de production compilé. |
| `npm run lint` | Exécute ESLint sur le projet. |
| `npm run clean` | Nettoie le cache Next.js (`next clean`). |
| `npm run gallery:import` | Importe et optimise un dossier de photos dans `public/images/gallery/` et met à jour `lib/villa-data.ts`. |

### Importer de nouvelles photos dans la galerie

```bash
npm run gallery:import -- <dossier-source> [options]
```

Options principales de [`scripts/import-gallery.mjs`](scripts/import-gallery.mjs) :

- `--max <px>` : dimension maximale du plus grand côté (défaut : `1600`)
- `--quality <1-100>` : qualité JPEG (défaut : `82`)
- `--category <cat>` : force la catégorie (`exterieurs`, `interieurs` ou `domaine`)
- `--no-ai` : génère les légendes depuis les noms de fichiers sans appeler Gemini
- `--model <name>` : modèle Gemini (défaut : `gemini-2.5-flash` ou `$GEMINI_MODEL`)
- `--concurrency <n>` : nombre d’appels Gemini en parallèle (défaut : `3`)
- `--overwrite` : ré-optimise les fichiers déjà présents
- `--dry-run` : simule l’exécution sans écrire de fichiers

---

## Déploiement

Le projet est configuré avec `output: 'standalone'` dans [`next.config.ts`](next.config.ts), ce qui permet un déploiement aussi bien sur Vercel que sur Google Cloud Run ou tout hébergeur Node.js.
Pensez à configurer `RESEND_API_KEY`, `BOOKING_RECIPIENT_EMAIL`, `BOOKING_FROM_EMAIL`, `AIRBNB_ICAL_URL` et `NEXT_PUBLIC_SITE_URL` dans l’environnement cible.
