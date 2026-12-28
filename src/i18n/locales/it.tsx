import badge from "../../assets/badges/google-play-it.webp";
import { SiteLink } from "../../components/SiteLink";
import { guidePath } from "../../guides/types";
import { FormatList } from "../FormatList";
import { localeByCode } from "../locales";
import type { LocalePack } from "../types";

const locale = localeByCode("it");

/** Button names in the app. Not checked against its Italian strings yet; correct them here if they differ. */
const ui = {
  settings: "Impostazioni",
  integrations: "Integrazioni",
  importFrom: "Importa da TV Time",
  chooseFile: "Scegli file",
  start: "Avvia importazione",
  retry: "Riprova gli elementi non riusciti",
};

const MONTHS = "gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre".split(" ");

const it: LocalePack = {
  locale,
  home: {
    title: "ShowSeek: app per tenere traccia di serie TV e film",
    description:
      "Tieni traccia di serie TV e film: episodi visti, liste di titoli da vedere, voti e promemoria per le nuove uscite. App per Android.",
    appDescription: "Tieni traccia di serie TV e film: episodi visti, liste di titoli da vedere, voti e promemoria per le nuove uscite.",
    updated: "2026-12-28",
  },
  messages: {
    nav: {
      label: "Principale",
      logo: "Home di ShowSeek",
      openMenu: "Apri il menu",
      closeMenu: "Chiudi il menu",
      items: [
        { label: "Funzioni", href: "/it#features" },
        { label: "Recensioni", href: "/it#reviews" },
        { label: "Importa da TV Time", href: locale.guide },
        { label: "FAQ", href: "/it#faq" },
      ],
      download: { label: "Scarica", href: "/it#download" },
    },
    language: { label: "Lingua", onlyEnglish: "Questa pagina è disponibile solo in inglese." },
    inEnglish: "in inglese",
    store: { badge: { src: badge, width: 646, height: 192 }, googlePlay: "Disponibile su Google Play" },
    hero: {
      eyebrow: "Serie TV e film sotto controllo",
      heading: "Tutte le tue serie TV e i tuoi film in un unico posto.",
      body: "Segna gli episodi visti, crea liste di titoli da vedere, dai i tuoi voti e ricevi promemoria per le nuove uscite, ovunque tu guardi.",
      homeAlt: "Schermata iniziale di ShowSeek con film di tendenza e prossime uscite",
      detailAlt: "Scheda di un titolo in ShowSeek con i pulsanti per vedere il trailer e segnarlo come visto",
    },
    features: {
      heading: "Tutto quello che guardi, in ordine.",
      intro: "Un’unica libreria per le serie che segui e i film che vuoi vedere.",
      tabs: "Funzioni di ShowSeek",
      items: {
        progress: {
          title: "Progressi",
          body: "Scopri qual è il prossimo episodio e a che punto sei in ogni serie, anche quando la rivedi.",
          alt: "Schermata dei progressi con varie serie, il prossimo episodio e una barra di avanzamento",
        },
        lists: {
          title: "Liste",
          body: "Cosa vuoi vedere, cosa stai guardando e cosa hai già visto, più i preferiti e le liste create da te.",
          alt: "Schermata delle liste con titoli da vedere, in corso e già visti",
        },
        shuffle: {
          title: "Scelta casuale",
          body: "Non sai decidere? Mescola una lista e lascia che ShowSeek scelga cosa guardare stasera.",
          alt: "Scelta casuale dalla lista dei titoli da vedere, ferma su Mystic River",
        },
        mood: {
          title: "In base all’umore",
          body: "Rilassante, spiazzante o da brividi. Trova qualcosa di adatto alla serata.",
          alt: "Scelta dell’umore con opzioni come rilassante, spiazzante, adrenalina e straziante",
        },
        reminders: {
          title: "Promemoria",
          body: "Ricevi una notifica il giorno della messa in onda o il giorno prima di ogni nuovo episodio.",
          alt: "Finestra per impostare un promemoria per ogni episodio, il giorno della messa in onda",
        },
        share: {
          title: "Card da condividere",
          body: "Trasforma qualsiasi titolo in una card per le tue storie: verticale, quadrata o orizzontale.",
          alt: "Editor di card per Avengers: Endgame con opzioni per nota, formato e stile",
        },
      },
    },
    reviews: {
      heading: "Piace a chi guarda di tutto.",
      intro: "Cosa dicono gli utenti di ShowSeek su Google Play. Recensioni tradotte dall’inglese.",
      rated: (n) => `${n} stelle su 5`,
      read: (name) => `Leggi la recensione di ${name} su Google Play`,
      from: "Recensione su",
      readAll: "Leggi tutte le recensioni su Google Play",
      openQuote: "«",
      closeQuote: "»",
      quotes: {
        Yuri: "Una delle migliori app che ho trovato per tenere traccia di quello che guardo. Pulita e facile da usare.",
        "teddy cruz":
          "Per chi divora film e serie, questa app è letteralmente una manna dal cielo. Soprattutto il calendario e la scelta in base all’umore.",
        "James Key": "La migliore app per tenere traccia di serie TV e film su Android.",
        "Kiss Mia": "Facilissima da usare e mi aiuta a non perdere il conto degli episodi già visti. 10/10.",
        "Lance Reed": "L’ho usata un paio di settimane, poi ho deciso di prendere Premium. Ne vale davvero la pena.",
        "Kelleina Mighty": "Facevo fatica a ricordare a che episodio ero in alcuni anime, e questa app aiuta molto.",
        "Diogenes Chong": "Ottima per seguire le tue serie preferite, con un’interfaccia fluida ed elegante.",
        "Nampa Smith": "È un’ottima app. Mi piace che mi mandi promemoria e mi tenga aggiornato.",
        "Shari McNeil": "Abbastanza facile da usare, e mi piace quanto è ordinata l’interfaccia.",
        bankai: "Ottima app. Intuitiva e super efficiente.",
      },
    },
    imports: {
      heading: "Porta con te la cronologia di altre app.",
      intro:
        "Porta la tua cronologia in pochi minuti, poi lascia che quello che guardi altrove tenga ShowSeek aggiornata.",
      sources: {
        trakt: {
          title: "Dati da Trakt",
          body: "Collega il tuo account Trakt e copia cronologia, voti e liste. La sincronizzazione va solo da Trakt a ShowSeek.",
          link: "Guida per Trakt",
        },
        imdb: {
          title: "Importa da IMDb",
          body: "Dai già i voti su IMDb? Porta con te i voti e la lista dei titoli da vedere, e riparti da dove eri.",
          link: "Guida per IMDb",
        },
        simkl: {
          title: "Importa da Simkl",
          body: "Arrivi da Simkl? Porta con te cronologia, voti e titoli da vedere.",
          link: "Guida per Simkl",
        },
        showly: {
          title: "Importa da Showly",
          body: "Esporta un backup da Showly e porta con te serie, episodi visti, film, voti e liste personalizzate.",
          link: "Guida per Showly",
        },
        tvtime: {
          title: "Importa da TV Time",
          body: "Hai salvato i tuoi dati prima della chiusura di TV Time? Usa la richiesta ufficiale dei dati o un file di TV Time Out, Liberator o Data Extractor.",
          link: "Guida per importare da TV Time",
        },
        stremio: {
          title: "Collega Stremio",
          body: "Quello che finisci di guardare in Stremio su computer o sul web viene segnato come visto in ShowSeek, anime compresi.",
          link: "Guida per Stremio",
          note: "Richiede Stremio 5",
        },
      },
    },
    faq: {
      heading: "Domande frequenti",
      items: [
        {
          q: "ShowSeek è disponibile per iPhone?",
          a: "No. ShowSeek è un’app per Android e si scarica da Google Play.",
        },
        {
          q: "Qual è la migliore alternativa a TV Time?",
          a: "Se hai salvato un’esportazione di TV Time e usi Android, ShowSeek legge tutti e quattro i tipi di file: la richiesta ufficiale dei dati, TV Time Out, Liberator e Data Extractor. Se hai un iPhone, o ti manca soprattutto la community di TV Time, forse un’altra app fa più per te. Il nostro confronto presenta nove opzioni.",
          link: { href: "/compare/tv-time-alternatives", label: "Confronta le alternative a TV Time" },
        },
        {
          q: "Posso importare la cronologia da TV Time, Trakt, IMDb, Simkl o Showly?",
          a: "Sì. ShowSeek importa i file di TV Time, IMDb, Simkl e Showly e copia i tuoi dati da Trakt. L’esportazione di TV Time viene letta direttamente, senza passare prima da Trakt.",
          link: { href: locale.guide, label: "Come importare da TV Time" },
        },
        {
          q: "ShowSeek registra quello che guardo su Stremio?",
          a: "Sì. Installa il componente aggiuntivo di ShowSeek in Stremio per computer o su web.stremio.com: i film e gli episodi che finisci lì vengono segnati come visti in ShowSeek. Le app di Stremio per smartphone non sono supportate.",
          link: { href: guidePath("stremio-sync"), label: "Come collegare Stremio" },
        },
        {
          q: "ShowSeek mi avvisa quando escono nuovi episodi?",
          a: "Sì. Imposta un promemoria per una serie e ShowSeek ti avvisa il giorno della messa in onda o il giorno prima.",
        },
        {
          q: "Posso registrare quello che rivedo?",
          a: "Sì. Puoi registrare un’altra visione di un episodio, oppure rivedere una stagione o una serie intera e seguire i progressi dal primo episodio. Le visioni ripetute già presenti in Trakt, TV Time o Simkl arrivano insieme alla cronologia.",
        },
        {
          q: "Posso seguire gli anime con ShowSeek?",
          a: "Sì. Serie e film anime si registrano come qualsiasi altro titolo, episodio per episodio. Se guardi anime su Stremio, il componente aggiuntivo di ShowSeek segna anche quegli episodi.",
        },
      ],
    },
    download: {
      heading: "Inizia oggi la tua libreria di serie e film.",
      body: "Gratis per Android. Porta con te la cronologia di Trakt, IMDb, Simkl, Showly e TV Time.",
    },
    guide: {
      breadcrumb: "Percorso di navigazione",
      home: "Home",
      updated: "Aggiornato il",
      formatDate: (iso) => {
        const [y, m, d] = iso.split("-").map(Number);
        return `${d} ${MONTHS[m - 1]} ${y}`;
      },
      keepReading: "Continua a leggere",
      read: "Leggi la guida",
      logo: (brand) => `Logo di ${brand}`,
    },
    footer: {
      tagline: "L’app per tenere traccia di tutte le serie TV e i film che guardi.",
      product: "Prodotto",
      guides: "Guide",
      guideLabels: {
        "tv-time-import": "Importa da TV Time",
        "trakt-sync": "Trakt",
        "imdb-import": "IMDb",
        "simkl-import": "Simkl",
        "showly-import": "Showly",
        "stremio-sync": "Stremio",
      },
      compare: "Alternative a TV Time",
      watchOrders: "In che ordine guardare",
      allWatchOrders: "Tutti gli ordini",
      support: "Assistenza",
      emailSupport: "Scrivi all’assistenza",
      playListing: "Pagina su Google Play",
      social: "Social",
      onX: "ShowSeek su X",
      rights: "Tutti i diritti riservati.",
      tmdb: "Locandine fornite da TMDB. ShowSeek non è approvata né certificata da TMDB.",
      privacy: "Informativa sulla privacy",
      terms: "Termini di servizio",
      contact: "Contatti",
    },
  },
  guide: {
    slug: "tv-time-import",
    brand: "tvtime",
    label: "Importa da TV Time",
    summary: "TV Time ha chiuso? Porta la tua esportazione in ShowSeek, qualunque strumento tu abbia usato.",
    title: "Importare da TV Time: l’alternativa a TV Time per Android",
    description:
      "TV Time ha chiuso, ma la tua esportazione funziona ancora. Importa in ShowSeek i dati GDPR o i file di TV Time Out, Liberator e Data Extractor.",
    h1: "Importa la cronologia di TV Time in ShowSeek.",
    intro:
      "TV Time ha chiuso a luglio 2026. Se avevi salvato un’esportazione, i tuoi anni di episodi visti non sono andati persi. ShowSeek, un’alternativa a TV Time per Android, legge direttamente i file dei quattro strumenti usati per salvare i dati, senza dover prima creare un account Trakt.",
    updated: "2026-12-28",
    stepsHeading: "Come importare i dati di TV Time in 5 passaggi",
    steps: [
      {
        title: "Copia l’esportazione di TV Time sul telefono",
        body: "Trova i file ZIP, CSV o JSON che avevi salvato prima della chiusura. Se sono su Google Drive, Dropbox o in un’e-mail, scaricali prima sul telefono.",
      },
      {
        title: "Apri l’importazione da TV Time",
        body: `Accedi a ShowSeek, vai nella scheda **${ui.settings}**, apri **${ui.integrations}** e tocca **${ui.importFrom}**.`,
      },
      {
        title: "Scegli il file",
        body: `Tocca **${ui.chooseFile}** e seleziona lo ZIP, oppure i file CSV e JSON che contiene. ShowSeek riconosce quale strumento ha creato il file.`,
      },
      {
        title: "Controlla l’anteprima e avvia",
        body: `ShowSeek mostra quante serie, episodi, film ed elementi delle liste ha trovato. Se i numeri tornano, tocca **${ui.start}** e lascia l’app aperta fino alla fine.`,
      },
      {
        title: "Aggiungi quello che non è stato trovato",
        body: "Il riepilogo finale indica cosa è stato importato, cosa è stato saltato e quali titoli non sono stati riconosciuti. Cercali e aggiungili a mano.",
      },
    ],
    sections: [
      {
        id: "supported-exports",
        heading: "Quali esportazioni di TV Time puoi importare",
        body: (
          <>
            <p>
              ShowSeek supporta quattro formati, che non contengono tutti le stesse cose. Non sai quale hai? Scegli il file:
              ShowSeek mostra il formato rilevato prima di importare qualsiasi cosa.
            </p>
            <FormatList
              formats={[
                {
                  name: "Richiesta dei dati GDPR di TV Time",
                  body: "Lo ZIP che TV Time ti ha inviato quando hai chiesto una copia dei tuoi dati. È il più completo: cronologia, serie e film da vedere, preferiti, liste, voti di serie e film, e quello che hai rivisto. I film non hanno un identificativo, quindi vengono cercati per titolo.",
                },
                {
                  name: "TV Time Out (di Refract)",
                  body: (
                    <>
                      File CSV o JSON chiamati <code>tvtime-series</code>, <code>tvtime-movies</code> e così via, di solito con una
                      data nel nome, oppure lo ZIP che li contiene. Include serie, episodi, film e liste, ma non i voti.
                    </>
                  ),
                },
                {
                  name: "TV Time Liberator",
                  body: (
                    <>
                      Il file <code>tv-time-export.zip</code> dell’estensione per browser o dello strumento da riga di comando,
                      oppure i suoi file <code>shows.json</code> e <code>movies.json</code>. Include serie, episodi, film, preferiti
                      e liste. Dei voti vengono importati solo quelli dei film.
                    </>
                  ),
                },
                {
                  name: "TV Time Data Extractor",
                  body: (
                    <>
                      Un solo file, <code>tv-time-export.csv</code>. <strong>Vengono importati solo i film visti</strong>, con la
                      data: le righe degli episodi non indicano a quale serie appartengono. Non contiene voti né liste.
                    </>
                  ),
                },
              ]}
            />
            <p>
              Hai più di un’esportazione? Importale una alla volta, senza mescolare file di strumenti diversi. Quello che è già nella tua libreria non viene duplicato.
            </p>
          </>
        ),
      },
      {
        id: "what-transfers",
        heading: "Cosa passa da TV Time a ShowSeek",
        body: (
          <>
            <ul>
              <li>
                <strong>Cronologia.</strong> Gli episodi e i film che avevi segnato come visti, con la data. Con Data Extractor,
                solo i film.
              </li>
              <li>
                <strong>Stato delle serie.</strong> Quelle che stavi guardando, quelle da vedere e quelle abbandonate, tranne con
                Data Extractor.
              </li>
              <li>
                <strong>Preferiti e liste.</strong> Le liste sono nelle esportazioni GDPR, TV Time Out e Liberator; i preferiti in
                quelle GDPR e Liberator.
              </li>
              <li>
                <strong>Voti, in base al formato.</strong> Di serie e film con l’esportazione GDPR, solo dei film con Liberator. TV
                Time Out e Data Extractor non li contengono.
              </li>
              <li>
                <strong>Visioni ripetute.</strong> Se il file riporta più volte un episodio o un film, come l’esportazione GDPR, anche queste visioni vengono importate, ognuna con la sua data. Se un episodio ha una cronologia molto lunga, ShowSeek conserva le più recenti.
              </li>
            </ul>
            <p>I voti dei singoli episodi non vengono importati con nessun formato.</p>
            <p>
              Usi già ShowSeek? Non viene eliminato nulla, e i tuoi film e i tuoi voti restano come sono. Se nel file un episodio
              risulta visto più volte che in ShowSeek, le visioni mancanti vengono aggiunte e l’episodio prende le date del file.
            </p>
            <p>
              Il file viene letto sul tuo telefono. A ShowSeek arrivano solo cronologia, voti, preferiti e liste, mai le credenziali
              o i dati del tuo account TV Time.
            </p>
          </>
        ),
      },
      {
        id: "find-export",
        heading: "Dove trovare l’esportazione dopo la chiusura di TV Time",
        body: (
          <>
            <p>TV Time non esiste più, quindi ti serve il file che avevi salvato allora. Controlla:</p>
            <ul>
              <li>La posta: la risposta di TV Time alla tua richiesta dei dati, con uno ZIP allegato o un link per scaricarlo.</li>
              <li>
                La cartella Download del telefono, Google Drive e gli altri cloud: file con <code>tvtime</code> o{" "}
                <code>tv-time-export</code> nel nome.
              </li>
              <li>La cartella Download del computer su cui hai usato Liberator o Data Extractor. Copia il file sul telefono.</li>
            </ul>
            <p>
              La tua cronologia è anche altrove? Leggi le nostre guide in inglese per{" "}
              <SiteLink mark={false} to={guidePath("trakt-sync")}>Trakt</SiteLink>,{" "}
              <SiteLink mark={false} to={guidePath("imdb-import")}>IMDb</SiteLink>,{" "}
              <SiteLink mark={false} to={guidePath("simkl-import")}>Simkl</SiteLink> e{" "}
              <SiteLink mark={false} to={guidePath("showly-import")}>Showly</SiteLink>.
            </p>
          </>
        ),
      },
      {
        id: "errors",
        heading: "Errori di importazione da TV Time e come risolverli",
        body: (
          <ul>
            <li>
              <strong>Il file non si apre.</strong> Probabilmente è ancora nel cloud. Scaricalo sul telefono e sceglilo di nuovo.
            </li>
            <li>
              <strong>Contiene solo i dati dell’account.</strong> Alcune esportazioni sono divise in più file e hai scelto quello del
              profilo. Scegli l’esportazione completa.
            </li>
            <li>
              <strong>È la pagina di riepilogo di TV Time.</strong> TV Time Out include una pagina di riepilogo. Scegli i file CSV o
              JSON che si trovano accanto.
            </li>
            <li>
              <strong>I file provengono da strumenti diversi.</strong> Hai selezionato due esportazioni insieme. Importale
              separatamente.
            </li>
            <li>
              <strong>Mancano dei titoli.</strong> Se un titolo non si trova o ha più corrispondenze possibili, viene saltato invece
              di tirare a indovinare. L’elenco appare alla fine, così puoi aggiungerli tu.
            </li>
            <li>
              <strong>L’importazione si è fermata.</strong> Avviala di nuovo con lo stesso file e riprenderà da dove si era
              interrotta. Se è fallita solo una parte, <strong>{ui.retry}</strong> invia solo quello che manca.
            </li>
            <li>
              <strong>Il file è troppo grande.</strong> ShowSeek importa esportazioni fino a 150 MB.
            </li>
          </ul>
        ),
      },
      {
        id: "why-showseek",
        heading: "Perché ShowSeek è una buona alternativa a TV Time",
        body: (
          <>
            <p>
              ShowSeek copre ciò che più manca di TV Time: il <strong>prossimo episodio</strong> di ogni serie, anche quando la rivedi, i{" "}
              <strong>promemoria per le nuove uscite</strong> e le <strong>liste</strong> con quello che stai guardando, quello che
              vuoi vedere e quello che hai finito.
            </p>
            <p>
              Se usi Stremio sul computer, il{" "}
              <SiteLink to={guidePath("stremio-sync")}>componente aggiuntivo di ShowSeek per Stremio</SiteLink> segna come visto
              quello che finisci lì.
            </p>
            <p>
              Ci stai ancora pensando? Confronta nove app tra{" "}
              <SiteLink to="/compare/tv-time-alternatives">le migliori alternative a TV Time</SiteLink>.
            </p>
          </>
        ),
      },
    ],
    faqs: [
      {
        q: "Esiste un’alternativa a TV Time che importi la mia cronologia?",
        a: "Sì. ShowSeek importa su Android le esportazioni di TV Time: la richiesta dei dati GDPR e i file di TV Time Out, TV Time Liberator e TV Time Data Extractor. Da quest’ultimo, solo i film.",
      },
      {
        q: "Serve Trakt per passare da TV Time a ShowSeek?",
        a: "No. ShowSeek legge direttamente la tua esportazione di TV Time, senza caricarla prima su Trakt, Simkl o altri servizi.",
      },
      {
        q: "L’importazione cancella quello che ho già in ShowSeek?",
        a: "No. Non viene eliminato nulla, e i tuoi film e i tuoi voti restano come sono. Se il file contiene più visioni di un episodio, vengono aggiunte e l’episodio prende le date del file.",
      },
      {
        q: "Vengono importati i voti e le visioni ripetute?",
        a: "Dipende dal formato. L’esportazione GDPR contiene i voti di serie e film, Liberator solo quelli dei film, TV Time Out e Data Extractor nessuno. I voti degli episodi non vengono importati. Le visioni ripetute vengono importate se il file le contiene, come l’esportazione GDPR.",
      },
      {
        q: "Quanto dura l’importazione?",
        a: "Per una libreria grande possono volerci alcuni minuti. Nel frattempo lascia ShowSeek aperta. Se si interrompe, avviala di nuovo con lo stesso file e riprenderà da dove si era fermata.",
      },
    ],
    related: ["simkl-import", "trakt-sync"],
  },
};

export default it;
