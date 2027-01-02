# Finca Ventanas

Site vitrine et de demande de réservation bilingue (**EN / FR**) pour **Finca Ventanas**, une villa privée entre océan Pacifique et forêt tropicale à **Cabo Matapalo** (péninsule d’Osa, Puntarenas, Costa Rica).

> **Dépôt privé / site officiel** : ce projet n’est pas un modèle open-source destiné à être forké ou réutilisé.

- **Capacité** : 3 suites privées, jusqu’à 6 voyageurs
- **Équipements** : piscine à débordement sans chlore (traitée au peroxyde d’hydrogène), autonomie solaire et eau pure, potager biologique sous serre et poulailler
- **Saisons & tarifs** : Haute Saison (décembre à avril, 890 \$ / nuit, min. 3 nuits) · Saison Verte (mai à novembre, 690 \$ / nuit, min. 3 nuits)

---

## Stack technique

- **Framework** : [Next.js 15](https://nextjs.org/) (App Router, `output: 'standalone'`)
- **UI** : React 19, TypeScript 5, Tailwind CSS v4, `motion`, `lucide-react`
- **Emails** : [Resend](https://resend.com/) (`POST /api/booking`)
- **Disponibilités** : flux iCal Airbnb (`GET /api/availability`)
- **Outillage galerie** : Node.js + [`@google/genai`](https://www.npmjs.com/package/@google/genai) (légendes bilingues)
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
- **Analytics** : intégration Google Analytics 4.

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
  import-gallery.mjs         # Script interne d’optimisation et d’import de photos
public/images/gallery/       # Photos optimisées de la villa et du domaine
design/                      # Maquettes HTML et prompt de référence
```

---

## Déploiement

Le projet est configuré avec `output: 'standalone'` dans [`next.config.ts`](next.config.ts).
