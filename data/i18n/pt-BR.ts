import type { LocaleDictionary } from "@/data/i18n/types"
import { buildRecommendations, type RecommendationTranslationsById } from "@/data/recommendations"
import { sudokuPtBR } from "@/data/sudoku/pt-BR"
import { merge4096PtBR } from "@/data/merge-4096/pt-BR"

const recommendationTranslations: RecommendationTranslationsById = {
  "valeriia-kruchinina": {
    context: "9 de julho de 2024, Valeriia gerenciou Cleisson diretamente",
    quote: [
      "Fui product manager em um projeto no qual o Cleisson atuou como desenvolvedor front-end, ou eu diria até full-stack.",
      "Fiquei impressionada com a rapidez e eficiência com que ele trabalhava. Ele também estava profundamente envolvido no projeto e propôs soluções que melhoraram significativamente a experiência do usuário. Foi um prazer trabalhar com um profissional tão incrível quanto ele!"
    ]
  },
  "cristian-karsten": {
    context: "17 de julho de 2023, Cristian gerenciou Cleisson diretamente",
    quote: [
      "Fui líder do Cleisson durante um período de em torno de nove meses no setor de pesquisa e desenvolvimento e, de maneira geral, foi um privilégio conhecer e trabalhar com ele. Abraçou desde o início o desafio de desenvolver do zero uma aplicação mobile first, o qual executou com perícia e qualidade muito superior à de outros profissionais que já conheci. Em geral, é um dos desenvolvedores com maior potencial futuro com quem já trabalhei."
    ]
  },
  "gabriel-lobo": {
    context:
      "20 de abril de 2023, Gabriel era sênior ao Cleisson, mas não o gerenciava diretamente",
    quote: [
      "É com satisfação que expresso minha admiração pela competência e comprometimento do Cleisson. Ele demonstra interesse e entusiasmo constantes em compreender os desafios que lhe são apresentados, sendo extremamente proativo e curioso na busca por conhecimento.",
      "Reforço minha recomendação ao Cleisson como um profissional excepcional! Ele se dedica intensamente a cada atividade, sempre buscando entregar resultados de alta qualidade."
    ]
  },
  "andrezza-de-melo-troian": {
    context: "14 de julho de 2023, Andrezza trabalhou com Cleisson no mesmo time",
    quote: [
      "Recomendo o Cleisson como um talentoso desenvolvedor com quem tive o prazer de trabalhar. Atuando na gestão da equipe, pude testemunhar sua habilidade técnica impressionante e compromisso com a excelência. Cleisson foi fundamental para o sucesso dos projetos, contribuindo com sua expertise e colaboração."
    ]
  },
  "matheus-goulart": {
    context: "14 de julho de 2023, Matheus trabalhou com Cleisson no mesmo time",
    quote: [
      "É com grande satisfação que recomendo Cleisson como desenvolvedor React Native. Tive o prazer de trabalhar ao lado dele em vários projetos e sua expertise nessa área é impressionante. Cleisson possui um profundo conhecimento técnico, habilidades sólidas em desenvolvimento e um olhar meticuloso para os detalhes. Sua capacidade de criar aplicações de alta qualidade usando o React Native é notável. Além disso, Cleisson é um membro de equipe extremamente colaborativo, sempre disposto a compartilhar conhecimentos e ajudar os colegas. Recomendo Cleisson sem dúvidas como um desenvolvedor React Native altamente competente."
    ]
  },
  "vinicius-dos-santos-bueno": {
    context: "14 de julho de 2023, Vinicius trabalhou com Cleisson no mesmo time",
    quote: [
      "Trabalhei junto com Cleisson no mesmo programa de estágio e no mesmo setor. Ele sempre se destacou como exemplo de dedicação, responsabilidade e qualidade no desenvolvimento. Foi um prazer trabalhar com Cleisson e eu o recomendo 100%. Sua ética de trabalho, habilidades e colaboração o tornam um profissional de destaque."
    ]
  },
  "luisa-foppa": {
    context: "14 de julho de 2023, Luísa trabalhou com Cleisson no mesmo time",
    quote: [
      "Cleisson é um desenvolvedor excelente e tinha um relacionamento muito bom com todos da equipe em que trabalhei. A comunicação dele é excepcional, e sua organização e dedicação para realizar os projetos são admiráveis. Considerando as qualidades citadas, ele tem muito potencial para ingressar e trazer sucesso para qualquer equipe e projeto."
    ]
  }
}

