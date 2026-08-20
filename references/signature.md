# La signature — référence complète

Détail d'application. Les règles courtes sont dans `SKILL.md` ; ce fichier
explique le pourquoi et donne les mesures.

## Anatomie

```
┌─────────────────────────────────────────────────────────┐
│  ◯S    Conçu par SYSMOTIX   │   Systèmes sur mesure…    │
│  └┬─┘  └────────┬────────┘  ↑   └──────────┬─────────┘  │
│ badge      attribution    filet        descripteur      │
└─────────────────────────────────────────────────────────┘
        tout dans UNE SEULE ancre <a>
```

| Partie | Classe | Obligatoire |
|---|---|---|
| Ancre | `.sysmotix-signature` | oui |
| Pastille du monogramme | `.sysmotix-signature__badge` | oui |
| Monogramme SVG | `.sysmotix-signature__mark` | oui |
| Attribution | `.sysmotix-signature__label` + `__name` | oui |
| Filet séparateur | `.sysmotix-signature__rule` | non |
| Descripteur | `.sysmotix-signature__descriptor` | non |

## Les deux tracés du monogramme

Le monogramme est fait de **quatre traits séparés** : deux voiles et deux lames,
en symétrie centrale exacte. Ces traits sont séparés par des jointures très fines,
et c'est toute la difficulté.

| | `sysmotix-mark.svg` | `sysmotix-mark-small.svg` |
|---|---|---|
| Usage | 24 px et plus | 13 à 20 px |
| Jointures | 2,22 % de la hauteur | 4,56 % |
| Rendu à 15 px | 0,33 px — invisible | 0,68 px — tient |
| Segments | 54 | 46 |
| Poids | 1 263 o | 1 004 o |
| Fidélité (IoU) | 0,983 | 0,967 |

**Pourquoi deux fichiers.** À 15 px, une jointure de 2,2 % mesure un tiers de
pixel. Aucun écran ne rend ça : les quatre traits fusionnent et le S devient une
tache. La variante petite taille creuse **uniquement** ces jointures, en laissant
la silhouette extérieure identique — c'est ce que fait un dessinateur de
caractères pour un corps de texte petit. Pour que la jointure d'origine atteigne
un pixel plein, il faudrait afficher la marque à 45 px.

Les deux tracés sont en symétrie centrale exacte (1,000). La source d'origine
était à 0,956 : la symétrie a été imposée, elle n'a pas été héritée.

## Provenance du vectoriel

Retracé à la main le 20 août 2026 depuis `logo/source/monogram-cyan-reference.png`.
Aucun vecteur exploitable n'existait :

- les PNG de la charte sont en RGB **sans canal alpha** — fond cuit dans l'image ;
- le SVG du site SYSMOTIX est un auto-trace de 39 ko du wordmark, avec des
  milliers de points parasites ;
- le lockup wordmark a le **S amputé** pour se fondre dans le Y ; on ne peut pas
  en extraire une marque autonome.

Méthode : extraction de contour, symétrie centrale imposée, ajustement en Béziers
cubiques avec détection de coins. L'écart résiduel au référent est la frange
d'escalier du PNG source, pas une erreur de tracé.

## Contrastes mesurés

Sur `#17181a` (pied de page sombre typique) :

| Élément | Couleur | Ratio |
|---|---|---|
| Attribution | `#d7d8d9` | 12,0:1 |
| Descripteur | `#a9abad` | 7,7:1 |
| Nom, en cyan | `#00d8f8` | 10,3:1 |

Sur fond clair, **ne pas utiliser `#00d8ff` pour du texte** : 3,0:1 sur blanc,
sous le seuil AA. Utiliser `--sysmotix-cyan-on-light` (`#00768c`, 4,97:1).

## Intégration

1. Copier `signature.css` dans la feuille de styles du projet.
2. Copier le composant : `SysmotixSignature.tsx` en React, sinon
   `signature.html`.
3. Vérifier les trois points ci-dessous.

### Vérifications

- **Nom accessible.** Inspecter l'ancre dans l'onglet Accessibilité des DevTools.
  Une seule chaîne doit apparaître, incluant la mention du nouvel onglet. Ni
  « image », ni texte dédoublé.
- **Un seul lien externe.** `document.querySelectorAll('footer a[href^="http"]')`
  doit renvoyer 1.
- **L'attribution fonctionne.** Cliquer la signature et vérifier que
  `document.referrer` n'est pas vide sur sysmotix.com. S'il est vide, le site hôte
  impose une `Referrer-Policy` restrictive : passer à
  `strict-origin-when-cross-origin`, ou ajouter des paramètres UTM à l'URL.

## Pièges rencontrés en production

- **Le soulignement traverse le SVG.** Mettre `text-decoration-line: none` sur
  l'ancre et le soulignement sur le `<span>` du texte, jamais l'inverse.
- **Le contraste forcé oublie les tokens.** Un token de couleur « sur sombre » que
  le bloc `forced-colors` ne remappe pas devient un hex brut sur un fond `Canvas`
  blanc. Cas réel rencontré : 2,3:1. Le CSS du kit gère déjà ses propres couleurs,
  mais vérifier celles du site hôte.
- **Le monogramme sans `width`/`height`.** C'est voulu : le `viewBox` porte le
  rapport, `width: auto` + `height` fixe suffisent, et rien ne saute au chargement.
