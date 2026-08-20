/**
 * Signature SYSMOTIX — composant React autonome.
 *
 * Aucune dépendance, aucun état, aucun effet : utilisable tel quel dans un
 * Server Component. Le monogramme est inline, donc zéro requête réseau.
 *
 * Importer `signature.css` une fois dans la feuille de styles globale.
 * Lire SKILL.md avant d'ajuster quoi que ce soit : les sept règles y sont.
 */

/* Variante optique petite taille (13 à 20 px). Les jointures du dessin sont
   ouvertes à 4,6 pour cent de la hauteur pour survivre au rendu sous-pixel. */
const MARK_SMALL = {
  viewBox: '0 0 914 1000',
  d: 'M912 4C845 64 792 147 708 179C661 193 611 189 563 189C483 189 403 186 322 190C274 194 225 205 179 224C169 227 159 229 148 232L134 237C103 251 75 272 52 297C63 245 82 193 111 148C147 99 197 57 252 31C282 17 315 7 349 2C395 -2 442 0 488 0L752 0C806 0 860 -5 912 4ZM0 994C67 935 121 851 205 819C251 806 301 809 350 809C430 809 510 812 590 808C639 804 688 793 733 775C744 772 754 769 764 767L779 762C809 747 837 726 860 702C850 754 830 806 801 850C765 900 716 941 661 968C630 981 597 991 564 996C518 1000 471 998 424 998L160 998C107 998 53 1003 0 994ZM172 273C193 361 264 430 329 493C390 556 449 621 513 681C473 683 433 683 393 683C316 683 237 654 174 610C128 574 87 528 65 474C54 443 45 409 53 378C60 369 71 364 80 357C93 342 103 325 117 310C133 296 152 286 170 274L172 273ZM741 725C719 638 648 568 584 505C522 443 463 378 400 317C440 316 480 316 519 316C596 316 675 345 738 388C784 424 825 471 847 525C858 555 867 589 860 620C853 630 841 635 832 642C820 657 809 674 796 688C780 702 760 712 742 724L741 725Z',
};

/* Dessin fidèle, à partir de 24 px. */
const MARK_FULL = {
  viewBox: '0 0 914 1000',
  d: 'M912 5C862 47 821 101 772 144C749 161 722 175 695 183C652 192 608 189 564 189C474 189 382 183 292 193C229 203 166 224 113 260C89 279 68 304 48 328C54 294 58 261 69 229C77 210 85 192 95 174C128 119 177 72 233 40C269 22 308 9 348 2C394 -2 440 0 486 0L755 0C807 0 861 -7 912 5ZM1 994C51 951 91 898 141 854C164 837 190 824 218 815C261 806 305 809 348 809C439 809 530 815 620 805C683 795 746 774 799 738C824 719 844 695 864 671C859 704 854 738 843 770C836 788 827 806 818 824C784 879 735 926 680 958C643 977 604 990 564 996C519 1000 473 998 427 998L158 998C105 998 52 1005 1 994ZM169 267C182 304 197 341 219 374C261 431 314 479 364 529C397 563 430 596 463 629C479 646 494 665 512 680C484 685 455 683 426 683L386 683L360 682C342 681 325 678 308 674C280 666 253 656 228 643C178 616 132 578 98 533C69 489 45 435 52 383C60 350 83 321 109 300C127 287 147 278 167 268L169 267ZM744 731C731 694 716 657 694 624C652 567 599 519 548 469C515 436 483 402 450 369C433 352 419 333 400 319C429 313 458 316 487 316L526 316L552 316C570 318 588 321 605 325C632 332 660 342 685 355C735 382 780 420 815 465C844 509 868 564 861 616C852 648 830 677 804 698C786 711 765 721 745 730L744 731Z',
};

export type SysmotixSignatureProps = Readonly<{
  /** Active le cyan de marque. À laisser faux sur un site client sauf accord. */
  brand?: boolean;
  className?: string;
  /** Retiré dès qu'il pourrait se lire comme une publicité. */
  descriptor?: string | null;
  /** Version annoncée du descripteur. Par défaut les points médians
   *  deviennent des virgules, sinon un lecteur d'écran les épelle. */
  descriptorSpoken?: string;
  /** Hauteur du monogramme en px. Au-delà de 20, le dessin fidèle est utilisé. */
  markSize?: number;
  /** Texte avant le nom. `null` pour n'afficher que le nom. */
  prefix?: string | null;
  url?: string;
}>;

export function SysmotixSignature({
  brand = false,
  className,
  descriptor = 'Sites web · IA · Systèmes sur mesure pour PME',
  descriptorSpoken,
  markSize = 15,
  prefix = 'Conçu par',
  url = 'https://sysmotix.com/',
}: SysmotixSignatureProps) {
  const mark = markSize > 20 ? MARK_FULL : MARK_SMALL;

  /* Le nom accessible est construit ici et posé en `aria-label` : le monogramme
     et le texte visible sont masqués, donc rien n'est annoncé en double. */
  const attribution = [prefix, 'SYSMOTIX'].filter(Boolean).join(' ');
  const spoken =
    descriptorSpoken ??
    (descriptor
      ? descriptor.replace(/\s*·\s*/g, ', ').charAt(0).toLowerCase() +
        descriptor.replace(/\s*·\s*/g, ', ').slice(1)
      : '');
  const accessibleName = spoken ? attribution + ', ' + spoken : attribution;

  return (
    <a
      aria-label={accessibleName + ' (s’ouvre dans un nouvel onglet)'}
      className={[
        'sysmotix-signature',
        brand ? 'sysmotix-signature--brand' : '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      href={url}
      rel="noopener"
      style={{ ['--sig-mark-size' as string]: markSize + 'px' }}
      target="_blank"
    >
      <span aria-hidden="true" className="sysmotix-signature__badge">
        <svg
          className="sysmotix-signature__mark"
          fill="currentColor"
          focusable="false"
          viewBox={mark.viewBox}
        >
          <path d={mark.d} />
        </svg>
      </span>
      <span aria-hidden="true" className="sysmotix-signature__text">
        <span className="sysmotix-signature__label">
          {prefix ? prefix + ' ' : ''}
          <span className="sysmotix-signature__name">SYSMOTIX</span>
        </span>
        {descriptor ? (
          <>
            <span className="sysmotix-signature__rule" />
            <span className="sysmotix-signature__descriptor">{descriptor}</span>
          </>
        ) : null}
      </span>
    </a>
  );
}
