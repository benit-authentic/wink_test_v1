# WINK — Parcours d'inscription

Prototype front-end d'un parcours de création de compte entreprise, réalisé comme exercice d'intégration avec Vue.js et Nuxt.

> Il s'agit d'une démonstration d'interface : aucune inscription n'est envoyée à un serveur et aucune donnée n'est enregistrée de façon persistante.

## Fonctionnalités

- Parcours en trois étapes avec barre de progression et navigation entre les étapes.
- Prévisualisation schématique mise à jour pendant la saisie, visible sur ordinateur (à partir de 1024 px).
- Interface disponible en français et en anglais.
- État partagé entre les étapes avec Pinia, conservé en mémoire pendant la navigation.
- Sélection locale d'une photo de profil et d'un logo d'entreprise. Les fichiers ne sont pas téléversés.
- Validation côté interface des champs requis et du format d'URL du site.
- Mise en page responsive et thème clair.

## Parcours

1. **Faisons connaissance** : prénom, nom, adresse e-mail et photo de profil.
2. **Créez votre espace de travail** : nom, description, site web et logo de l'entreprise.
3. **Pour mieux vous connaître** : poste, département, taille de l'équipe, objectifs et source de découverte.

Le bouton « Terminer » ramène à la page d'accueil. Il n'y a pas de création réelle de compte ni de backend.

## Stack technique

- [Nuxt 4](https://nuxt.com/) et [Vue 3](https://vuejs.org/)
- [Nuxt UI](https://ui.nuxt.com/) et classes utilitaires Tailwind CSS
- [TypeScript](https://www.typescriptlang.org/)
- [Pinia](https://pinia.vuejs.org/) pour l'état partagé
- [@nuxtjs/i18n](https://i18n.nuxtjs.org/) pour le français et l'anglais

## Démarrage local

Prérequis : Node.js et npm.

```bash
git clone https://github.com/benit-authentic/wink_test_v1.git
cd wink_test_v1
npm install
npm run dev
```

Ouvrir ensuite `http://localhost:3000`.

## Scripts

| Commande | Description |
| --- | --- |
| `npm run dev` | Démarre le serveur de développement. |
| `npm run build` | Génère le build de production. |
| `npm run preview` | Prévisualise le build de production. |
| `npm run generate` | Génère le site statique. |

## Structure

```text
app/
  components/       Composants Stepper, Preview et sélecteur de langue
  composables/      Store Pinia du parcours d'inscription
  layouts/          Layout principal
  pages/            Accueil et trois étapes d'inscription
  assets/css/       Styles globaux
i18n/locales/       Traductions française et anglaise
public/             Logo et ressources statiques
```

## Licence

Ce projet est distribué sous licence MIT. Voir [LICENSE](./LICENSE).

## Auteur

**Bénit EDOUH-SEWA** — Développeur Full-Stack Web & Mobile

- GitHub : [@benit-authentic](https://github.com/benit-authentic)
- LinkedIn : [Bénit EDOUH-SEWA](https://linkedin.com/in/bénit-edouh-sewa-797b14268)
- E-mail : [benitedouhsewa@gmail.com](mailto:benitedouhsewa@gmail.com)
