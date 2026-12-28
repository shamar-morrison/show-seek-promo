import badge from "../../assets/badges/google-play-fr.webp";
import { SiteLink } from "../../components/SiteLink";
import { guidePath } from "../../guides/types";
import { FormatList } from "../FormatList";
import { localeByCode } from "../locales";
import type { LocalePack } from "../types";

const locale = localeByCode("fr");

/** Button names as the app shows them (show-seek: src/i18n/locales/fr-FR.json). Change them here when the app does. */
const ui = {
  settings: "Paramètres",
  integrations: "Intégrations",
  importFrom: "Importer depuis TV Time",
  chooseFile: "Choisir un fichier",
  start: "Lancer l’importation",
  retry: "Réessayer les éléments en échec",
};

const MONTHS = "janvier février mars avril mai juin juillet août septembre octobre novembre décembre".split(" ");

const fr: LocalePack = {
  locale,
  home: {
    title: "ShowSeek : appli de suivi de séries et de films",
    description:
      "Suivez vos séries et vos films : épisodes vus, listes à voir, notes et rappels de sortie. Une application de suivi pour Android.",
    appDescription: "Suivez vos séries et vos films : épisodes vus, listes à voir, notes et rappels de sortie.",
    updated: "2026-12-28",
  },
  messages: {
    nav: {
      label: "Principale",
      logo: "Accueil ShowSeek",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      items: [
        { label: "Fonctions", href: "/fr#features" },
        { label: "Avis", href: "/fr#reviews" },
        { label: "Importer TV Time", href: locale.guide },
        { label: "FAQ", href: "/fr#faq" },
      ],
      download: { label: "Télécharger", href: "/fr#download" },
    },
    language: { label: "Langue", onlyEnglish: "Cette page n’existe qu’en anglais." },
    inEnglish: "en anglais",
    store: { badge: { src: badge, width: 646, height: 192 }, googlePlay: "Disponible sur Google Play" },
    hero: {
      eyebrow: "Suivi de séries et de films",
      heading: "Toutes vos séries et tous vos films au même endroit.",
      body: "Cochez les épisodes vus, gérez vos listes à voir, notez vos titres et recevez des rappels de sortie, où que vous regardiez.",
      homeAlt: "Écran d’accueil de ShowSeek avec les films tendance et les prochaines sorties",
      detailAlt: "Fiche d’un titre dans ShowSeek avec les boutons pour voir la bande-annonce et marquer comme vu",
    },
    features: {
      heading: "Tout ce que vous regardez, bien rangé.",
      intro: "Une seule bibliothèque pour les séries que vous suivez et les films que vous voulez voir.",
      tabs: "Fonctions de ShowSeek",
      items: {
        progress: {
          title: "Suivi des épisodes",
          body: "Retrouvez le prochain épisode et votre progression dans chaque série, même quand vous la revoyez.",
          alt: "Écran de progression listant des séries avec leur prochain épisode et une barre d’avancement",
        },
        lists: {
          title: "Listes",
          body: "À voir, En cours, Déjà vus et Favoris, plus les listes que vous créez.",
          alt: "Écran des listes avec les titres à voir, en cours et déjà vus",
        },
        shuffle: {
          title: "Choix au hasard",
          body: "Vous hésitez ? Mélangez une liste et laissez ShowSeek choisir le programme du soir.",
          alt: "Tirage au sort dans la liste à voir, arrêté sur Mystic River",
        },
        mood: {
          title: "Selon l’humeur",
          body: "Réconfortant, déroutant ou effrayant. Trouvez ce qui va avec votre soirée.",
          alt: "Choix d’ambiance avec des humeurs comme réconfortant, déroutant, adrénaline et déchirant",
        },
        reminders: {
          title: "Rappels de sortie",
          body: "Soyez prévenu le jour de la diffusion ou la veille de chaque nouvel épisode.",
          alt: "Fenêtre de rappel réglée sur chaque épisode, le jour de la diffusion",
        },
        share: {
          title: "Cartes à partager",
          body: "Transformez un titre en carte pour vos stories, au format portrait, carré ou paysage.",
          alt: "Éditeur de carte pour Avengers: Endgame avec des options de note, de format et de style",
        },
      },
    },
    reviews: {
      heading: "Adoptée par ceux qui regardent beaucoup.",
      intro: "Quelques mots d’utilisateurs de ShowSeek sur Google Play. Avis traduits de l’anglais.",
      rated: (n) => `Note : ${n} étoiles sur 5`,
      read: (name) => `Lire l’avis de ${name} sur Google Play`,
      from: "Avis sur",
      readAll: "Lire tous les avis sur Google Play",
      openQuote: "« ",
      closeQuote: " »",
      quotes: {
        Yuri: "L’une des meilleures applis que j’ai trouvées pour suivre ce que je regarde. Claire et facile à utiliser.",
        "teddy cruz":
          "Pour quelqu’un qui dévore films et séries, cette appli est littéralement un don du ciel. Surtout le calendrier et le choix par humeur.",
        "James Key": "La meilleure appli de suivi de séries et de films sur Android.",
        "Kiss Mia": "Très facile à utiliser, et elle m’aide à ne pas perdre le fil des épisodes que j’ai déjà vus. 10/10.",
        "Lance Reed": "Je l’ai utilisée quelques semaines, puis j’ai décidé de prendre Premium. Ça vaut vraiment le coup.",
        "Kelleina Mighty": "J’avais du mal à me rappeler à quel épisode j’en étais dans certains animes, et ça aide beaucoup.",
        "Diogenes Chong": "Super pour suivre ses séries préférées, avec une interface fluide et élégante.",
        "Nampa Smith": "Une excellente appli. J’aime qu’elle m’envoie des rappels et me tienne à jour.",
        "Shari McNeil": "Plutôt facile à prendre en main, et j’aime son interface soignée.",
        bankai: "Super appli. Simple à utiliser et très efficace.",
      },
    },
    imports: {
      heading: "Récupérez votre historique d’autres applis.",
      intro:
        "Récupérez votre historique en quelques minutes, puis laissez ce que vous regardez ailleurs tenir ShowSeek à jour.",
      sources: {
        trakt: {
          title: "Récupérer Trakt",
          body: "Connectez votre compte Trakt et copiez votre historique, vos notes et vos listes. La synchronisation va uniquement de Trakt vers ShowSeek.",
          link: "Guide Trakt",
        },
        imdb: {
          title: "Import IMDb",
          body: "Vous notez déjà sur IMDb ? Récupérez vos notes et votre liste à voir, et reprenez où vous en étiez.",
          link: "Guide IMDb",
        },
        simkl: {
          title: "Import Simkl",
          body: "Vous quittez Simkl ? Récupérez votre historique, vos notes et vos titres à voir.",
          link: "Guide Simkl",
        },
        showly: {
          title: "Import Showly",
          body: "Exportez une sauvegarde de Showly pour récupérer vos séries, épisodes vus, films, notes et listes.",
          link: "Guide Showly",
        },
        tvtime: {
          title: "Import TV Time",
          body: "Vous avez sauvegardé vos données avant la fermeture de TV Time ? Utilisez votre demande de données officielle ou un export de TV Time Out, Liberator ou Data Extractor.",
          link: "Guide d’import TV Time",
        },
        stremio: {
          title: "Connecter Stremio",
          body: "Ce que vous terminez dans Stremio sur ordinateur ou sur le web est marqué comme vu dans ShowSeek, animes compris.",
          link: "Guide Stremio",
          note: "Nécessite Stremio 5",
        },
      },
    },
    faq: {
      heading: "Questions fréquentes",
      items: [
        {
          q: "ShowSeek est-elle disponible sur iPhone ?",
          a: "Non. ShowSeek est une application Android, à télécharger sur Google Play.",
        },
        {
          q: "Quelle est la meilleure alternative à TV Time ?",
          a: "Si vous avez gardé un export TV Time et que vous êtes sur Android, ShowSeek lit les quatre types de fichiers : la demande de données officielle, TV Time Out, Liberator et Data Extractor. Si vous avez un iPhone, ou si c’est surtout la communauté de TV Time qui vous manque, une autre appli vous conviendra peut-être mieux. Notre comparatif présente neuf options.",
          link: { href: "/compare/tv-time-alternatives", label: "Comparer les alternatives à TV Time" },
        },
        {
          q: "Puis-je importer mon historique TV Time, Trakt, IMDb, Simkl ou Showly ?",
          a: "Oui. ShowSeek importe les fichiers de TV Time, IMDb, Simkl et Showly, et copie vos données Trakt. L’export TV Time est lu directement, sans passer d’abord par Trakt.",
          link: { href: locale.guide, label: "Comment importer TV Time" },
        },
        {
          q: "ShowSeek peut-elle suivre ce que je regarde dans Stremio ?",
          a: "Oui. Installez le module ShowSeek dans Stremio sur ordinateur ou sur web.stremio.com : les films et épisodes que vous y terminez sont marqués comme vus dans ShowSeek. Les applis mobiles de Stremio ne sont pas compatibles.",
          link: { href: guidePath("stremio-sync"), label: "Comment connecter Stremio" },
        },
        {
          q: "ShowSeek me prévient-elle des nouveaux épisodes ?",
          a: "Oui. Créez un rappel pour une série et ShowSeek vous prévient le jour de la diffusion ou la veille.",
        },
        {
          q: "Puis-je suivre ce que je revois ?",
          a: "Oui. Vous pouvez enregistrer un nouveau visionnage d’un épisode, ou revoir une saison ou une série entière et suivre votre progression depuis le premier épisode. Les revisionnages déjà présents dans Trakt, TV Time ou Simkl arrivent avec votre historique.",
        },
        {
          q: "Puis-je suivre des animes avec ShowSeek ?",
          a: "Oui. Les séries et films d’animation japonaise se suivent comme les autres titres, épisode par épisode. Si vous regardez des animes dans Stremio, le module ShowSeek marque aussi ces épisodes.",
        },
      ],
    },
    download: {
      heading: "Commencez votre bibliothèque dès aujourd’hui.",
      body: "Gratuit sur Android. Récupérez votre historique Trakt, IMDb, Simkl, Showly et TV Time.",
    },
    guide: {
      breadcrumb: "Fil d’Ariane",
      home: "Accueil",
      updated: "Mis à jour le",
      formatDate: (iso) => {
        const [y, m, d] = iso.split("-").map(Number);
        return `${d === 1 ? "1er" : d} ${MONTHS[m - 1]} ${y}`;
      },
      keepReading: "À lire aussi",
      read: "Lire le guide",
      logo: (brand) => `Logo ${brand}`,
    },
    footer: {
      tagline: "L’appli de suivi pour toutes les séries et tous les films que vous regardez.",
      product: "Produit",
      guides: "Guides",
      guideLabels: {
        "tv-time-import": "Import TV Time",
        "trakt-sync": "Trakt",
        "imdb-import": "IMDb",
        "simkl-import": "Simkl",
        "showly-import": "Showly",
        "stremio-sync": "Stremio",
      },
      compare: "Alternatives à TV Time",
      watchOrders: "Dans quel ordre regarder",
      allWatchOrders: "Tous les ordres",
      support: "Aide",
      emailSupport: "Écrire au support",
      playListing: "Fiche Google Play",
      social: "Réseaux",
      onX: "ShowSeek sur X",
      rights: "Tous droits réservés.",
      tmdb: "Affiches fournies par TMDB. ShowSeek n’est ni approuvée ni certifiée par TMDB.",
      privacy: "Politique de confidentialité",
      terms: "Conditions d’utilisation",
      contact: "Contact",
    },
  },
  guide: {
    slug: "tv-time-import",
    brand: "tvtime",
    label: "Import TV Time",
    summary: "TV Time a fermé ? Transférez votre export dans ShowSeek, quel que soit l’outil utilisé.",
    title: "Importer TV Time dans ShowSeek, alternative Android",
    description:
      "TV Time a fermé, mais votre export reste utilisable. Importez votre historique (demande RGPD, TV Time Out, Liberator, Data Extractor) dans ShowSeek.",
    h1: "Importez votre historique TV Time dans ShowSeek.",
    intro:
      "TV Time a fermé en juillet 2026. Si vous aviez sauvegardé un export, vos années d’épisodes vus ne sont pas perdues. ShowSeek, une alternative à TV Time sur Android, lit directement les fichiers des quatre outils qui ont servi à récupérer les données, sans créer de compte Trakt au préalable.",
    updated: "2026-12-28",
    stepsHeading: "Comment importer vos données TV Time en 5 étapes",
    steps: [
      {
        title: "Copiez votre export TV Time sur votre téléphone",
        body: "Retrouvez les fichiers ZIP, CSV ou JSON enregistrés avant la fermeture. S’ils sont dans Google Drive, Dropbox ou un e-mail, téléchargez-les d’abord sur votre téléphone.",
      },
      {
        title: "Ouvrez l’outil d’import TV Time",
        body: `Connectez-vous à ShowSeek, allez dans l’onglet **${ui.settings}**, ouvrez **${ui.integrations}** et touchez **${ui.importFrom}**.`,
      },
      {
        title: "Choisissez votre fichier",
        body: `Touchez **${ui.chooseFile}** et sélectionnez le ZIP, ou les fichiers CSV et JSON qu’il contient. ShowSeek reconnaît l’outil qui a créé le fichier.`,
      },
      {
        title: "Vérifiez l’aperçu et lancez l’import",
        body: `ShowSeek indique combien de séries, d’épisodes, de films et d’éléments de listes ont été trouvés. Si tout semble correct, touchez **${ui.start}** et laissez l’appli ouverte jusqu’à la fin.`,
      },
      {
        title: "Ajoutez les titres introuvables",
        body: "Le bilan final détaille ce qui a été importé, ce qui a été ignoré et les titres non reconnus. Recherchez-les pour les ajouter à la main.",
      },
    ],
    sections: [
      {
        id: "supported-exports",
        heading: "Quels exports TV Time peut-on importer ?",
        body: (
          <>
            <p>
              ShowSeek accepte quatre formats, qui ne contiennent pas tous la même chose. Vous ne savez pas lequel vous avez ?
              Choisissez le fichier : ShowSeek affiche le format détecté avant d’importer quoi que ce soit.
            </p>
            <FormatList
              formats={[
                {
                  name: "Demande de données RGPD de TV Time",
                  body: "Le ZIP envoyé par TV Time quand vous avez demandé une copie de vos données. C’est le plus complet : historique, séries et films à voir, favoris, listes, notes des séries et des films, et revisionnages. Les films n’y ont pas d’identifiant ; ils sont donc retrouvés par leur titre.",
                },
                {
                  name: "TV Time Out (de Refract)",
                  body: (
                    <>
                      Des fichiers CSV ou JSON nommés <code>tvtime-series</code>, <code>tvtime-movies</code>, etc., souvent avec
                      une date dans le nom, ou le ZIP qui les contient. On y trouve les séries, épisodes, films et listes, mais
                      pas les notes.
                    </>
                  ),
                },
                {
                  name: "TV Time Liberator",
                  body: (
                    <>
                      Le fichier <code>tv-time-export.zip</code> de l’extension de navigateur ou de l’outil en ligne de
                      commande, ou ses fichiers <code>shows.json</code> et <code>movies.json</code>. On y trouve les séries,
                      épisodes, films, favoris et listes. Côté notes, seules celles des films sont importées.
                    </>
                  ),
                },
                {
                  name: "TV Time Data Extractor",
                  body: (
                    <>
                      Un seul fichier, <code>tv-time-export.csv</code>. <strong>Seuls les films vus sont importés</strong>, avec
                      leur date, car les lignes d’épisodes n’indiquent pas la série. Ni notes ni listes.
                    </>
                  ),
                },
              ]}
            />
            <p>
              Vous avez plusieurs exports ? Importez-les un par un, sans mélanger les fichiers de différents outils. Ce qui est déjà dans votre bibliothèque n’est pas dupliqué.
            </p>
          </>
        ),
      },
      {
        id: "what-transfers",
        heading: "Ce qui passe de TV Time à ShowSeek",
        body: (
          <>
            <ul>
              <li>
                <strong>L’historique.</strong> Les épisodes et films marqués comme vus, avec leur date. Avec Data Extractor, les
                films uniquement.
              </li>
              <li>
                <strong>Le statut des séries.</strong> En cours, à voir ou abandonnées, sauf avec Data Extractor.
              </li>
              <li>
                <strong>Les favoris et les listes.</strong> Les listes sont dans les exports RGPD, TV Time Out et Liberator ; les
                favoris, dans les exports RGPD et Liberator.
              </li>
              <li>
                <strong>Les notes, selon le format.</strong> Séries et films avec l’export RGPD, films seulement avec Liberator.
                TV Time Out et Data Extractor n’en contiennent pas.
              </li>
              <li>
                <strong>Les revisionnages.</strong> Si le fichier contient plusieurs visionnages d’un épisode ou d’un film, comme l’export RGPD, ils sont importés eux aussi, chacun avec sa date. Quand un épisode a un très long historique, ShowSeek garde les plus récents.
              </li>
            </ul>
            <p>Les notes d’épisodes ne sont importées dans aucun format.</p>
            <p>
              Vous utilisez déjà ShowSeek ? Rien n’est supprimé, et vos films et vos notes restent tels quels. Si le fichier
              contient plus de visionnages d’un épisode que ShowSeek, ceux qui manquent sont ajoutés et l’épisode reprend les
              dates du fichier.
            </p>
            <p>
              Le fichier est lu sur votre téléphone. Seuls votre historique, vos notes, vos favoris et vos listes sont envoyés à
              ShowSeek, jamais vos identifiants ni les informations de votre compte TV Time.
            </p>
          </>
        ),
      },
      {
        id: "find-export",
        heading: "Où retrouver votre export après la fermeture de TV Time",
        body: (
          <>
            <p>TV Time n’existe plus : il vous faut le fichier enregistré à l’époque. Regardez dans :</p>
            <ul>
              <li>Vos e-mails, pour la réponse de TV Time à votre demande de données, avec un ZIP joint ou un lien.</li>
              <li>
                Le dossier Téléchargements du téléphone, Google Drive et vos autres espaces en ligne, pour des fichiers dont le
                nom contient <code>tvtime</code> ou <code>tv-time-export</code>.
              </li>
              <li>Le dossier Téléchargements de l’ordinateur où vous avez utilisé Liberator ou Data Extractor. Copiez ensuite le fichier sur votre téléphone.</li>
            </ul>
            <p>
              Votre historique est aussi ailleurs ? Consultez nos guides en anglais pour{" "}
              <SiteLink mark={false} to={guidePath("trakt-sync")}>Trakt</SiteLink>,{" "}
              <SiteLink mark={false} to={guidePath("imdb-import")}>IMDb</SiteLink>,{" "}
              <SiteLink mark={false} to={guidePath("simkl-import")}>Simkl</SiteLink> et{" "}
              <SiteLink mark={false} to={guidePath("showly-import")}>Showly</SiteLink>.
            </p>
          </>
        ),
      },
      {
        id: "errors",
        heading: "Résoudre les erreurs d’import TV Time",
        body: (
          <ul>
            <li>
              <strong>Le fichier ne s’ouvre pas.</strong> Il est sans doute encore en ligne. Téléchargez-le sur votre téléphone,
              puis choisissez-le à nouveau.
            </li>
            <li>
              <strong>Il ne contient que les informations du compte.</strong> Certains exports sont divisés en plusieurs fichiers
              et vous avez pris celui du profil. Choisissez l’export complet.
            </li>
            <li>
              <strong>C’est la page de résumé TV Time.</strong> TV Time Out fournit une page de résumé. Prenez plutôt les fichiers
              CSV ou JSON qui l’accompagnent.
            </li>
            <li>
              <strong>Les fichiers viennent d’outils différents.</strong> Vous avez sélectionné deux exports à la fois.
              Importez-les séparément.
            </li>
            <li>
              <strong>Il manque des titres.</strong> Un titre introuvable, ou qui a plusieurs correspondances possibles, est
              ignoré plutôt que deviné. La liste s’affiche à la fin pour que vous puissiez les ajouter.
            </li>
            <li>
              <strong>L’import s’est arrêté.</strong> Relancez-le avec le même fichier : il reprend là où il en était. Si seule une
              partie a échoué, <strong>{ui.retry}</strong> renvoie uniquement ce qui manque.
            </li>
            <li>
              <strong>Le fichier est trop volumineux.</strong> ShowSeek importe des exports de 150 Mo au maximum.
            </li>
          </ul>
        ),
      },
      {
        id: "why-showseek",
        heading: "Pourquoi choisir ShowSeek comme alternative à TV Time",
        body: (
          <>
            <p>
              ShowSeek reprend ce qui manque le plus depuis TV Time : le <strong>prochain épisode</strong> de chaque série, même quand vous la revoyez, les{" "}
              <strong>rappels de sortie</strong> et des <strong>listes</strong> pour ce que vous regardez, ce que vous voulez voir
              et ce que vous avez terminé.
            </p>
            <p>
              Si vous utilisez Stremio sur ordinateur, le{" "}
              <SiteLink to={guidePath("stremio-sync")}>module ShowSeek pour Stremio</SiteLink> marque comme vu ce que vous y
              terminez.
            </p>
            <p>
              Vous hésitez encore ? Comparez neuf applis dans{" "}
              <SiteLink to="/compare/tv-time-alternatives">les meilleures alternatives à TV Time</SiteLink>.
            </p>
          </>
        ),
      },
    ],
    faqs: [
      {
        q: "Existe-t-il une alternative à TV Time qui importe mon historique ?",
        a: "Oui. Sur Android, ShowSeek importe les exports TV Time : la demande de données RGPD et les fichiers de TV Time Out, TV Time Liberator et TV Time Data Extractor. Pour ce dernier, uniquement les films.",
      },
      {
        q: "Faut-il un compte Trakt pour passer de TV Time à ShowSeek ?",
        a: "Non. ShowSeek lit directement votre export TV Time, sans le charger d’abord dans Trakt, Simkl ou un autre service.",
      },
      {
        q: "L’import efface-t-il ce que j’ai déjà dans ShowSeek ?",
        a: "Non. Rien n’est supprimé, et vos films et vos notes restent tels quels. Si le fichier contient plus de visionnages d’un épisode, ils sont ajoutés et l’épisode reprend les dates du fichier.",
      },
      {
        q: "Les notes et les revisionnages sont-ils importés ?",
        a: "Cela dépend du format. L’export RGPD contient les notes des séries et des films, Liberator celles des films, TV Time Out et Data Extractor aucune. Les notes d’épisodes ne sont pas importées. Les revisionnages sont importés si le fichier les contient, comme l’export RGPD.",
      },
      {
        q: "Combien de temps dure l’import ?",
        a: "Une grande bibliothèque peut prendre quelques minutes. Gardez ShowSeek ouverte pendant ce temps. En cas d’interruption, relancez l’import avec le même fichier et il reprendra là où il en était.",
      },
    ],
    related: ["simkl-import", "trakt-sync"],
  },
};

export default fr;
