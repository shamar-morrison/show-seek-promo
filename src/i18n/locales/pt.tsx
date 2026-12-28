import badge from "../../assets/badges/google-play-pt.webp";
import { SiteLink } from "../../components/SiteLink";
import { guidePath } from "../../guides/types";
import { FormatList } from "../FormatList";
import { localeByCode } from "../locales";
import type { LocalePack } from "../types";

const locale = localeByCode("pt");

/** Button names as the app shows them (show-seek: src/i18n/locales/pt-BR.json). Change them here when the app does. */
const ui = {
  settings: "Ajustes",
  integrations: "Integrações",
  importFrom: "Importar do TV Time",
  chooseFile: "Escolher arquivo",
  start: "Iniciar importação",
  retry: "Tentar novamente os itens com falha",
};

const MONTHS = "janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro".split(" ");

const pt: LocalePack = {
  locale,
  home: {
    title: "ShowSeek: app para acompanhar séries e filmes",
    description:
      "Acompanhe suas séries e filmes: episódios assistidos, listas do que assistir, notas e lembretes de lançamento. App para Android.",
    appDescription: "Acompanhe séries e filmes: episódios assistidos, listas do que assistir, notas e lembretes de lançamento.",
    updated: "2026-12-28",
  },
  messages: {
    nav: {
      label: "Principal",
      logo: "Página inicial do ShowSeek",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu",
      items: [
        { label: "Recursos", href: "/pt#features" },
        { label: "Avaliações", href: "/pt#reviews" },
        { label: "Importar do TV Time", href: locale.guide },
        { label: "Dúvidas", href: "/pt#faq" },
      ],
      download: { label: "Baixar", href: "/pt#download" },
    },
    language: { label: "Idioma", onlyEnglish: "Esta página só está disponível em inglês." },
    inEnglish: "em inglês",
    store: { badge: { src: badge, width: 646, height: 192 }, googlePlay: "Disponível no Google Play" },
    hero: {
      eyebrow: "Controle de séries e filmes",
      heading: "Todas as suas séries e filmes em um só lugar.",
      body: "Marque os episódios assistidos, monte listas do que assistir, dê notas e receba lembretes de lançamento, não importa onde você assista.",
      homeAlt: "Tela inicial do ShowSeek com filmes em alta e próximos lançamentos",
      detailAlt: "Página de um título no ShowSeek com os botões para ver o trailer e marcar como assistido",
    },
    features: {
      heading: "Tudo o que você assiste, organizado.",
      intro: "Uma só biblioteca para as séries que você acompanha e os filmes que quer ver.",
      tabs: "Recursos do ShowSeek",
      items: {
        progress: {
          title: "Progresso das séries",
          body: "Veja qual é o próximo episódio e quanto falta em cada série, inclusive quando você reassiste.",
          alt: "Tela de progresso com várias séries, o próximo episódio e uma barra de andamento",
        },
        lists: {
          title: "Listas",
          body: "Pendentes, Assistindo, Já vistos e Favoritos, além das listas que você criar.",
          alt: "Tela de listas com títulos pendentes, em andamento e já vistos",
        },
        shuffle: {
          title: "Sorteio",
          body: "Não consegue decidir? Sorteie um título de qualquer lista e deixe o ShowSeek escolher o de hoje.",
          alt: "Sorteio na lista de pendentes, parando em Mystic River",
        },
        mood: {
          title: "Pelo seu humor",
          body: "Aconchegante, de explodir a cabeça ou assustador. Encontre algo que combine com a sua noite.",
          alt: "Seletor de humor com opções como aconchegante, intrigante, adrenalina e emocionante",
        },
        reminders: {
          title: "Lembretes",
          body: "Receba uma notificação no dia da exibição ou na véspera de cada episódio novo.",
          alt: "Janela para criar um lembrete de cada episódio no dia da exibição",
        },
        share: {
          title: "Cards para compartilhar",
          body: "Transforme qualquer título em um card para os seus stories: vertical, quadrado ou horizontal.",
          alt: "Editor de cards de Avengers: Endgame com opções de nota, formato e estilo",
        },
      },
    },
    reviews: {
      heading: "Quem assiste muito, adora.",
      intro: "O que os usuários do ShowSeek dizem no Google Play. Avaliações traduzidas do inglês.",
      rated: (n) => `${n} de 5 estrelas`,
      read: (name) => `Ler a avaliação de ${name} no Google Play`,
      from: "Avaliação no",
      readAll: "Ler todas as avaliações no Google Play",
      openQuote: "“",
      closeQuote: "”",
      quotes: {
        Yuri: "Um dos melhores apps que já encontrei para acompanhar o que assisto. Limpo e fácil de usar.",
        "teddy cruz":
          "Para quem é viciado em filmes e séries, este app é literalmente uma bênção. Principalmente o calendário e o seletor de humor.",
        "James Key": "O melhor app para acompanhar séries e filmes que existe para Android.",
        "Kiss Mia": "Muito fácil de usar e me ajuda a não me perder nos episódios que já assisti. 10/10.",
        "Lance Reed": "Usei por umas duas semanas e depois decidi comprar o Premium. Vale muito a pena.",
        "Kelleina Mighty": "Eu sofria para lembrar em qual episódio estava em alguns animes, e isso ajuda muito.",
        "Diogenes Chong": "Ótimo para acompanhar suas séries favoritas, com uma interface fluida e elegante.",
        "Nampa Smith": "É um ótimo app. Gosto de como ele me lembra e me mantém atualizado.",
        "Shari McNeil": "Bem fácil de navegar, e gosto de como a interface é organizada.",
        bankai: "Ótimo app. Fácil de usar e supereficiente.",
      },
    },
    imports: {
      heading: "Traga seu histórico de outros apps.",
      intro:
        "Traga seu histórico em minutos e deixe que o que você assiste em outros apps mantenha o ShowSeek em dia.",
      sources: {
        trakt: {
          title: "Trazer dados do Trakt",
          body: "Conecte sua conta do Trakt e copie seu histórico, suas notas e suas listas. A sincronização vai só do Trakt para o ShowSeek.",
          link: "Guia do Trakt",
        },
        imdb: {
          title: "Importar do IMDb",
          body: "Já dá notas no IMDb? Traga suas notas e sua lista de interesses e continue de onde parou.",
          link: "Guia do IMDb",
        },
        simkl: {
          title: "Importar do Simkl",
          body: "Está saindo do Simkl? Traga seu histórico, suas notas e sua lista do que assistir.",
          link: "Guia do Simkl",
        },
        showly: {
          title: "Importar do Showly",
          body: "Exporte um backup do Showly e traga suas séries, episódios assistidos, filmes, notas e listas.",
          link: "Guia do Showly",
        },
        tvtime: {
          title: "Importar do TV Time",
          body: "Salvou seus dados antes de o TV Time encerrar? Use sua solicitação oficial de dados ou um arquivo do TV Time Out, Liberator ou Data Extractor.",
          link: "Guia para importar do TV Time",
        },
        stremio: {
          title: "Conectar o Stremio",
          body: "O que você termina no Stremio para computador ou na versão web é marcado como assistido no ShowSeek, inclusive animes.",
          link: "Guia do Stremio",
          note: "Requer o Stremio 5",
        },
      },
    },
    faq: {
      heading: "Perguntas frequentes",
      items: [
        {
          q: "O ShowSeek está disponível para iPhone?",
          a: "Não. O ShowSeek é um app para Android, disponível no Google Play.",
        },
        {
          q: "Qual é a melhor alternativa ao TV Time?",
          a: "Se você salvou uma exportação do TV Time e usa Android, o ShowSeek lê os quatro tipos de arquivo: a solicitação oficial de dados, TV Time Out, Liberator e Data Extractor. Se você usa iPhone, ou sente falta mesmo é da comunidade do TV Time, talvez outro app combine mais com você. Nosso comparativo reúne nove opções.",
          link: { href: "/compare/tv-time-alternatives", label: "Comparar alternativas ao TV Time" },
        },
        {
          q: "Posso importar meu histórico do TV Time, Trakt, IMDb, Simkl ou Showly?",
          a: "Sim. O ShowSeek importa arquivos do TV Time, IMDb, Simkl e Showly e copia seus dados do Trakt. A exportação do TV Time é lida diretamente, sem passar antes pelo Trakt.",
          link: { href: locale.guide, label: "Como importar do TV Time" },
        },
        {
          q: "O ShowSeek registra o que eu assisto no Stremio?",
          a: "Sim. Instale o complemento do ShowSeek no Stremio para computador ou em web.stremio.com, e os filmes e episódios que você terminar lá serão marcados como assistidos no ShowSeek. Os apps do Stremio para celular não são compatíveis.",
          link: { href: guidePath("stremio-sync"), label: "Como conectar o Stremio" },
        },
        {
          q: "Ele avisa quando saem episódios novos?",
          a: "Sim. Crie um lembrete para uma série e o ShowSeek avisa no dia da exibição ou na véspera.",
        },
        {
          q: "Posso registrar o que reassisto?",
          a: "Sim. Você pode registrar outra vez um episódio, ou reassistir a uma temporada ou série inteira e acompanhar o progresso desde o primeiro episódio. O que você já reassistiu e está no Trakt, TV Time ou Simkl também vem com o seu histórico.",
        },
        {
          q: "Dá para acompanhar animes no ShowSeek?",
          a: "Sim. Séries e filmes de anime são registrados como qualquer outro título, episódio por episódio. Se você assiste a animes no Stremio, o complemento do ShowSeek também marca esses episódios.",
        },
      ],
    },
    download: {
      heading: "Comece hoje a sua biblioteca de séries e filmes.",
      body: "Grátis para Android. Traga seu histórico do Trakt, IMDb, Simkl, Showly e TV Time.",
    },
    guide: {
      breadcrumb: "Trilha de navegação",
      home: "Início",
      updated: "Atualizado em",
      formatDate: (iso) => {
        const [y, m, d] = iso.split("-").map(Number);
        return `${d} de ${MONTHS[m - 1]} de ${y}`;
      },
      keepReading: "Continue lendo",
      read: "Ler o guia",
      logo: (brand) => `Logo do ${brand}`,
    },
    footer: {
      tagline: "O app para acompanhar todas as séries e filmes que você assiste.",
      product: "Produto",
      guides: "Guias",
      guideLabels: {
        "tv-time-import": "Importar do TV Time",
        "trakt-sync": "Trakt",
        "imdb-import": "IMDb",
        "simkl-import": "Simkl",
        "showly-import": "Showly",
        "stremio-sync": "Stremio",
      },
      compare: "Alternativas ao TV Time",
      watchOrders: "Em que ordem assistir",
      allWatchOrders: "Todas as ordens",
      support: "Suporte",
      emailSupport: "Falar com o suporte",
      playListing: "Página no Google Play",
      social: "Redes sociais",
      onX: "ShowSeek no X",
      rights: "Todos os direitos reservados.",
      tmdb: "Pôsteres fornecidos pelo TMDB. O ShowSeek não é endossado nem certificado pelo TMDB.",
      privacy: "Política de Privacidade",
      terms: "Termos de Serviço",
      contact: "Contato",
    },
  },
  guide: {
    slug: "tv-time-import",
    brand: "tvtime",
    label: "Importar do TV Time",
    summary: "O TV Time acabou? Leve sua exportação salva para o ShowSeek, seja qual for a ferramenta que você usou.",
    title: "Importar do TV Time: alternativa ao TV Time para Android",
    description:
      "O TV Time encerrou, mas sua exportação ainda serve. Importe seu histórico da solicitação GDPR, TV Time Out, Liberator ou Data Extractor no ShowSeek.",
    h1: "Importe seu histórico do TV Time para o ShowSeek.",
    intro:
      "O TV Time encerrou em julho de 2026. Se você salvou uma exportação antes disso, seus anos de episódios assistidos não se perderam. O ShowSeek, uma alternativa ao TV Time para Android, lê diretamente os arquivos das quatro ferramentas usadas para salvar os dados, sem precisar criar uma conta no Trakt.",
    updated: "2026-12-28",
    stepsHeading: "Como importar os dados do TV Time em 5 passos",
    steps: [
      {
        title: "Passe a exportação do TV Time para o celular",
        body: "Encontre os arquivos ZIP, CSV ou JSON que você salvou antes do encerramento. Se estiverem no Google Drive, no Dropbox ou em um e-mail, baixe-os primeiro no celular.",
      },
      {
        title: "Abra o importador do TV Time",
        body: `Entre na sua conta do ShowSeek, vá até a aba **${ui.settings}**, abra **${ui.integrations}** e toque em **${ui.importFrom}**.`,
      },
      {
        title: "Escolha o arquivo",
        body: `Toque em **${ui.chooseFile}** e selecione o ZIP ou os arquivos CSV e JSON que estão nele. O ShowSeek identifica qual ferramenta gerou o arquivo.`,
      },
      {
        title: "Confira o resumo e comece",
        body: `O ShowSeek mostra quantas séries, episódios, filmes e itens de listas encontrou. Se os números fizerem sentido, toque em **${ui.start}** e deixe o app aberto até terminar.`,
      },
      {
        title: "Adicione o que não foi encontrado",
        body: "O resumo final lista o que foi importado, o que foi ignorado e os títulos que não puderam ser identificados. Busque por eles e adicione manualmente.",
      },
    ],
    sections: [
      {
        id: "supported-exports",
        heading: "Quais exportações do TV Time podem ser importadas",
        body: (
          <>
            <p>
              O ShowSeek aceita quatro formatos, e nem todos guardam as mesmas coisas. Se você não sabe qual tem, escolha o
              arquivo: o ShowSeek mostra o formato detectado antes de importar qualquer coisa.
            </p>
            <FormatList
              formats={[
                {
                  name: "Solicitação de dados GDPR do TV Time",
                  body: "O ZIP que o TV Time enviou quando você pediu uma cópia dos seus dados. É o mais completo: histórico, séries e filmes pendentes, favoritos, listas, notas de séries e filmes e o que você reassistiu. Os filmes não têm identificador, então são procurados pelo título.",
                },
                {
                  name: "TV Time Out (da Refract)",
                  body: (
                    <>
                      Arquivos CSV ou JSON chamados <code>tvtime-series</code>, <code>tvtime-movies</code> etc., quase sempre
                      com uma data no nome, ou o ZIP que os contém. Traz séries, episódios, filmes e listas, mas não traz
                      notas.
                    </>
                  ),
                },
                {
                  name: "TV Time Liberator",
                  body: (
                    <>
                      O <code>tv-time-export.zip</code> da extensão do navegador ou da ferramenta de linha de comando, ou os
                      arquivos <code>shows.json</code> e <code>movies.json</code> dele. Traz séries, episódios, filmes,
                      favoritos e listas. Das notas, só as de filmes são importadas.
                    </>
                  ),
                },
                {
                  name: "TV Time Data Extractor",
                  body: (
                    <>
                      Um único arquivo, <code>tv-time-export.csv</code>. <strong>Só os filmes assistidos são importados</strong>,
                      com a data: as linhas de episódios não dizem a qual série pertencem. Não traz notas nem listas.
                    </>
                  ),
                },
              ]}
            />
            <p>
              Tem mais de uma exportação? Importe uma de cada vez, sem misturar arquivos de ferramentas diferentes. O que já está na sua biblioteca não é duplicado.
            </p>
          </>
        ),
      },
      {
        id: "what-transfers",
        heading: "O que passa do TV Time para o ShowSeek",
        body: (
          <>
            <ul>
              <li>
                <strong>Histórico.</strong> Os episódios e filmes que você marcou como assistidos, com a data. No Data
                Extractor, só os filmes.
              </li>
              <li>
                <strong>Situação de cada série.</strong> As que você estava assistindo, as pendentes e as abandonadas, exceto
                no Data Extractor.
              </li>
              <li>
                <strong>Favoritos e listas.</strong> As listas vêm nas exportações GDPR, TV Time Out e Liberator; os favoritos,
                na GDPR e no Liberator.
              </li>
              <li>
                <strong>Notas, dependendo do formato.</strong> De séries e filmes na exportação GDPR, e só de filmes no
                Liberator. TV Time Out e Data Extractor não trazem notas.
              </li>
              <li>
                <strong>O que você reassistiu.</strong> Se o arquivo registra um episódio ou filme mais de uma vez, como na exportação GDPR, essas repetições também são importadas, cada uma com sua data. Quando um episódio tem um histórico muito longo, ficam as mais recentes.
              </li>
            </ul>
            <p>As notas de episódios avulsos não são importadas em nenhum formato.</p>
            <p>
              Já usa o ShowSeek? Nada do que você tem é apagado, e seus filmes e notas ficam como estão. Se o arquivo tiver
              mais registros de um episódio do que o ShowSeek, os que faltam são adicionados e esse episódio passa a usar as
              datas do arquivo.
            </p>
            <p>
              O arquivo é lido no seu celular. Só seu histórico, notas, favoritos e listas são enviados ao ShowSeek, nunca o
              login ou os dados da sua conta do TV Time.
            </p>
          </>
        ),
      },
      {
        id: "find-export",
        heading: "Onde encontrar sua exportação depois do fim do TV Time",
        body: (
          <>
            <p>O TV Time não existe mais, então você precisa do arquivo que salvou na época. Procure:</p>
            <ul>
              <li>No seu e-mail: a resposta do TV Time ao pedido de dados, com um ZIP anexado ou um link para baixar.</li>
              <li>
                Na pasta Downloads do celular, no Google Drive e em outras nuvens: arquivos com <code>tvtime</code> ou{" "}
                <code>tv-time-export</code> no nome.
              </li>
              <li>Na pasta Downloads do computador em que você usou o Liberator ou o Data Extractor. Copie o arquivo para o celular.</li>
            </ul>
            <p>
              Seu histórico também está em outro serviço? Veja nossos guias em inglês para{" "}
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
        heading: "Erros ao importar do TV Time e como resolver",
        body: (
          <ul>
            <li>
              <strong>O arquivo não abre.</strong> Provavelmente ele ainda está na nuvem. Baixe no celular e escolha de novo.
            </li>
            <li>
              <strong>Contém só os dados da conta.</strong> Algumas exportações vêm em vários arquivos, e você escolheu o do
              perfil. Escolha a exportação completa.
            </li>
            <li>
              <strong>É a página de resumo do TV Time.</strong> O TV Time Out inclui uma página de resumo. Escolha os arquivos
              CSV ou JSON que estão junto dela.
            </li>
            <li>
              <strong>Os arquivos são de ferramentas diferentes.</strong> Você selecionou duas exportações ao mesmo tempo.
              Importe cada uma separadamente.
            </li>
            <li>
              <strong>Faltam títulos.</strong> Quando um título não é encontrado ou tem mais de uma correspondência possível,
              ele é ignorado em vez de adivinhado. Eles aparecem no final para você adicionar.
            </li>
            <li>
              <strong>A importação parou no meio.</strong> Inicie de novo com o mesmo arquivo e ela continua de onde parou. Se
              só uma parte falhou, <strong>{ui.retry}</strong> envia apenas o que falta.
            </li>
            <li>
              <strong>O arquivo é grande demais.</strong> O ShowSeek importa exportações de até 150 MB.
            </li>
          </ul>
        ),
      },
      {
        id: "why-showseek",
        heading: "Por que o ShowSeek é uma boa alternativa ao TV Time",
        body: (
          <>
            <p>
              O ShowSeek cobre o que mais faz falta no TV Time: saber qual é o <strong>próximo episódio</strong> de cada
              série, inclusive quando você reassiste, receber <strong>lembretes de lançamento</strong> e ter <strong>listas</strong> com o que você está
              assistindo, o que quer ver e o que já terminou.
            </p>
            <p>
              Se você usa o Stremio no computador, o{" "}
              <SiteLink to={guidePath("stremio-sync")}>complemento do ShowSeek para Stremio</SiteLink> marca como assistido o
              que você termina por lá.
            </p>
            <p>
              Ainda em dúvida? Compare nove apps nas{" "}
              <SiteLink to="/compare/tv-time-alternatives">melhores alternativas ao TV Time</SiteLink>.
            </p>
          </>
        ),
      },
    ],
    faqs: [
      {
        q: "Existe uma alternativa ao TV Time que importe meu histórico?",
        a: "Sim. O ShowSeek importa no Android as exportações do TV Time: a solicitação de dados GDPR e os arquivos do TV Time Out, TV Time Liberator e TV Time Data Extractor. Deste último, só os filmes.",
      },
      {
        q: "Preciso do Trakt para passar do TV Time para o ShowSeek?",
        a: "Não. O ShowSeek lê sua exportação do TV Time diretamente, sem carregá-la antes no Trakt, no Simkl ou em outro serviço.",
      },
      {
        q: "A importação apaga o que já tenho no ShowSeek?",
        a: "Não. Nada é removido, e seus filmes e notas ficam como estão. Se o arquivo tiver mais registros de um episódio, eles são adicionados e o episódio passa a usar as datas do arquivo.",
      },
      {
        q: "As notas e os episódios reassistidos são importados?",
        a: "Depende do formato. A exportação GDPR traz notas de séries e filmes; o Liberator, só de filmes; TV Time Out e Data Extractor, nenhuma. Notas de episódios não são importadas. O que você reassistiu é importado quando o arquivo registra, como na exportação GDPR.",
      },
      {
        q: "Quanto tempo leva a importação?",
        a: "Uma biblioteca grande pode levar alguns minutos. Deixe o ShowSeek aberto enquanto isso. Se for interrompida, inicie de novo com o mesmo arquivo e ela continua de onde parou.",
      },
    ],
    related: ["simkl-import", "trakt-sync"],
  },
};

export default pt;
