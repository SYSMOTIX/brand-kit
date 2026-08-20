---
name: sysmotix-brand-kit
description: Applique l'identité SYSMOTIX dans n'importe quel projet — la signature de pied de page qui crédite SYSMOTIX sur un site client, le monogramme vectoriel, la palette et les règles de voix. Charge ce skill quand il faut ajouter ou modifier le crédit « Conçu par SYSMOTIX » sur un site livré, insérer le logo ou le monogramme SYSMOTIX quelque part, choisir une couleur de marque SYSMOTIX, ou écrire de la copie au nom de SYSMOTIX. Déclenche aussi sur — signature, watermark, crédit de pied de page, attribution, logo SYSMOTIX, monogramme, palette de marque, charte.
metadata:
  tags: sysmotix, brand, signature, footer, logo, identity
---

# Kit de marque SYSMOTIX

Source de vérité pour l'identité SYSMOTIX appliquée à du code. Les fichiers vivent
à côté de ce skill : `signature/`, `palette/`, `logo/`, `references/`.

## La signature de pied de page

Le crédit que porte chaque site livré par SYSMOTIX. Une pastille : monogramme,
attribution, descripteur optionnel.

```
◯S  Conçu par SYSMOTIX  |  Sites web · IA · Systèmes sur mesure pour PME
```

**Pour l'appliquer :** copier `signature/signature.css` dans la feuille de styles
du projet, puis le composant qui correspond à la stack —
`signature/SysmotixSignature.tsx` en React, `signature/signature.html` partout
ailleurs. Les deux embarquent le monogramme en SVG inline : aucune requête
réseau, aucun fichier à héberger, aucune dépendance.

### Les sept règles

Elles ne se devinent pas en lisant le CSS. Ne pas les contourner sans raison.

1. **Une seule ancre.** Le monogramme et le texte vivent dans le même `<a>`. Un
   pied de page ne doit contenir qu'un seul lien externe — beaucoup de suites de
   tests l'imposent, et deux ancres dédoublent le nom annoncé.

2. **`rel="noopener"` sans `noreferrer`.** `noopener` neutralise à lui seul le
   reverse-tabnabbing. `noreferrer` supprime l'en-tête `Referer` : les clics
   arrivent alors sur sysmotix.com en trafic direct, non attribuable. C'est le
   détail le plus rentable du composant.

3. **Le monogramme est décoratif.** `aria-hidden="true"` et `focusable="false"`
   sur le `<svg>`. Le nom accessible est porté par un `aria-label` explicite sur
   l'ancre, qui inclut la mention d'ouverture dans un nouvel onglet.

4. **Variante optique sous 20 px.** Utiliser `sysmotix-mark-small.svg` de 13 à
   20 px, `sysmotix-mark.svg` au-dessus de 24 px. Les quatre traits du dessin
   sont séparés par des jointures de 2,2 % de la hauteur : sous 20 px elles
   tombent sous le pixel et la lettre s'empâte. La variante petite taille ouvre
   ces seules jointures à 4,6 % en laissant la silhouette extérieure intacte.

5. **Monochrome par défaut sur un site client.** Le CSS hérite de `currentColor`.
   Le cyan SYSMOTIX ne s'active que si le client l'accepte, parce qu'il fait de
   la signature l'élément le plus lumineux du pied de page de quelqu'un d'autre.
   Si le cyan est activé, le déclarer en portée locale sur le composant — jamais
   sur `:root`, jamais dans la palette du client — et le remplacer par `LinkText`
   sous `forced-colors`.

6. **Français par défaut au Québec.** « Conçu par SYSMOTIX ». L'anglais seulement
   si le site hôte est anglophone.

7. **Le descripteur est optionnel, et il est le premier à sauter.** « Sites
   web · IA · Systèmes sur mesure pour PME » nomme les trois métiers et le
   public. Dès qu'il peut se lire comme une publicité sur le site du client, le
   retirer : la signature sans descripteur reste élégante et ne pose aucune
   question.

   Les points médians sont **visuels seulement**. Le nom accessible les remplace
   par des virgules, sinon un lecteur d'écran annonce « point médian » trois
   fois. Le composant React s'en charge ; en HTML brut, c'est déjà écrit dans
   l'`aria-label` du snippet.

### Avant d'expédier chez un client

Une formulation d'attribution engage le client autant que SYSMOTIX. **Obtenir son
accord écrit sur le libellé avant la mise en ligne publique.** Si le repo tient un
registre de contenu sourcé, marquer l'entrée `provisional` tant que l'accord n'est
pas reçu.

## Le reste du kit

- `references/signature.md` — anatomie complète, variantes, contrastes mesurés,
  intégration pas à pas, pièges rencontrés en production.
- `references/palette.md` — les six couleurs, leurs usages, les contrastes.
- `references/voice.md` — ton, vocabulaire, et **le conflit de tagline non
  résolu** : trois lignes concurrentes circulent. À trancher avant d'en utiliser
  une dans du code.
- `palette/tokens.css` — les couleurs en propriétés personnalisées CSS.
- `logo/source/` — les fichiers de référence dont le vectoriel a été tiré.

## Ce qui n'est pas dans ce kit

Ce kit ne se met pas à jour tout seul dans les sites déjà livrés. Les fichiers
sont copiés, pas installés. Quand SYSMOTIX dépassera cinq sites en ligne, publier
un paquet npm privé et migrer — la propagation automatique commencera alors à
valoir sa plomberie.
