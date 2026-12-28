import badge from "../../assets/badges/google-play-es.webp";
import { SiteLink } from "../../components/SiteLink";
import { guidePath } from "../../guides/types";
import { FormatList } from "../FormatList";
import { localeByCode } from "../locales";
import type { LocalePack } from "../types";

const locale = localeByCode("es");

/** Button names as the app shows them (show-seek: src/i18n/locales/es-ES.json). Change them here when the app does. */
const ui = {
  settings: "Ajustes",
  integrations: "Integraciones",
  importFrom: "Importar desde TV Time",
  chooseFile: "Elegir archivo",
  start: "Iniciar importación",
  retry: "Reintentar elementos fallidos",
};

const MONTHS = "enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre".split(" ");

const es: LocalePack = {
  locale,
  home: {
    title: "ShowSeek: app para seguir series y películas",
    description:
      "Lleva el control de tus series y películas: episodios vistos, listas de pendientes, valoraciones y avisos de estreno. App para Android.",
    appDescription: "Lleva el control de series y películas: episodios vistos, listas de pendientes, valoraciones y avisos de estreno.",
    updated: "2026-12-28",
  },
  messages: {
    nav: {
      label: "Principal",
      logo: "Inicio de ShowSeek",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      items: [
        { label: "Funciones", href: "/es#features" },
        { label: "Reseñas", href: "/es#reviews" },
        { label: "Importar TV Time", href: locale.guide },
        { label: "Preguntas", href: "/es#faq" },
      ],
      download: { label: "Descargar", href: "/es#download" },
    },
    language: { label: "Idioma", onlyEnglish: "Esta página solo está en inglés." },
    inEnglish: "en inglés",
    store: { badge: { src: badge, width: 646, height: 192 }, googlePlay: "Disponible en Google Play" },
    hero: {
      eyebrow: "Series y películas bajo control",
      heading: "Todas tus series y películas en un solo lugar.",
      body: "Marca los episodios vistos, organiza tus listas de pendientes, puntúa lo que ves y recibe avisos de estreno, lo veas donde lo veas.",
      homeAlt: "Pantalla de inicio de ShowSeek con películas en tendencia y próximos estrenos",
      detailAlt: "Ficha de un título en ShowSeek con los botones para ver el tráiler y marcarlo como visto",
    },
    features: {
      heading: "Todo lo que ves, bien organizado.",
      intro: "Una sola biblioteca para las series que sigues y las películas que tienes pendientes.",
      tabs: "Funciones de ShowSeek",
      items: {
        progress: {
          title: "Progreso de series",
          body: "Mira cuál es el próximo episodio y cuánto te falta en cada serie, también cuando la vuelves a ver.",
          alt: "Pantalla de progreso con varias series, su próximo episodio y una barra de avance",
        },
        lists: {
          title: "Listas",
          body: "Pendientes, Viendo, Ya vistos y Favoritos, además de las listas que tú crees.",
          alt: "Pantalla de listas con títulos pendientes, en curso y ya vistos",
        },
        shuffle: {
          title: "Elección al azar",
          body: "¿No te decides? Mezcla cualquier lista y deja que ShowSeek elija qué ver esta noche.",
          alt: "Selección aleatoria sobre la lista de pendientes, que se detiene en Mystic River",
        },
        mood: {
          title: "Según tu ánimo",
          body: "Algo acogedor, que te vuele la cabeza o que dé miedo. Encuentra lo que pega con tu noche.",
          alt: "Selector de ánimo con opciones como acogedor, alucinante, adrenalina y desgarrador",
        },
        reminders: {
          title: "Avisos de estreno",
          body: "Recibe una notificación el día de emisión o el día anterior a cada episodio nuevo.",
          alt: "Ventana para crear un recordatorio de cada episodio el día de su emisión",
        },
        share: {
          title: "Tarjetas para compartir",
          body: "Convierte cualquier título en una tarjeta para tus historias: vertical, cuadrada u horizontal.",
          alt: "Editor de tarjetas para Avengers: Endgame con opciones de nota, formato y estilo",
        },
      },
    },
    reviews: {
      heading: "Les encanta a quienes ven de todo.",
      intro: "Lo que dicen los usuarios de ShowSeek en Google Play. Reseñas traducidas del inglés.",
      rated: (n) => `${n} de 5 estrellas`,
      read: (name) => `Leer la reseña de ${name} en Google Play`,
      from: "Reseña de",
      readAll: "Leer todas las reseñas en Google Play",
      openQuote: "«",
      closeQuote: "»",
      quotes: {
        Yuri: "Una de las mejores apps que he encontrado para llevar la cuenta de lo que veo. Limpia y fácil de usar.",
        "teddy cruz":
          "Para alguien que devora películas y series, esta app es literalmente un regalo del cielo. Sobre todo el calendario y el selector de ánimo.",
        "James Key": "La mejor app de seguimiento de series y películas que hay para Android.",
        "Kiss Mia": "Muy fácil de usar y me ayuda a no perder la cuenta de los episodios que ya he visto. 10/10.",
        "Lance Reed": "La usé un par de semanas y después decidí comprar Premium. Vale mucho la pena.",
        "Kelleina Mighty": "Me costaba recordar en qué episodio iba en algunos animes y esto ayuda mucho.",
        "Diogenes Chong": "Genial para seguir tus series favoritas, con una interfaz fluida y elegante.",
        "Nampa Smith": "Es una gran app. Me gusta que me avise y me mantenga al día.",
        "Shari McNeil": "Bastante fácil de usar, y me gusta lo ordenada que es la interfaz.",
        bankai: "Gran app. Fácil de usar y súper eficiente.",
      },
    },
    imports: {
      heading: "Trae tu historial de otras apps.",
      intro:
        "Trae tu historial en unos minutos y deja que lo que ves en otras apps mantenga ShowSeek al día.",
      sources: {
        trakt: {
          title: "Traer datos de Trakt",
          body: "Conecta tu cuenta de Trakt y copia tu historial, tus valoraciones y tus listas. La sincronización va solo de Trakt a ShowSeek.",
          link: "Guía de Trakt",
        },
        imdb: {
          title: "Importar de IMDb",
          body: "¿Ya puntúas en IMDb? Trae tus valoraciones y tu lista de seguimiento, y continúa donde lo dejaste.",
          link: "Guía de IMDb",
        },
        simkl: {
          title: "Importar de Simkl",
          body: "¿Vienes de Simkl? Trae tu historial, tus valoraciones y tus pendientes, y sigue como si nada.",
          link: "Guía de Simkl",
        },
        showly: {
          title: "Importar de Showly",
          body: "Exporta una copia de seguridad de Showly y trae tus series, episodios vistos, películas, valoraciones y listas.",
          link: "Guía de Showly",
        },
        tvtime: {
          title: "Importar de TV Time",
          body: "¿Guardaste tus datos antes del cierre de TV Time? Usa tu solicitud oficial de datos o un archivo de TV Time Out, Liberator o Data Extractor.",
          link: "Guía para importar TV Time",
        },
        stremio: {
          title: "Conectar Stremio",
          body: "Lo que terminas en Stremio para ordenador o en su versión web se marca como visto en ShowSeek, también el anime.",
          link: "Guía de Stremio",
          note: "Requiere Stremio 5",
        },
      },
    },
    faq: {
      heading: "Preguntas frecuentes",
      items: [
        {
          q: "¿ShowSeek está disponible para iPhone?",
          a: "No. ShowSeek es una app para Android y se descarga desde Google Play.",
        },
        {
          q: "¿Cuál es la mejor alternativa a TV Time?",
          a: "Si guardaste una exportación de TV Time y usas Android, ShowSeek lee los cuatro tipos de archivo: la solicitud oficial de datos, TV Time Out, Liberator y Data Extractor. Si usas iPhone o lo que más echas de menos es la comunidad de TV Time, quizá te convenga otra app. Nuestra comparativa repasa nueve opciones.",
          link: { href: "/compare/tv-time-alternatives", label: "Comparar alternativas a TV Time" },
        },
        {
          q: "¿Puedo importar mi historial de TV Time, Trakt, IMDb, Simkl o Showly?",
          a: "Sí. ShowSeek importa archivos de TV Time, IMDb, Simkl y Showly, y copia tus datos de Trakt. La exportación de TV Time se lee directamente, sin pasar antes por Trakt.",
          link: { href: locale.guide, label: "Cómo importar TV Time" },
        },
        {
          q: "¿ShowSeek registra lo que veo en Stremio?",
          a: "Sí. Instala el complemento de ShowSeek en Stremio para ordenador o en web.stremio.com, y las películas y episodios que termines allí se marcarán como vistos en ShowSeek. Las apps de Stremio para móvil no son compatibles.",
          link: { href: guidePath("stremio-sync"), label: "Cómo conectar Stremio" },
        },
        {
          q: "¿Me avisa cuando salen episodios nuevos?",
          a: "Sí. Crea un recordatorio para una serie y ShowSeek te avisa el día de emisión o el día anterior.",
        },
        {
          q: "¿Puedo registrar lo que vuelvo a ver?",
          a: "Sí. Puedes registrar otro visionado de un episodio, o volver a ver una temporada o una serie entera y seguir tu avance desde el primer episodio. Los visionados repetidos que tengas en Trakt, TV Time o Simkl también se traen con tu historial.",
        },
        {
          q: "¿Puedo seguir anime con ShowSeek?",
          a: "Sí. Las series y películas de anime se registran como cualquier otro título, episodio a episodio. Si ves anime en Stremio, el complemento de ShowSeek también marca esos episodios.",
        },
      ],
    },
    download: {
      heading: "Empieza hoy tu biblioteca de series y películas.",
      body: "Gratis para Android. Trae tu historial de Trakt, IMDb, Simkl, Showly y TV Time.",
    },
    guide: {
      breadcrumb: "Ruta de navegación",
      home: "Inicio",
      updated: "Actualizado el",
      formatDate: (iso) => {
        const [y, m, d] = iso.split("-").map(Number);
        return `${d} de ${MONTHS[m - 1]} de ${y}`;
      },
      keepReading: "Sigue leyendo",
      read: "Leer la guía",
      logo: (brand) => `Logotipo de ${brand}`,
    },
    footer: {
      tagline: "La app para llevar el control de todas las series y películas que ves.",
      product: "Producto",
      guides: "Guías",
      guideLabels: {
        "tv-time-import": "Importar de TV Time",
        "trakt-sync": "Trakt",
        "imdb-import": "IMDb",
        "simkl-import": "Simkl",
        "showly-import": "Showly",
        "stremio-sync": "Stremio",
      },
      compare: "Alternativas a TV Time",
      watchOrders: "En qué orden ver",
      allWatchOrders: "Todos los órdenes",
      support: "Ayuda",
      emailSupport: "Escribir a soporte",
      playListing: "Ficha en Google Play",
      social: "Redes",
      onX: "ShowSeek en X",
      rights: "Todos los derechos reservados.",
      tmdb: "Carteles cedidos por TMDB. ShowSeek no cuenta con el respaldo ni la certificación de TMDB.",
      privacy: "Política de privacidad",
      terms: "Condiciones del servicio",
      contact: "Contacto",
    },
  },
  guide: {
    slug: "tv-time-import",
    brand: "tvtime",
    label: "Importar de TV Time",
    summary: "¿Cerró TV Time? Lleva tu exportación guardada a ShowSeek, sea cual sea la herramienta que usaste.",
    title: "Importar TV Time a ShowSeek: alternativa para Android",
    description:
      "TV Time cerró, pero tu exportación aún sirve. Importa tu historial desde la solicitud RGPD, TV Time Out, Liberator o Data Extractor a ShowSeek.",
    h1: "Importa tu historial de TV Time a ShowSeek.",
    intro:
      "TV Time cerró en julio de 2026. Si guardaste una exportación antes del cierre, tus años de episodios vistos no se han perdido. ShowSeek, una alternativa a TV Time para Android, lee directamente los archivos de las cuatro herramientas que se usaron para salvar los datos, sin crear antes una cuenta de Trakt.",
    updated: "2026-12-28",
    stepsHeading: "Cómo importar los datos de TV Time en 5 pasos",
    steps: [
      {
        title: "Pasa la exportación de TV Time a tu teléfono",
        body: "Busca los archivos ZIP, CSV o JSON que guardaste antes del cierre. Si están en Google Drive, Dropbox o en un correo, descárgalos primero al teléfono.",
      },
      {
        title: "Abre el importador de TV Time",
        body: `Inicia sesión en ShowSeek, ve a la pestaña **${ui.settings}**, entra en **${ui.integrations}** y toca **${ui.importFrom}**.`,
      },
      {
        title: "Elige tu archivo",
        body: `Toca **${ui.chooseFile}** y selecciona el ZIP, o los CSV y JSON que contiene. ShowSeek detecta qué herramienta creó el archivo.`,
      },
      {
        title: "Revisa el resumen y empieza",
        body: `ShowSeek muestra cuántas series, episodios, películas y elementos de listas ha encontrado. Si las cifras cuadran, toca **${ui.start}** y deja la app abierta hasta que termine.`,
      },
      {
        title: "Añade lo que no se haya encontrado",
        body: "El resumen final indica qué se importó, qué se omitió y qué títulos no se pudieron identificar. Búscalos y añádelos a mano.",
      },
    ],
    sections: [
      {
        id: "supported-exports",
        heading: "Qué exportaciones de TV Time puedes importar",
        body: (
          <>
            <p>
              ShowSeek admite cuatro formatos, y no todos guardan lo mismo. Si no sabes cuál tienes, elige el archivo:
              ShowSeek te dice qué formato es antes de importar nada.
            </p>
            <FormatList
              formats={[
                {
                  name: "Solicitud de datos RGPD (GDPR) de TV Time",
                  body: "El ZIP que TV Time te envió cuando pediste una copia de tus datos. Es el más completo: historial, series y películas pendientes, favoritos, listas, valoraciones de series y películas, y las veces que volviste a ver algo. Sus películas no llevan identificador, así que se buscan por título.",
                },
                {
                  name: "TV Time Out (de Refract)",
                  body: (
                    <>
                      Archivos CSV o JSON llamados <code>tvtime-series</code>, <code>tvtime-movies</code>, etc., casi
                      siempre con una fecha en el nombre, o el ZIP que los contiene. Incluye series, episodios, películas
                      y listas, pero no valoraciones.
                    </>
                  ),
                },
                {
                  name: "TV Time Liberator",
                  body: (
                    <>
                      El <code>tv-time-export.zip</code> de la extensión del navegador o la herramienta de línea de
                      comandos, o sus archivos <code>shows.json</code> y <code>movies.json</code>. Incluye series,
                      episodios, películas, favoritos y listas. De las valoraciones, solo se importan las de películas.
                    </>
                  ),
                },
                {
                  name: "TV Time Data Extractor",
                  body: (
                    <>
                      Un único archivo, <code>tv-time-export.csv</code>. <strong>Solo se importan las películas</strong>{" "}
                      vistas, con su fecha: las filas de episodios no indican a qué serie pertenecen. No trae
                      valoraciones ni listas.
                    </>
                  ),
                },
              ]}
            />
            <p>
              ¿Tienes más de una exportación? Impórtalas por separado, sin mezclar archivos de herramientas distintas. Lo que ya esté en tu biblioteca no se duplica.
            </p>
          </>
        ),
      },
      {
        id: "what-transfers",
        heading: "Qué se pasa de TV Time a ShowSeek",
        body: (
          <>
            <ul>
              <li>
                <strong>Historial.</strong> Los episodios y películas que marcaste como vistos, con su fecha. Con Data
                Extractor, solo las películas.
              </li>
              <li>
                <strong>Estado de cada serie.</strong> Las que estabas viendo, las pendientes y las que abandonaste, salvo
                con Data Extractor.
              </li>
              <li>
                <strong>Favoritos y listas.</strong> Las listas vienen en las exportaciones RGPD, TV Time Out y Liberator;
                los favoritos, en RGPD y Liberator.
              </li>
              <li>
                <strong>Valoraciones, según el formato.</strong> De series y películas con la exportación RGPD, y solo de
                películas con Liberator. TV Time Out y Data Extractor no las incluyen.
              </li>
              <li>
                <strong>Visionados repetidos.</strong> Si el archivo registra más de una vez un episodio o una película, como hace la exportación RGPD, esos visionados llegan como repeticiones, cada uno con su fecha. Si un episodio tiene un historial muy largo, se guardan los más recientes.
              </li>
            </ul>
            <p>Las valoraciones de episodios sueltos no se importan, sea cual sea el formato.</p>
            <p>
              ¿Ya usas ShowSeek? No se borra nada de lo que tienes, y tus películas y valoraciones se quedan como están. Si
              el archivo contiene más visionados de un episodio que ShowSeek, los que faltan se añaden y ese episodio toma
              las fechas del archivo.
            </p>
            <p>
              El archivo se lee en tu teléfono. A ShowSeek solo se envían tu historial, valoraciones, favoritos y listas,
              nunca tu acceso ni los datos de tu cuenta de TV Time.
            </p>
          </>
        ),
      },
      {
        id: "find-export",
        heading: "Dónde encontrar tu exportación tras el cierre de TV Time",
        body: (
          <>
            <p>TV Time ya no existe, así que necesitas el archivo que guardaste entonces. Busca en:</p>
            <ul>
              <li>Tu correo: la respuesta de TV Time a tu solicitud de datos, con un ZIP adjunto o un enlace de descarga.</li>
              <li>
                La carpeta Descargas del teléfono, Google Drive y otras nubes: archivos con <code>tvtime</code> o{" "}
                <code>tv-time-export</code> en el nombre.
              </li>
              <li>La carpeta Descargas del ordenador donde usaste Liberator o Data Extractor. Copia el archivo al teléfono.</li>
            </ul>
            <p>
              ¿Tu historial también está en otro servicio? Consulta nuestras guías en inglés para{" "}
              <SiteLink mark={false} to={guidePath("trakt-sync")}>Trakt</SiteLink>,{" "}
              <SiteLink mark={false} to={guidePath("imdb-import")}>IMDb</SiteLink>,{" "}
              <SiteLink mark={false} to={guidePath("simkl-import")}>Simkl</SiteLink> y{" "}
              <SiteLink mark={false} to={guidePath("showly-import")}>Showly</SiteLink>.
            </p>
          </>
        ),
      },
      {
        id: "errors",
        heading: "Errores al importar TV Time y cómo resolverlos",
        body: (
          <ul>
            <li>
              <strong>El archivo no se abre.</strong> Seguramente sigue en la nube. Descárgalo al teléfono y vuelve a
              elegirlo.
            </li>
            <li>
              <strong>Solo contiene datos de la cuenta.</strong> Algunas exportaciones vienen en varios archivos y has
              elegido el del perfil. Elige la exportación completa.
            </li>
            <li>
              <strong>Es la página de resumen de TV Time.</strong> TV Time Out incluye una página de resumen. Elige los CSV o
              JSON que están junto a ella.
            </li>
            <li>
              <strong>Los archivos son de herramientas distintas.</strong> Has seleccionado dos exportaciones a la vez.
              Importa cada una por separado.
            </li>
            <li>
              <strong>Faltan títulos.</strong> Si un título no se encuentra o tiene varias coincidencias posibles, se omite
              en lugar de adivinar. Aparecen al final para que los añadas tú.
            </li>
            <li>
              <strong>La importación se detuvo.</strong> Vuelve a iniciarla con el mismo archivo y continuará donde se quedó.
              Si solo falló una parte, <strong>{ui.retry}</strong> envía únicamente lo que falta.
            </li>
            <li>
              <strong>El archivo es demasiado grande.</strong> ShowSeek importa exportaciones de hasta 150 MB.
            </li>
          </ul>
        ),
      },
      {
        id: "why-showseek",
        heading: "Por qué ShowSeek es una buena alternativa a TV Time",
        body: (
          <>
            <p>
              ShowSeek cubre lo que más se echa de menos de TV Time: saber cuál es el <strong>próximo episodio</strong> de
              cada serie, también cuando la vuelves a ver, recibir <strong>avisos de estreno</strong> y tener <strong>listas</strong> con lo que ves, lo que
              tienes pendiente y lo que ya terminaste.
            </p>
            <p>
              Si usas Stremio en el ordenador, el{" "}
              <SiteLink to={guidePath("stremio-sync")}>complemento de ShowSeek para Stremio</SiteLink> marca como visto lo
              que terminas allí.
            </p>
            <p>
              ¿Aún lo estás pensando? Compara nueve apps en{" "}
              <SiteLink to="/compare/tv-time-alternatives">las mejores alternativas a TV Time</SiteLink>.
            </p>
          </>
        ),
      },
    ],
    faqs: [
      {
        q: "¿Hay una alternativa a TV Time que importe mi historial?",
        a: "Sí. ShowSeek importa en Android las exportaciones de TV Time: la solicitud de datos RGPD y los archivos de TV Time Out, TV Time Liberator y TV Time Data Extractor. De este último, solo las películas.",
      },
      {
        q: "¿Necesito Trakt para pasar de TV Time a ShowSeek?",
        a: "No. ShowSeek lee tu exportación de TV Time directamente, sin cargarla antes en Trakt, Simkl ni ningún otro servicio.",
      },
      {
        q: "¿La importación borra lo que ya tengo en ShowSeek?",
        a: "No. No se elimina nada, y tus películas y valoraciones se quedan como están. Si el archivo tiene más visionados de un episodio, se añaden y el episodio toma las fechas del archivo.",
      },
      {
        q: "¿Se importan las valoraciones y los visionados repetidos?",
        a: "Depende del formato. La exportación RGPD trae valoraciones de series y películas; Liberator, solo de películas; TV Time Out y Data Extractor, ninguna. Las de episodios no se importan. Los visionados repetidos se importan si el archivo los registra, como la exportación RGPD.",
      },
      {
        q: "¿Cuánto tarda la importación?",
        a: "Una biblioteca grande puede tardar unos minutos. Deja ShowSeek abierto mientras tanto. Si se interrumpe, vuelve a iniciarla con el mismo archivo y continuará donde se quedó.",
      },
    ],
    related: ["simkl-import", "trakt-sync"],
  },
};

export default es;