export const ptBRDictionary: LocaleDictionary = {
  site: {
    shortTitle: "Engenheiro de Software Líder",
    headline:
      "Engenheiro de Software Líder | Sistemas Distribuídos, Engenharia de Plataforma e IA | Python, AWS, Kubernetes e TypeScript"
  },
  ui: {
    nav: {
      home: "Início",
      games: "Jogos",
      experience: "Experiência",
      projects: "Projetos",
      contributions: "Contribuições",
      blog: "Blog",
      resume: "Currículo"
    },
    cta: {
      contact: "Contato",
      emailMe: "Enviar e-mail",
      viewExperience: "Ver experiência",
      linkedin: "Ver LinkedIn",
      downloadResume: "Baixar currículo em PDF"
    },
    sections: {
      about: "Sobre",
      focusAreas: "Áreas de foco",
      experience: "Experiência",
      projects: "Projetos",
      blog: "Blog"
    },
    labels: {
      locale: "Idioma",
      light: "Claro",
      dark: "Escuro",
      readMore: "Ler mais",
      published: "Publicado",
      updated: "Atualizado",
      period: "Período",
      role: "Função",
      status: "Status",
      stack: "Stack",
      topics: "Tópicos",
      highlights: "Destaques",
      experienceTimelineAria: "Linha do tempo de experiência",
      mainNavigationAria: "Navegação principal",
      skipToContent: "Pular para o conteúdo",
      backToProjects: "Voltar para projetos",
      backToBlog: "Voltar para o blog",
      backToGames: "Voltar para os jogos",
      notFoundTitle: "Página não encontrada",
      notFoundDescription: "A página solicitada não existe para este idioma.",
      goHome: "Ir para o início",
      opensInNewTab: "abre em uma nova aba"
    }
  },
  content: {
    about: [
      "Engenheiro de Software Líder especializado em sistemas backend, arquiteturas distribuídas, infraestrutura em nuvem e confiabilidade de plataforma.",
      "Atuo no design e na operação de software em produção usando Python, TypeScript, AWS, Kubernetes, OpenTelemetry e arquiteturas cloud-native orientadas a eventos.",
      "Minha experiência inclui liderança técnica e entrega em uma plataforma de mais de 45 microsserviços no AWS EKS, criação de serviços core do zero, iniciativas de observabilidade e resiliência em toda a frota e entrega de produtos com IA em startups e ambientes remotos internacionais.",
      "Sou apaixonado por design de sistemas, performance e padrões sustentáveis de engenharia. Fora do trabalho, desenvolvo ferramentas open-source em Rust e TypeScript e contribuo com projetos de código aberto."
    ],
    focusAreas: [
      "Backend e Sistemas Distribuídos",
      "Infraestrutura em Nuvem",
      "Engenharia de Plataforma",
      "Observabilidade e Confiabilidade",
      "Design de Sistemas",
      "AWS",
      "Kubernetes",
      "Python",
      "TypeScript",
      "Produtos com IA"
    ],
    experienceTimeline: [
      {
        company: "Productera LLC",
        employment: "Tempo integral",
        location: "Estados Unidos - Remoto",
        roles: [
          {
            title: "Engenheiro de Software Líder - Projeto Encore",
            period: "jun. 2026 - atual",
            bullets: [
              "Lidero a arquitetura técnica, o design de serviços e a entrega em produção de uma plataforma com mais de 45 microsserviços no AWS EKS, revisando mais de 1.100 pull requests de colegas em 2026 e coordenando releases multi-serviço.",
              "Escrevi padrões centrais do Microservices Engineering Handbook e da documentação no Backstage/TechDocs, formalizando fronteiras de domínio, outboxes transacionais de eventos e isolamento independente entre workers e APIs.",
              "Liderei iniciativas de observabilidade e resiliência em Kubernetes em toda a frota: correlação de logs e traces com OpenTelemetry, regras RED em Prometheus e Grafana, métricas CloudWatch via YACE (ALB, NLB, RDS Proxy), PodDisruptionBudgets, TopologySpreadConstraints, hooks preStop de encerramento gracioso e EKS NetworkPolicies.",
              "Padronizei higiene de I/O de saída, AWS SDK e timeouts de PostgreSQL/RDS Proxy em toda a frota e implementei um verificador AST customizado no CI compartilhado para barrar regressões automaticamente.",
              "Reduzi a latência de cold start de contêineres Python em ~3x em 13 workloads (startup mediano de API de 4,37s para 1,59s) por meio da adoção de uv na frota e pré-compilação de bytecode no build Docker.",
              "Projetei e construí do zero capacidades duráveis de plataforma, incluindo um serviço de entrega de e-mail com transactional outbox, um registro de contratos em Git e control plane de entrega de arquivos SFTP/S3, um gateway SSE apoiado por MemoryDB e um assistente MCP de diagnóstico para Kubernetes (kagent, AWS Bedrock, EKS Pod Identity)."
            ]
          },
          {
            title: "Engenheiro de Software Sênior - Projeto Encore",
            period: "jul. 2024 - jun. 2026",
            bullets: [
              "Liderei a migração de um monólito Django para microsserviços Python no AWS EKS, definindo fronteiras de serviços, planos de rollout e ownership operacional.",
              "Projetei e construí mais de 10 serviços em produção e ferramentas internas do zero, incluindo busca e indexação full-text de transcrições com OpenSearch, entrega de eventos em tempo real via WebSockets (Quart e Redis Streams), control plane de ciclo de vida de segredos (PostgreSQL e AWS Secrets Manager) e pipelines de distribuição de conteúdo de alto volume.",
              "Arquitetei pipelines orientados a eventos com AWS SQS, SNS, EventBridge, workers escalados com KEDA, RDS Proxy e Redis/MemoryDB para processamento distribuído e cache.",
              "Migrei a infraestrutura de Terraform e Helm para AWS CDK (TypeScript) e construí pipelines de CI/CD com GitHub Actions, Octopus Deploy, manifests Kubernetes e SonarQube Quality Gates.",
              "Construí pipelines de IA e processamento de mídia em produção — processamento de áudio, transcrição (Deepgram, AssemblyAI), tradução, sumarização de tópicos, destaques e chat sobre documentos — integrando Anthropic (via AWS Bedrock), OpenAI e Perplexity com budgets de tokens por prompt e monitoramento de custos.",
              "Contribuí no gateway GraphQL (Graphene), fluxos de SAML SSO e expiração de sessão por inatividade, aplicações web em React/TypeScript e documentação pública de integração (Docusaurus)."
            ]
          },
          {
            title: "Desenvolvedor de Software - Projeto ThirdEdition",
            period: "mai. 2024 - jul. 2024 (2 meses)",
            bullets: [
              "Esse projeto me proporcionou experiência valiosa em tomada de decisões tecnológicas, planejamento completo de infraestrutura e desenvolvimento front-end.",
              "Planejei e estruturei a infraestrutura do sistema com serviços da AWS.",
              "Utilizei Terraform para gerenciar e controlar a evolução da infraestrutura na AWS.",
              "Desenvolvi toda a estrutura de front-end e conduzi as decisões tecnológicas.",
              "Também contribuí para o desenvolvimento backend."
            ]
          }
        ]
      },
      {
        company: "MeMima.com.br",
        employment: "Tempo integral",
        location: "Brasil - Remoto",
        roles: [
          {
            title: "Desenvolvedor de Software",
            period: "jul. 2023 - fev. 2025 (1 ano e 8 meses)",
            bullets: [
              "A experiência em startup em estágio inicial me ensinou a lançar um produto e impulsionar sua adoção.",
              "Alcancei mais de 2.000 usuários ativos em poucos meses.",
              "Introduzi recursos inovadores para sustentar a evolução contínua do produto.",
              "Liderei o planejamento estratégico e a ideação colaborativa de projetos.",
              "Integrei gateways de pagamento e funcionalidades de chat.",
              "Melhorei o fluxo do usuário e as recomendações com bancos de dados em grafo.",
              "Entreguei uma infraestrutura em nuvem robusta e escalável na AWS.",
              "Utilizei serviços de IA da AWS em fluxos de processamento de fotos, incluindo verificação de idade e reconhecimento facial."
            ]
          }
        ]
      },
      {
        company: "Avanti E-commerce & Digital Marketing",
        employment: "Tempo integral",
        location: "Florianópolis, Santa Catarina, Brasil",
        roles: [
          {
            title: "Desenvolvedor de Software (Remoto)",
            period: "fev. 2024 - mai. 2024 (3 meses)",
            bullets: [
              "Planejei e desenvolvi um aplicativo mobile de e-commerce com React Native e Expo."
            ]
          },
          {
            title: "Desenvolvedor de Software (Remoto)",
            period: "jan. 2023 - jul. 2023 (6 meses)",
            bullets: [
              "Desenvolvi e publiquei aplicativos mobile para grandes marcas.",
              "Desenvolvi e mantive software para mais de 150 usuários, incluindo apps da GOL, Kopenhagen e Intelbras na App Store e na Play Store.",
              "Criei e mantive APIs com Django e Django REST Framework usando PostgreSQL e Heroku.",
              "Integrei Firebase Analytics, VTEX Orders, WordPress e RD Station.",
              "Criei um sistema de notificações com AWS SNS e SES, Celery e Firebase Cloud Messaging."
            ]
          },
          {
            title: "Estagiário de Desenvolvimento de Software (Presencial)",
            period: "ago. 2022 - jan. 2023 (6 meses)",
            bullets: [
              "Atuei no time de pesquisa, desenvolvimento e inovação.",
              "Trabalhei com o framework VTEX para desenvolvimento de e-commerce.",
              "Desenvolvi um aplicativo mobile do zero."
            ]
          }
        ]
      }
    ],
    recommendations: buildRecommendations(recommendationTranslations)
  },
  pages: {
    home: {
      breadcrumbLabel: "Início",
      contributionsLink:
        "Minhas contribuições para projetos de código aberto do Node.js, do Zed, do Django, do pytest, da AWS e da Netflix",
      keywords: [
        "Backend e Sistemas Distribuídos",
        "Infraestrutura em Nuvem",
        "Engenharia de Plataforma",
        "Observabilidade e Confiabilidade",
        "Design de Sistemas",
        "AWS",
        "Kubernetes",
        "Python",
        "TypeScript",
        "Produtos com IA"
      ]
    },
    about: {
      metadataTitle: "Sobre Cleisson de Oliveira Moura",
      metadataDescription:
        "Perfil profissional de Cleisson de Oliveira Moura, engenheiro de software líder focado em sistemas distribuídos, infraestrutura em nuvem, Kubernetes e produtos com IA.",
      lead: "Trajetória, foco técnico e links profissionais verificados de Cleisson de Oliveira Moura.",
      profileHeading: "Perfil profissional",
      focusHeading: "Áreas de especialidade",
      linksHeading: "Perfis e trabalhos verificados"
    },
    contact: {
      metadataTitle: "Contato com Cleisson de Oliveira Moura",
      metadataDescription:
        "Como entrar em contato com Cleisson de Oliveira Moura sobre oportunidades de liderança técnica e engenharia de software sênior, colaboração técnica e assuntos profissionais.",
      lead: "Use esta página para uma conversa profissional direta sobre liderança técnica, engenharia de software sênior, colaboração ou o conteúdo publicado neste site.",
      sections: [
        {
          heading: "Quando entrar em contato",
          paragraphs: [
            "As conversas mais adequadas são sobre posições de liderança técnica, staff ou sênior em engenharia backend e plataforma, infraestrutura em nuvem, sistemas distribuídos, observabilidade, ferramentas para desenvolvedores e produtos com IA. Recrutadores, lideranças de engenharia, fundadores e outros profissionais de software podem escrever quando houver uma vaga, projeto, questão técnica ou colaboração concreta para discutir.",
            "Antes de entrar em contato, consulte a página de experiência para o histórico profissional, a página de projetos para trabalhos públicos de engenharia, o blog para textos técnicos e o currículo localizado para um registro profissional conciso. Essas páginas são a fonte de referência para as informações deste portfólio."
          ]
        },
        {
          heading: "O que incluir",
          paragraphs: [
            "Uma boa primeira mensagem identifica você ou sua organização, explica o motivo do contato e inclui a vaga ou o projeto relevante, prazo, local ou expectativas de trabalho remoto e um link quando fizer sentido. Não envie senhas, tokens de acesso, dados confidenciais de clientes, informações de saúde, documentos oficiais ou outros dados pessoais sensíveis.",
            "O e-mail é o canal direto de contato. O LinkedIn também está disponível para contexto profissional, e o GitHub é o melhor lugar para consultar código público. Este site não possui formulário de contato, agendamento automático, telefone público nem prazo garantido de resposta."
          ]
        }
      ]
    },
    privacy: {
      metadataTitle: "Privacidade",
      metadataDescription:
        "Informações de privacidade do cleisson.com, incluindo cookies, analytics, logs de hospedagem, links externos e contato direto por e-mail.",
      lead: "Este aviso explica as informações limitadas processadas quando você navega no cleisson.com ou entra em contato diretamente com Cleisson de Oliveira Moura.",
      sections: [
        {
          heading: "Informações processadas pelo site",
          paragraphs: [
            "Este portfólio não oferece contas de usuário, comentários, pagamentos, perfis de publicidade ou formulário de contato na web. O site pode processar informações comuns de requisição necessárias para entregar uma página, como endereço IP, detalhes do navegador ou dispositivo, URL solicitada, referência, horários e eventos de diagnóstico ou segurança por meio da infraestrutura de hospedagem. Requisições à API REST pública ou ao endpoint do Model Context Protocol (MCP) também podem conter metadados do cliente, nomes de operações, ferramentas ou prompts, idioma, tópicos de busca ou o slug de um projeto. Esses endpoints usam as informações apenas para operar e proteger essas interfaces somente leitura e devolver evidências públicas do portfólio; eles não possuem banco de contas nem modelo de linguagem no servidor.",
            "Se você optar por enviar um e-mail, a mensagem, os dados do remetente, anexos e demais informações incluídas serão processados pelos serviços de e-mail usados por você e por Cleisson. Envie apenas o necessário para o assunto profissional e evite credenciais confidenciais ou dados pessoais sensíveis."
          ]
        },
        {
          heading: "Cookies, analytics e desempenho",
          paragraphs: [
            "Falling Blocks salva seu recorde neste navegador quando o armazenamento local está disponível. A pontuação não é enviada a um servidor nem compartilhada entre dispositivos. Limpar os dados deste site no navegador apaga o recorde.",
            "Sudoku salva o tabuleiro atual, os números inseridos, as anotações, o tempo decorrido, o uso de dicas e os melhores tempos neste navegador quando o armazenamento local está disponível. Esses dados do jogo não são enviados a um servidor nem compartilhados entre dispositivos. Limpar os dados deste site no navegador apaga o progresso salvo e os recordes.",
            "4096 salva o tabuleiro, a pontuação, as jogadas e o recorde neste navegador quando o armazenamento local está disponível. Esse progresso não é enviado a um servidor nem compartilhado entre dispositivos. Limpar os dados deste site no navegador apaga a partida salva e o recorde.",
            "O site usa um cookie de idioma para apoiar a detecção e o roteamento de idioma, e um cookie de tema quando você escolhe o modo claro ou escuro. Cada um pode permanecer por até um ano. Eles atendem ao comportamento solicitado do site, e não à publicidade. Vercel Analytics e Speed Insights estão habilitados para entender uso agregado, entrega de páginas e desempenho; a Vercel pode processar informações técnicas da requisição e do dispositivo sob seus próprios termos.",
            "Provedores de hospedagem e segurança podem manter logs operacionais conforme suas próprias políticas. Este site não vende informações pessoais nem adiciona rastreadores de publicidade de terceiros. Links para LinkedIn, GitHub e outros recursos externos deixam este site e seguem as práticas de privacidade desses serviços."
          ]
        },
        {
          heading: "Dúvidas e escolhas",
          paragraphs: [
            "Você pode limpar os cookies de idioma e tema no navegador, bloquear recursos opcionais no cliente ou consultar o conteúdo renderizado no servidor sem JavaScript. Requisições à API REST e ao MCP, com seus argumentos limitados, podem aparecer em logs comuns de hospedagem, limite de uso, diagnóstico ou segurança; não envie uma descrição confidencial de vaga, credenciais ou dados pessoais sensíveis. Para uma dúvida de privacidade sobre este site ou sobre um e-mail enviado anteriormente, use a página de contato e descreva o pedido sem acrescentar outros dados sensíveis. Este aviso foi atualizado em 24 de outubro de 2026."
          ]
        }
      ]
    },
    mcp: {
      metadataTitle: "MCP de evidências profissionais",
      metadataDescription:
        "Conecte um agente de IA às evidências profissionais públicas, somente leitura e ligadas às fontes de Cleisson de Oliveira Moura pelo Model Context Protocol.",
      eyebrow: "Model Context Protocol",
      lead: "Uma interface pública e somente leitura para agentes consultarem evidências profissionais, distinguirem correspondências textuais de evidência pública ausente e citarem a fonte.",
      documentationLabel: "Documentação da API pública e do MCP",
      apiHeading: "API REST pública",
      apiDescription:
        "A API versionada oferece o perfil localizado de Cleisson, evidências por tópico e detalhes de projetos publicados em JSON estruturado.",
      openApiLabel: "Abrir a especificação OpenAPI",
      authenticationDescription:
        "Nenhuma autenticação é necessária. A API é pública e somente leitura; não envie credenciais, descrições confidenciais de vagas ou dados pessoais sensíveis.",
      endpointsHeading: "Endpoints REST",
      apiExamplesHeading: "Exemplos de requisições à API",
      errorsHeading: "Erros estruturados da API",
      errorsDescription:
        "Os erros usam application/problem+json e incluem um código estável, uma explicação legível e uma orientação para resolver o problema.",
      discoveryLabel: "Verificar a descoberta MCP em tempo de execução",
      endpointHeading: "Conecte seu agente",
      endpointDescription:
        "Use o endpoint abaixo em um cliente MCP compatível com Streamable HTTP remoto. Nenhuma conta ou autenticação é necessária, e o endpoint expõe apenas informações já publicadas neste site.",
      configurationLabel: "Exemplo de configuração MCP remota (o formato varia por cliente)",
      toolsHeading: "Ferramentas disponíveis",
      tools: [
        {
          name: "get_profile",
          description:
            "Retorna um resumo profissional localizado, áreas de foco, a função atual publicada neste site e links verificados."
        },
        {
          name: "find_evidence",
          description:
            "Encontra evidências públicas ligadas às fontes para tópicos concisos, sem gerar uma nota de candidato. As contribuições para o Django incluem a gravidade registrada em cada ticket vinculado no Trac."
        },
        {
          name: "get_project",
          description:
            "Retorna os fatos publicados e artefatos públicos de um estudo de caso disponível."
        }
      ],
      capabilitiesNote:
        "Os clientes também podem ler recursos Markdown localizados e usar os prompts assess_role_fit e prepare_interview.",
      examplesHeading: "Perguntas para testar",
      examples: [
        "Encontre evidências de Kubernetes, sistemas orientados a eventos e responsabilidade por arquitetura.",
        "Mapeie os requisitos desta vaga para evidências diretas, adjacentes ou públicas ausentes.",
        "Prepare perguntas de entrevista que validem escopo, decisões e impacto em produção."
      ],
      boundariesHeading: "Limites de confiança",
      boundaries: [
        "O MCP é uma fonte de informações do portfólio; ele não é Cleisson e não fala em nome dele.",
        "Os resultados distinguem relatos de experiência, artefatos públicos como pull requests já incorporados, textos publicados e recomendações republicadas.",
        "Direta e adjacente descrevem relevância textual, não verificação independente; use evidenceType e os links de fonte para avaliar a procedência.",
        "Nenhuma evidência pública significa apenas que este site não encontrou correspondência; isso não prova ausência de experiência.",
        "Não envie descrições confidenciais de vagas, credenciais ou dados pessoais sensíveis; detalhes limitados da requisição podem aparecer em logs de hospedagem ou segurança.",
        "O servidor não envia e-mails, agenda reuniões, consulta URLs arbitrárias, recebe uploads nem mantém um perfil privado do recrutador."
      ],
      contactLabel: "Falar diretamente com Cleisson"
    },
    experience: {
      metadataTitle: "Experiência",
      metadataDescription:
        "Experiência como engenheiro de software líder com Python, TypeScript, AWS, Kubernetes, sistemas distribuídos, observabilidade, produtos com IA e infraestrutura em nuvem.",
      lead: "Uma visão detalhada dos times, sistemas e resultados por trás do meu trabalho em engenharia de software.",
      overviewHeading: "Perfil profissional",
      currentRoleLabel: "Função atual",
      focusLabel: "Foco principal",
      statsLabels: {
        recommendations: "Recomendações"
      },
      latestRoleLabel: "Função mais recente",
      opensInNewTabLabel: "abre em uma nova aba",
      timelineHeading: "Experiência Profissional",
      recommendationsHeading: "Recomendações",
      recommendationsLead: "Recomendações recebidas de colegas e lideranças.",
      viewProfileLabel: "Ver perfil no LinkedIn"
    },
    projects: {
      metadataTitle: "Projetos pessoais",
      metadataDescription:
        "Ferramentas do Cleisson Labs, servidores MCP e extensões de navegador, além de sites que Cleisson de Oliveira Moura desenvolveu.",
      lead: "Ferramentas de linha de comando, integrações e sites, com notas sobre como funcionam.",
      filterHeading: "Filtrar por label",
      allLabels: "Todas as labels",
      clearLabels: "Limpar labels",
      noResultsDescription: "Nenhum projeto encontrado para as labels selecionadas.",
      resultsCount: "{count} de {total} projetos",
      detailsComingSoonLabel: "Detalhes em breve",
      notFoundTitle: "Projeto não encontrado",
      notFoundDescription: "Projeto não encontrado para este idioma.",
      linksHeading: "Links",
      typeHeading: "Tipo",
      stageHeading: "Estágio",
      statusLabels: {
        active: "Ativo",
        archived: "Arquivado"
      },
      typeLabels: {
        product: "Produto",
        "developer-tool": "Ferramenta dev",
        website: "Website",
        "systems-lab": "Lab de sistemas",
        game: "Jogo",
        experiment: "Experimento"
      },
      stageLabels: {
        live: "No ar",
        "in-progress": "Em andamento",
        maintained: "Mantido",
        lab: "Laboratório",
        archived: "Arquivado"
      },
      linkLabels: {
        repo: "Repositório",
        live: "Aplicação",
        caseStudy: "Estudo de caso",
        demo: "Demonstração",
        package: "Pacote"
      }
    },
    games: {
      metadataTitle: "Jogos no navegador",
      metadataDescription:
        "Jogue Falling Blocks, Sudoku e 4096 no navegador, com controles de teclado e toque, tela cheia e recordes salvos localmente.",
      lead: "Pequenos jogos dos meus experimentos de programação. Escolha um e jogue no navegador.",
      playLabel: "Jogar",
      wasmNote:
        "Para jogar, é necessário habilitar JavaScript e WebAssembly. As regras e os controles podem ser lidos sem eles.",
      notFoundTitle: "Jogo não encontrado",
      notFoundDescription: "Jogo não encontrado para este idioma.",
      statusLabels: {
        ready: "Pronto",
        playing: "Jogando",
        paused: "Pausado",
        over: "Fim de jogo"
      },
      statsLabels: {
        score: "Pontos",
        bestScore: "Recorde",
        level: "Nível",
        lines: "Linhas"
      },
      panelLabels: {
        hold: "Reserva",
        next: "Próxima",
        controls: "Atalhos do teclado",
        touch: "Controles do jogo"
      },
      fullscreenLabels: { enter: "Tela cheia", exit: "Sair da tela cheia" },
      overlay: {
        canvasLabel: "Tabuleiro de Falling Blocks",
        readyHint: "Preencha linhas horizontais completas para removê-las. Comece quando quiser.",
        pausedHint: "Retome quando quiser. O tabuleiro fica salvo durante esta visita.",
        overHintTemplate: "Pontos {score} · Nível {level}",
        startLabel: "Iniciar",
        resumeLabel: "Retomar",
        replayLabel: "Jogar de novo",
        loadErrorLabel:
          "Não foi possível carregar o jogo. Tente novamente ou verifique se o navegador suporta WebAssembly.",
        loadingLabel: "Carregando jogo…",
        errorTitle: "Falha ao carregar",
        retryLabel: "Tentar novamente"
      },
      actionLabels: {
        left: "← Esquerda",
        right: "Direita →",
        down: "↓ Descer",
        clockwise: "↻ Girar",
        counterclockwise: "↺ Girar",
        drop: "Soltar",
        hold: "Reservar",
        pause: "Pausar",
        restart: "Reiniciar"
      },
      inputHint:
        "Use os botões de toque no celular ou selecione o tabuleiro para usar os atalhos no computador. A tela cheia dá mais espaço ao jogo. Ao sair do jogo, a partida é pausada.",
      bestScoreNote:
        "Seu recorde fica salvo apenas neste navegador quando o armazenamento local está disponível. Limpar os dados do site apaga o recorde.",
      accessibilityNote:
        "Este é um quebra-cabeça visual. O tabuleiro não tem uma versão equivalente para leitores de tela; as regras e os controles estão disponíveis em texto.",
      rulesTitle: "Como jogar",
      aboutTitle: "Sobre o jogo",
      rules: [
        "Encaixe seis formatos de uma a cinco células em um tabuleiro 12×20. Mova e gire cada peça que cai; a sombra indica onde ela vai pousar. Reserve uma peça por jogada.",
        "Preencha todas as 12 células de uma linha horizontal para removê-la. Linhas incompletas permanecem no tabuleiro.",
        "Após uma remoção, as linhas acima descem inteiras. Cada linha removida rende 90 × nível pontos.",
        "Descer rende 1 ponto por célula; soltar rende 2. A cada seis linhas removidas, o nível e a velocidade aumentam. A partida termina quando uma peça não consegue entrar ou fica acima do tabuleiro ao pousar."
      ],
      controls: [
        {
          key: "Enter",
          action: "Iniciar / retomar"
        },
        {
          key: "← / →",
          action: "Mover"
        },
        {
          key: "↓",
          action: "Descer"
        },
        {
          key: "↑ / X",
          action: "Girar no sentido horário"
        },
        {
          key: "Z",
          action: "Girar no sentido anti-horário"
        },
        {
          key: "Espaço",
          action: "Soltar"
        },
        {
          key: "C",
          action: "Reservar"
        },
        {
          key: "P / Escape",
          action: "Pausar / retomar"
        },
        {
          key: "R",
          action: "Reiniciar"
        }
      ],
      entries: {
        "falling-blocks": {
          title: "Falling Blocks",
          summary:
            "Encaixe seis formatos de peças, complete linhas horizontais e evite que o tabuleiro fique cheio.",
          description:
            "Um quebra-cabeça com peças em queda, criado para este site. Rust executa as regras em WebAssembly; um canvas desenha o tabuleiro. A partida fica nesta aba, sem conta, ranking salvo ou áudio no jogo.",
          stack: ["Rust", "WebAssembly", "TypeScript", "Canvas 2D"]
        },
        sudoku: {
          title: "Sudoku",
          summary: sudokuPtBR.summary,
          description: sudokuPtBR.description,
          stack: ["Rust", "WebAssembly", "TypeScript", "HTML"]
        },
        "4096": {
          title: "4096",
          summary: merge4096PtBR.summary,
          description: merge4096PtBR.description,
          stack: ["Rust", "WebAssembly", "TypeScript", "HTML"]
        }
      }
    },
    blog: {
      metadataTitle: "Blog",
      metadataDescription:
        "Conteúdos sobre desenvolvimento de software backend, infraestrutura em nuvem e arquitetura escalável.",
      lead: "Notas de trabalho em desenvolvimento de software: confiabilidade, infraestrutura, sistemas distribuídos e estratégia de entrega.",
      downloadPdfLabel: "Baixar artigo em PDF",
      notFoundTitle: "Post não encontrado",
      notFoundDescription: "Post não encontrado para este idioma."
    },
    resume: {
      metadataTitle: "Currículo",
      metadataDescription:
        "Visão geral do currículo com download direto em PDF e links de contato.",
      summary:
        "Engenheiro de Software Líder focado em sistemas distribuídos, infraestrutura em nuvem, Kubernetes, observabilidade e entrega de produtos com IA."
    },
    notFound: {
      metadataTitle: "404",
      metadataDescription: "Rota localizada de página não encontrada."
    }
  },
  snippets: {
    readMoreAboutPrefix: "sobre",
    readingMinutesShort: "min"
  }
}
