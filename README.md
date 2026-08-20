# SYSMOTIX brand kit

L'identité SYSMOTIX appliquée à du code. Source de vérité unique pour la
signature de pied de page qui crédite SYSMOTIX sur les sites livrés, le
monogramme vectoriel, la palette et les règles de voix.

Ce dépôt est aussi un **skill Claude Code**. Installé une fois, il rend la
signature applicable dans n'importe quel projet, quelle que soit la stack.

## Installation

```bash
npx skills add SYSMOTIX/brand-kit --global --copy --yes
```

Puis, dans n'importe quelle session Claude Code, dans n'importe quel repo :

> ajoute la signature SYSMOTIX dans le pied de page

Le skill porte les fichiers **et les règles** : variante optique selon la taille,
comportement d'accessibilité, attributs de lien, et quand retirer le descripteur.

## Sans Claude Code

1. Copier `signature/signature.css` dans la feuille de styles du projet.
2. Copier le composant qui correspond à la stack :
   - React : `signature/SysmotixSignature.tsx`
   - tout le reste : `signature/signature.html`

Aucune dépendance, aucun build, aucune requête réseau — le monogramme est inline.

```
◯S  Conçu par SYSMOTIX  |  Sites web · IA · Systèmes sur mesure pour PME
```

## Contenu

| Chemin | Quoi |
|---|---|
| `SKILL.md` | Le skill. Les sept règles d'application. |
| `signature/sysmotix-mark.svg` | Monogramme fidèle, 24 px et plus |
| `signature/sysmotix-mark-small.svg` | Variante optique, 13 à 20 px |
| `signature/signature.css` | Styles autonomes, tokens `--sig-*` |
| `signature/SysmotixSignature.tsx` | Composant React |
| `signature/signature.html` | Snippet brut |
| `palette/tokens.css` | Les six couleurs de marque |
| `logo/source/` | Fichiers de référence dont le vectoriel est tiré |
| `references/` | Détail : signature, palette, voix |

## Deux choses à savoir

**Monochrome par défaut sur un site client.** La signature hérite de
`currentColor` et se dépose dans n'importe quelle palette sans audit. Le cyan
SYSMOTIX est une option qui s'active avec la classe `sysmotix-signature--brand`,
et il demande l'accord du client : il fait de la signature l'élément le plus
lumineux de son pied de page.

**Faire approuver le libellé par écrit.** Une formulation d'attribution engage le
client autant que SYSMOTIX. Obtenir son accord avant la mise en ligne publique.

## Mise à jour des sites déjà livrés

Il n'y en a pas d'automatique. Les fichiers sont copiés, pas installés : une
modification ici ne se propage pas aux sites existants. C'est un compromis assumé
tant que SYSMOTIX livre un ou deux sites par année. À cinq sites en ligne,
publier un paquet npm privé et migrer.

## Licence

Code sous licence MIT (`LICENSE`).

Le **monogramme, le wordmark et le nom SYSMOTIX** en sont exclus : ce sont des
marques de Technologies SYSMOTIX inc. et ils ne sont pas concédés. Le dépôt est
public pour que l'installation du skill soit sans friction, pas pour autoriser
l'usage de la marque par des tiers.
