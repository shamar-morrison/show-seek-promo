import badge from "../../assets/badges/google-play-de.webp";
import { SiteLink } from "../../components/SiteLink";
import { guidePath } from "../../guides/types";
import { FormatList } from "../FormatList";
import { localeByCode } from "../locales";
import type { LocalePack } from "../types";

const locale = localeByCode("de");

/** Button names in the app. Not checked against its German strings yet; correct them here if they differ. */
const ui = {
  settings: "Einstellungen",
  integrations: "Integrationen",
  importFrom: "Aus TV Time importieren",
  chooseFile: "Datei auswählen",
  start: "Import starten",
  retry: "Fehlgeschlagene Elemente erneut versuchen",
};

const MONTHS = "Januar Februar März April Mai Juni Juli August September Oktober November Dezember".split(" ");

const de: LocalePack = {
  locale,
  home: {
    title: "ShowSeek: Serien- und Film-Tracker für Android",
    description:
      "Behalte Serien und Filme im Blick: gesehene Folgen, Watchlist, Bewertungen und Erinnerungen an neue Folgen. Der Serien-Tracker für Android.",
    appDescription: "Behalte Serien und Filme im Blick: gesehene Folgen, Watchlist, Bewertungen und Erinnerungen an neue Folgen.",
    updated: "2026-12-28",
  },
  messages: {
    nav: {
      label: "Hauptnavigation",
      logo: "ShowSeek-Startseite",
      openMenu: "Menü öffnen",
      closeMenu: "Menü schließen",
      items: [
        { label: "Funktionen", href: "/de#features" },
        { label: "Rezensionen", href: "/de#reviews" },
        { label: "TV Time Import", href: locale.guide },
        { label: "FAQ", href: "/de#faq" },
      ],
      download: { label: "Download", href: "/de#download" },
    },
    language: { label: "Sprache", onlyEnglish: "Diese Seite gibt es nur auf Englisch." },
    inEnglish: "auf Englisch",
    store: { badge: { src: badge, width: 646, height: 192 }, googlePlay: "Jetzt bei Google Play" },
    hero: {
      eyebrow: "Serien- und Film-Tracker",
      heading: "Alle deine Serien und Filme an einem Ort.",
      body: "Hake gesehene Folgen ab, pflege deine Watchlist, vergib Bewertungen und lass dich an neue Folgen erinnern, egal wo du schaust.",
      homeAlt: "Startbildschirm von ShowSeek mit angesagten Filmen und kommenden Neuerscheinungen",
      detailAlt: "Detailseite eines Titels in ShowSeek mit Schaltflächen für den Trailer und zum Markieren als gesehen",
    },
    features: {
      heading: "Alles, was du schaust, gut sortiert.",
      intro: "Eine Bibliothek für alle Serien, die du verfolgst, und alle Filme auf deiner Liste.",
      tabs: "Funktionen von ShowSeek",
      items: {
        progress: {
          title: "Serienfortschritt",
          body: "Sieh bei jeder Serie, welche Folge als Nächstes kommt und wie weit du bist, auch beim erneuten Ansehen.",
          alt: "Fortschrittsübersicht mit mehreren Serien, der nächsten Folge und einem Fortschrittsbalken",
        },
        lists: {
          title: "Watchlist und Listen",
          body: "Was du sehen willst, gerade schaust und schon gesehen hast, dazu Favoriten und eigene Listen.",
          alt: "Listenübersicht mit geplanten, laufenden und bereits gesehenen Titeln",
        },
        shuffle: {
          title: "Zufallsauswahl",
          body: "Du kannst dich nicht entscheiden? Lass ShowSeek aus einer Liste den Titel für heute Abend ziehen.",
          alt: "Zufallsauswahl aus der Watchlist, die bei Mystic River stehen bleibt",
        },
        mood: {
          title: "Nach Stimmung",
          body: "Gemütlich, verblüffend oder gruselig. Finde etwas, das zu deinem Abend passt.",
          alt: "Stimmungsauswahl mit Optionen wie gemütlich, verblüffend, Adrenalin und herzzerreißend",
        },
        reminders: {
          title: "Erinnerungen",
          body: "Lass dich am Ausstrahlungstag oder am Tag davor an neue Folgen erinnern.",
          alt: "Dialog für Erinnerungen, eingestellt auf jede Folge am Tag der Ausstrahlung",
        },
        share: {
          title: "Karten zum Teilen",
          body: "Mach aus jedem Titel eine Karte für deine Story, im Hochformat, quadratisch oder quer.",
          alt: "Karteneditor für Avengers: Endgame mit Optionen für Notiz, Format und Stil",
        },
      },
    },
    reviews: {
      heading: "Beliebt bei allen, die viel schauen.",
      intro: "Das sagen ShowSeek-Nutzer bei Google Play. Rezensionen aus dem Englischen übersetzt.",
      rated: (n) => `${n} von 5 Sternen`,
      read: (name) => `Rezension von ${name} bei Google Play lesen`,
      from: "Rezension bei",
      readAll: "Alle Rezensionen bei Google Play lesen",
      openQuote: "„",
      closeQuote: "“",
      quotes: {
        Yuri: "Eine der besten Apps, die ich gefunden habe, um den Überblick über das zu behalten, was ich schaue. Übersichtlich und leicht zu bedienen.",
        "teddy cruz":
          "Für jemanden, der ständig Filme und Serien schaut, ist diese App ein echter Segen. Vor allem der Kalender und die Stimmungsauswahl.",
        "James Key": "Der beste Serien- und Film-Tracker, den es für Android gibt.",
        "Kiss Mia": "Sehr einfach zu bedienen und hilft mir, bei den schon gesehenen Folgen nicht den Überblick zu verlieren. 10/10.",
        "Lance Reed": "Ein paar Wochen genutzt, dann habe ich mich für Premium entschieden. Lohnt sich wirklich.",
        "Kelleina Mighty": "Bei manchen Animes wusste ich nie, bei welcher Folge ich war. Das hier hilft sehr.",
        "Diogenes Chong": "Super, um die Lieblingsserien zu verfolgen, mit einer flüssigen, schicken Oberfläche.",
        "Nampa Smith": "Eine tolle App. Ich mag, dass sie mich erinnert und auf dem Laufenden hält.",
        "Shari McNeil": "Ziemlich einfach zu bedienen, und mir gefällt die aufgeräumte Oberfläche.",
        bankai: "Tolle App. Benutzerfreundlich und super effizient.",
      },
    },
    imports: {
      heading: "Nimm deinen Verlauf aus anderen Apps mit.",
      intro:
        "Übernimm deinen Verlauf in wenigen Minuten. Danach hält das, was du anderswo schaust, ShowSeek aktuell.",
      sources: {
        trakt: {
          title: "Trakt übernehmen",
          body: "Verbinde dein Trakt-Konto und übernimm Verlauf, Bewertungen und Listen. Der Abgleich läuft nur von Trakt zu ShowSeek.",
          link: "Trakt-Anleitung",
        },
        imdb: {
          title: "IMDb-Import",
          body: "Du bewertest schon bei IMDb? Nimm deine Bewertungen und deine Watchlist mit und mach einfach weiter.",
          link: "IMDb-Anleitung",
        },
        simkl: {
          title: "Simkl-Import",
          body: "Du kommst von Simkl? Übernimm deinen Verlauf, deine Bewertungen und deine Watchlist.",
          link: "Simkl-Anleitung",
        },
        showly: {
          title: "Showly-Import",
          body: "Exportiere ein Backup aus Showly und nimm Serien, gesehene Folgen, Filme, Bewertungen und eigene Listen mit.",
          link: "Showly-Anleitung",
        },
        tvtime: {
          title: "TV Time Import",
          body: "Du hast deine Daten vor dem Aus von TV Time gesichert? Nutze deine offizielle Datenauskunft oder einen Export aus TV Time Out, Liberator oder Data Extractor.",
          link: "Anleitung zum TV Time Import",
        },
        stremio: {
          title: "Stremio verbinden",
          body: "Was du in Stremio am Computer oder im Browser zu Ende schaust, wird in ShowSeek als gesehen markiert, auch Anime.",
          link: "Stremio-Anleitung",
          note: "Erfordert Stremio 5",
        },
      },
    },
    faq: {
      heading: "Häufige Fragen",
      items: [
        {
          q: "Gibt es ShowSeek für das iPhone?",
          a: "Nein. ShowSeek ist eine Android-App und bei Google Play erhältlich.",
        },
        {
          q: "Was ist die beste TV Time Alternative?",
          a: "Wenn du einen TV Time Export gesichert hast und Android nutzt, liest ShowSeek alle vier Dateiarten: die offizielle Datenauskunft, TV Time Out, Liberator und Data Extractor. Hast du ein iPhone oder fehlt dir vor allem die Community von TV Time, passt vielleicht eine andere App besser. Unser Vergleich stellt neun Optionen vor.",
          link: { href: "/compare/tv-time-alternatives", label: "TV Time Alternativen vergleichen" },
        },
        {
          q: "Kann ich meinen Verlauf aus TV Time, Trakt, IMDb, Simkl oder Showly importieren?",
          a: "Ja. ShowSeek importiert Dateien aus TV Time, IMDb, Simkl und Showly und übernimmt deine Daten aus Trakt. Den TV Time Export liest die App direkt, ohne Umweg über Trakt.",
          link: { href: locale.guide, label: "So funktioniert der TV Time Import" },
        },
        {
          q: "Erfasst ShowSeek, was ich in Stremio schaue?",
          a: "Ja. Installiere das ShowSeek-Add-on in Stremio am Computer oder auf web.stremio.com. Filme und Folgen, die du dort zu Ende schaust, werden in ShowSeek als gesehen markiert. Die Stremio-Apps für Smartphones werden nicht unterstützt.",
          link: { href: guidePath("stremio-sync"), label: "Stremio verbinden" },
        },
        {
          q: "Erinnert mich ShowSeek an neue Folgen?",
          a: "Ja. Leg für eine Serie eine Erinnerung an, und ShowSeek meldet sich am Ausstrahlungstag oder am Tag davor.",
        },
        {
          q: "Kann ich festhalten, was ich noch einmal schaue?",
          a: "Ja. Du kannst eine Folge erneut als gesehen eintragen oder eine Staffel oder ganze Serie noch einmal schauen und deinen Fortschritt ab der ersten Folge verfolgen. Wiederholungen, die in Trakt, TV Time oder Simkl gespeichert sind, kommen mit deinem Verlauf mit.",
        },
        {
          q: "Kann ich mit ShowSeek auch Anime verfolgen?",
          a: "Ja. Anime-Serien und -Filme erfasst du wie jeden anderen Titel, Folge für Folge. Schaust du Anime in Stremio, markiert das ShowSeek-Add-on auch diese Folgen.",
        },
      ],
    },
    download: {
      heading: "Starte noch heute deine Serien- und Filmbibliothek.",
      body: "Kostenlos für Android. Nimm deinen Verlauf aus Trakt, IMDb, Simkl, Showly und TV Time mit.",
    },
    guide: {
      breadcrumb: "Brotkrümelnavigation",
      home: "Startseite",
      updated: "Aktualisiert am",
      formatDate: (iso) => {
        const [y, m, d] = iso.split("-").map(Number);
        return `${d}. ${MONTHS[m - 1]} ${y}`;
      },
      keepReading: "Weiterlesen",
      read: "Anleitung lesen",
      logo: (brand) => `${brand}-Logo`,
    },
    footer: {
      tagline: "Der Tracker für alle Serien und Filme, die du schaust.",
      product: "Produkt",
      guides: "Anleitungen",
      guideLabels: {
        "tv-time-import": "TV Time Import",
        "trakt-sync": "Trakt",
        "imdb-import": "IMDb",
        "simkl-import": "Simkl",
        "showly-import": "Showly",
        "stremio-sync": "Stremio",
      },
      compare: "TV Time Alternativen",
      watchOrders: "Richtige Reihenfolge",
      allWatchOrders: "Alle Reihenfolgen",
      support: "Hilfe",
      emailSupport: "Support per E-Mail",
      playListing: "ShowSeek bei Google Play",
      social: "Social Media",
      onX: "ShowSeek auf X",
      rights: "Alle Rechte vorbehalten.",
      tmdb: "Posterbilder über TMDB. ShowSeek wird von TMDB weder unterstützt noch zertifiziert.",
      privacy: "Datenschutzerklärung",
      terms: "Nutzungsbedingungen",
      contact: "Kontakt",
    },
  },
  guide: {
    slug: "tv-time-import",
    brand: "tvtime",
    label: "TV Time Import",
    summary: "TV Time ist weg? Übernimm deinen gesicherten Export in ShowSeek, egal mit welchem Tool er erstellt wurde.",
    title: "TV Time importieren: die TV Time Alternative für Android",
    description:
      "TV Time ist abgeschaltet, dein Export funktioniert noch. Importiere Daten aus DSGVO-Auskunft, TV Time Out, Liberator oder Data Extractor in ShowSeek.",
    h1: "Importiere deine TV Time Daten in ShowSeek.",
    intro:
      "TV Time wurde im Juli 2026 eingestellt. Wenn du vorher einen Export gesichert hast, sind deine gesehenen Folgen aus all den Jahren nicht verloren. ShowSeek, eine TV Time Alternative für Android, liest die Dateien aller vier Tools, mit denen Nutzer ihre Daten gesichert haben, direkt ein. Ein Trakt-Konto brauchst du dafür nicht.",
    updated: "2026-12-28",
    stepsHeading: "TV Time Daten importieren in 5 Schritten",
    steps: [
      {
        title: "Lade deinen TV Time Export auf dein Smartphone",
        body: "Such die ZIP-, CSV- oder JSON-Dateien, die du vor der Abschaltung gesichert hast. Liegen sie in Google Drive, Dropbox oder einer E-Mail, lade sie zuerst auf dein Smartphone herunter.",
      },
      {
        title: "Öffne den TV Time Import",
        body: `Melde dich bei ShowSeek an, öffne den Tab **${ui.settings}**, wechsle zu **${ui.integrations}** und tippe auf **${ui.importFrom}**.`,
      },
      {
        title: "Wähle deine Exportdatei",
        body: `Tippe auf **${ui.chooseFile}** und wähle die ZIP-Datei oder die CSV- und JSON-Dateien daraus. ShowSeek erkennt selbst, welches Tool die Datei erstellt hat.`,
      },
      {
        title: "Prüfe die Vorschau und starte",
        body: `ShowSeek zeigt, wie viele Serien, Folgen, Filme und Listeneinträge gefunden wurden. Stimmen die Zahlen, tippe auf **${ui.start}** und lass die App geöffnet, bis der Import fertig ist.`,
      },
      {
        title: "Ergänze, was nicht gefunden wurde",
        body: "Die Zusammenfassung am Ende zeigt, was importiert und was übersprungen wurde und welche Titel nicht zugeordnet werden konnten. Such danach und füge sie von Hand hinzu.",
      },
    ],
    sections: [
      {
        id: "supported-exports",
        heading: "Welche TV Time Exporte kannst du importieren?",
        body: (
          <>
            <p>
              ShowSeek unterstützt vier Formate, und nicht jedes enthält dasselbe. Du weißt nicht, welches du hast? Wähle
              einfach die Datei aus: ShowSeek zeigt das erkannte Format an, bevor etwas importiert wird.
            </p>
            <FormatList
              formats={[
                {
                  name: "DSGVO-Datenauskunft (GDPR) von TV Time",
                  body: "Die ZIP-Datei, die TV Time dir auf deine Datenanfrage geschickt hat. Sie ist am vollständigsten: Verlauf, geplante Serien und Filme, Favoriten, Listen, Bewertungen für Serien und Filme sowie wiederholtes Ansehen. Filme haben darin keine ID und werden deshalb über den Titel zugeordnet.",
                },
                {
                  name: "TV Time Out (von Refract)",
                  body: (
                    <>
                      CSV- oder JSON-Dateien mit Namen wie <code>tvtime-series</code> und <code>tvtime-movies</code>, meist mit
                      Datum im Namen, oder die ZIP-Datei, in der sie liegen. Enthält Serien, Folgen, Filme und Listen, aber keine
                      Bewertungen.
                    </>
                  ),
                },
                {
                  name: "TV Time Liberator",
                  body: (
                    <>
                      Die Datei <code>tv-time-export.zip</code> aus der Browser-Erweiterung oder dem Kommandozeilen-Tool, oder
                      die Dateien <code>shows.json</code> und <code>movies.json</code> daraus. Enthält Serien, Folgen, Filme,
                      Favoriten und Listen. Bei den Bewertungen werden nur die für Filme übernommen.
                    </>
                  ),
                },
                {
                  name: "TV Time Data Extractor",
                  body: (
                    <>
                      Eine einzelne Datei, <code>tv-time-export.csv</code>. <strong>Importiert werden nur gesehene Filme</strong>{" "}
                      mit Datum, denn bei den Folgen fehlt die Angabe, zu welcher Serie sie gehören. Bewertungen und Listen sind
                      nicht enthalten.
                    </>
                  ),
                },
              ]}
            />
            <p>
              Du hast mehrere Exporte? Importiere sie einzeln und mische keine Dateien aus verschiedenen Tools. Was schon in deiner Bibliothek ist, wird nicht doppelt angelegt.
            </p>
          </>
        ),
      },
      {
        id: "what-transfers",
        heading: "Was von TV Time zu ShowSeek übernommen wird",
        body: (
          <>
            <ul>
              <li>
                <strong>Dein Verlauf.</strong> Folgen und Filme, die du als gesehen markiert hast, jeweils mit Datum. Beim Data
                Extractor nur die Filme.
              </li>
              <li>
                <strong>Der Status deiner Serien.</strong> Was du gerade geschaut, geplant oder abgebrochen hast, außer beim Data
                Extractor.
              </li>
              <li>
                <strong>Favoriten und Listen.</strong> Listen kommen aus der DSGVO-Auskunft, TV Time Out und Liberator, Favoriten
                aus der DSGVO-Auskunft und Liberator.
              </li>
              <li>
                <strong>Bewertungen, je nach Format.</strong> Für Serien und Filme aus der DSGVO-Auskunft, bei Liberator nur für
                Filme. TV Time Out und Data Extractor enthalten keine.
              </li>
              <li>
                <strong>Wiederholungen.</strong> Enthält die Datei eine Folge oder einen Film mehrmals, wie bei der DSGVO-Auskunft, werden auch diese Wiederholungen übernommen, jede mit ihrem Datum. Bei einer Folge mit sehr langem Verlauf behält ShowSeek die neuesten.
              </li>
            </ul>
            <p>Bewertungen einzelner Folgen werden bei keinem Format importiert.</p>
            <p>
              Du nutzt ShowSeek schon? Es wird nichts gelöscht, und deine Filme und Bewertungen bleiben, wie sie sind. Hast du
              eine Folge laut Datei öfter gesehen als laut ShowSeek, wird der Rest ergänzt, und die Folge übernimmt die Daten aus
              der Datei.
            </p>
            <p>
              Die Datei wird auf deinem Smartphone gelesen. An ShowSeek gehen nur dein Verlauf, deine Bewertungen, Favoriten und
              Listen, niemals deine Zugangs- oder Kontodaten von TV Time.
            </p>
          </>
        ),
      },
      {
        id: "find-export",
        heading: "Wo du deinen TV Time Export nach dem Ende findest",
        body: (
          <>
            <p>TV Time gibt es nicht mehr, du brauchst also die Datei von damals. Schau hier nach:</p>
            <ul>
              <li>In deinem Postfach: die Antwort von TV Time auf deine Datenanfrage, mit ZIP-Anhang oder Download-Link.</li>
              <li>
                Im Download-Ordner deines Smartphones, in Google Drive und anderen Clouds: Dateien mit <code>tvtime</code> oder{" "}
                <code>tv-time-export</code> im Namen.
              </li>
              <li>
                Im Download-Ordner des Computers, auf dem du Liberator oder Data Extractor benutzt hast. Kopiere die Datei von dort
                auf dein Smartphone.
              </li>
            </ul>
            <p>
              Dein Verlauf liegt auch bei einem anderen Dienst? Dann helfen dir unsere englischen Anleitungen für{" "}
              <SiteLink mark={false} to={guidePath("trakt-sync")}>Trakt</SiteLink>,{" "}
              <SiteLink mark={false} to={guidePath("imdb-import")}>IMDb</SiteLink>,{" "}
              <SiteLink mark={false} to={guidePath("simkl-import")}>Simkl</SiteLink> und{" "}
              <SiteLink mark={false} to={guidePath("showly-import")}>Showly</SiteLink>.
            </p>
          </>
        ),
      },
      {
        id: "errors",
        heading: "Fehler beim TV Time Import beheben",
        body: (
          <ul>
            <li>
              <strong>Die Datei lässt sich nicht öffnen.</strong> Wahrscheinlich liegt sie noch in der Cloud. Lade sie auf dein
              Smartphone herunter und wähle sie noch einmal aus.
            </li>
            <li>
              <strong>Sie enthält nur Kontodaten.</strong> Manche Exporte bestehen aus mehreren Dateien, und du hast die mit dem
              Profil gewählt. Nimm den vollständigen Datenexport.
            </li>
            <li>
              <strong>Es ist die Übersichtsseite von TV Time.</strong> TV Time Out liefert eine Übersichtsseite mit. Wähle
              stattdessen die CSV- oder JSON-Dateien daneben.
            </li>
            <li>
              <strong>Die Dateien stammen aus verschiedenen Tools.</strong> Du hast zwei Exporte gleichzeitig ausgewählt.
              Importiere jeden für sich.
            </li>
            <li>
              <strong>Es fehlen Titel.</strong> Wird ein Titel nicht gefunden oder passen mehrere, überspringt ShowSeek ihn, statt
              zu raten. Am Ende siehst du die Liste und kannst sie selbst hinzufügen.
            </li>
            <li>
              <strong>Der Import wurde unterbrochen.</strong> Starte ihn mit derselben Datei neu, dann läuft er dort weiter, wo er
              aufgehört hat. Ist nur ein Teil fehlgeschlagen, sendet <strong>{ui.retry}</strong> nur das, was fehlt.
            </li>
            <li>
              <strong>Die Datei ist zu groß.</strong> ShowSeek importiert Exporte bis 150 MB.
            </li>
          </ul>
        ),
      },
      {
        id: "why-showseek",
        heading: "Warum ShowSeek eine gute TV Time Alternative ist",
        body: (
          <>
            <p>
              ShowSeek deckt ab, was viele an TV Time vermissen: die <strong>nächste Folge</strong> jeder Serie, auch beim erneuten Ansehen,{" "}
              <strong>Erinnerungen an neue Folgen</strong> und <strong>Listen</strong> für alles, was du gerade schaust, noch sehen
              willst und schon beendet hast.
            </p>
            <p>
              Wenn du Stremio am Computer nutzt, markiert das{" "}
              <SiteLink to={guidePath("stremio-sync")}>ShowSeek-Add-on für Stremio</SiteLink> als gesehen, was du dort zu Ende
              schaust.
            </p>
            <p>
              Noch unentschlossen? Vergleiche neun Apps unter{" "}
              <SiteLink to="/compare/tv-time-alternatives">die besten TV Time Alternativen</SiteLink>.
            </p>
          </>
        ),
      },
    ],
    faqs: [
      {
        q: "Gibt es eine TV Time Alternative, die meinen Verlauf importiert?",
        a: "Ja. ShowSeek importiert TV Time Exporte unter Android: die DSGVO-Datenauskunft sowie Dateien aus TV Time Out, TV Time Liberator und TV Time Data Extractor. Aus Letzterem nur die Filme.",
      },
      {
        q: "Brauche ich Trakt, um von TV Time zu ShowSeek zu wechseln?",
        a: "Nein. ShowSeek liest deinen TV Time Export direkt. Du musst ihn nicht vorher bei Trakt, Simkl oder einem anderen Dienst hochladen.",
      },
      {
        q: "Überschreibt der Import, was ich schon in ShowSeek habe?",
        a: "Es wird nichts gelöscht, und deine Filme und Bewertungen bleiben, wie sie sind. Enthält die Datei eine Folge öfter, wird der Rest ergänzt, und die Folge übernimmt die Daten aus der Datei.",
      },
      {
        q: "Werden Bewertungen und Wiederholungen importiert?",
        a: "Das hängt vom Format ab. Die DSGVO-Auskunft enthält Bewertungen für Serien und Filme, Liberator nur für Filme, TV Time Out und Data Extractor gar keine. Bewertungen einzelner Folgen werden nicht importiert. Wiederholungen werden importiert, wenn die Datei sie enthält, wie bei der DSGVO-Auskunft.",
      },
      {
        q: "Wie lange dauert der Import?",
        a: "Bei großen Bibliotheken kann es ein paar Minuten dauern. Lass ShowSeek währenddessen geöffnet. Bricht der Import ab, starte ihn mit derselben Datei neu, und er läuft dort weiter, wo er aufgehört hat.",
      },
    ],
    related: ["simkl-import", "trakt-sync"],
  },
};

export default de;
