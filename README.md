# 🚀 WINK - Inscription Entreprise

Interface d'inscription en plusieurs étapes pour la création de comptes entreprise WINK, développée avec Nuxt 4 et Nuxt UI.

## ✨ Fonctionnalités

- **Processus d'inscription en 2 étapes** avec barre de progression visuelle
- **Prévisualisation en temps réel** : dashboard mockup qui se met à jour pendant la saisie
- **Internationalisation** : Support français et anglais avec changement de langue dynamique
- **Gestion d'état** : Pinia pour la persistance des données entre les étapes
- **Upload de fichiers simulé** : Photo de profil et logo d'entreprise
- **Validation de formulaire** : Vérification des champs obligatoires
- **Design moderne** : Interface clean avec Nuxt UI et Tailwind CSS
- **Mode clair verrouillé** : Expérience visuelle cohérente

## 📋 Structure du Projet

```
wink_test_v1/
├── app/
│   ├── components/
│   │   ├── Stepper.vue              # Barre de progression des étapes
│   │   ├── Preview.vue              # Prévisualisation du dashboard
│   │   └── LanguageSwitcher.vue     # Sélecteur de langue FR/EN
│   ├── pages/
│   │   ├── index.vue                # Page d'accueil (redirection)
│   │   └── signup/
│   │       ├── step-1.vue           # Étape 1 : Informations personnelles
│   │       └── step-2.vue           # Étape 2 : Informations entreprise
│   ├── layouts/
│   │   └── default.vue              # Layout principal avec header
│   ├── composables/
│   │   └── useSignupStore.ts        # Store Pinia pour l'état global
│   └── assets/
│       └── css/
│           └── main.css             # Styles globaux
├── i18n/
│   └── locales/
│       ├── fr.json                  # Traductions françaises
│       └── en.json                  # Traductions anglaises
├── public/
│   └── wink.png                     # Logo WINK
└── nuxt.config.ts                   # Configuration Nuxt
```

## 🛠️ Stack Technique

- **Framework** : [Nuxt 4.2.1](https://nuxt.com/)
- **UI Components** : [@nuxt/ui 4.1.0](https://ui.nuxt.com/)
- **Styling** : [Tailwind CSS](https://tailwindcss.com/)
- **État** : [Pinia](https://pinia.vuejs.org/)
- **i18n** : [@nuxtjs/i18n](https://i18n.nuxtjs.org/)
- **TypeScript** : Support complet

## 🚀 Installation

1. **Cloner le repository**
```bash
git clone https://github.com/benit-authentic/wink_test_v1.git
cd wink_test_v1
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Lancer le serveur de développement**
```bash
npm run dev
```

L'application sera accessible sur `http://localhost:3000`

## 📱 Parcours Utilisateur

### Étape 1 : Faisons connaissance
- Upload de photo de profil
- Saisie du prénom et nom
- Email (prérempli et désactivé)
- Validation : prénom et nom obligatoires

### Étape 2 : Créez votre espace de travail
- Upload du logo d'entreprise
- Nom de l'entreprise (obligatoire)
- Description de l'entreprise
- Site internet

### Prévisualisation
- Dashboard mockup avec :
  - Logo et nom de l'entreprise
  - Menu de navigation (Accueil, Messages, Équipe, Calendrier, Documents)
  - Profil utilisateur avec avatar
  - Mise à jour en temps réel pendant la saisie

## 🌍 Internationalisation

Le projet supporte deux langues :
- **Français** (par défaut)
- **English**

Changement de langue via le bouton dans le header. Toutes les interfaces (formulaires, stepper, preview) se traduisent automatiquement.

## 🎨 Design

- **Responsive** : Adapté mobile, tablette et desktop
  - **Mobile** : Formulaire en pleine largeur, bouton "Voir l'aperçu" pour afficher le preview en modal
  - **Tablette (≥640px)** : Interface optimisée avec espacements adaptés
  - **Desktop (≥1024px)** : Preview en temps réel à côté du formulaire
- **Layout unifié** : Stepper, formulaire et preview dans une seule carte
- **Preview collé** : Effet visuel moderne avec le dashboard collé à la paroi droite (desktop)
- **Cohérence visuelle** : Utilisation exclusive des composants Nuxt UI

## 📦 Scripts Disponibles

```bash
# Développement
npm run dev

# Build production
npm run build

# Preview production
npm run preview

# Génération statique
npm run generate

# Nettoyage du cache
Remove-Item -Recurse -Force .nuxt, node_modules/.cache
```

## 🔧 Configuration

### Nuxt Config
- Mode clair verrouillé (`colorMode: { preference: 'light' }`)
- i18n configuré avec FR comme locale par défaut
- Nuxt UI avec icônes Heroicons

### Store Pinia
- `userProfile` : prénom, nom, email, photo
- `workspace` : nom entreprise, description, site, logo
- Getters : initiales utilisateur, présence photo/logo
- Actions : mise à jour, suppression

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 👥 Auteur

**Bénit EDOUH-SEWA** (@benit-authentic)

---

*Développé avec ❤️ en utilisant Nuxt 4 et Nuxt UI*
