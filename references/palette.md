# Palette SYSMOTIX

Brand board v1.0. Les valeurs sont dans `palette/tokens.css`.

| Nom | Hex | Rôle |
|---|---|---|
| Near Black Navy | `#01040B` | Fond le plus profond |
| Midnight Slate | `#061426` | Fond principal sombre |
| Deep Slate Blue | `#0A1D37` | Surfaces surélevées sur sombre |
| Electric Teal | `#00C4B4` | Accent, versant vert |
| Ice Cyan | `#00D8FF` | Accent, versant bleu — le cyan du logo |
| Ice White | `#F4FAFF` | Encre sur fond sombre |

## Règles

**Sur fond sombre** : texte en Ice White, accents en Ice Cyan ou Electric Teal.

**Sur fond pâle** : Midnight Slate en couleur primaire, Electric Teal comme seul
accent.

**Un seul accent par composition.** Teal et cyan ensemble se neutralisent.

## Le piège du cyan sur fond clair

`#00D8FF` mesure **3,0:1 sur blanc**. C'est sous le seuil AA de 4,5:1 pour du
texte. Il est acceptable pour un aplat large ou un graphique, jamais pour du texte
ni pour un élément d'interface porteur d'information.

Pour du texte cyan sur fond clair, utiliser `--sysmotix-cyan-on-light`
(`#00768C`, 4,97:1). C'est la même teinte, assombrie pour le support.

## Dérive à corriger un jour

Le fichier logo de référence (`logo/source/monogram-cyan-reference.png`) est en
`#00D8F8`, alors que la charte spécifie Ice Cyan `#00D8FF`. Sept unités d'écart
sur le canal bleu — invisible à l'œil, mais ça veut dire que les fichiers sources
ne sont pas alignés sur la charte. Le vectoriel du kit n'est pas concerné : il est
en `currentColor`.

## Ce qui n'est pas dans la palette

Aucun dégradé métallique ni effet chrome. Aucune couleur sémantique définie
(succès, alerte, erreur) — à poser au moment où un produit SYSMOTIX en aura
besoin, en les gardant distinctes des accents de marque.
