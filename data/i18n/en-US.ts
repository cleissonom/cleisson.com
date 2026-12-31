import type { LocaleDictionary } from "@/data/i18n/types"
import { buildRecommendations, type RecommendationTranslationsById } from "@/data/recommendations"
import { sudokuEnUS } from "@/data/sudoku/en-US"
import { merge4096EnUS } from "@/data/merge-4096/en-US"

const recommendationTranslations: RecommendationTranslationsById = {
  "valeriia-kruchinina": {
    context: "July 9, 2024, Valeriia managed Cleisson directly",
    quote: [
      "I was the product manager on a project where Cleisson worked as a front-end, or I would even say full-stack developer.",
      "I was impressed by how quickly and efficiently he worked. He was also deeply involved in the project and proposed solutions that significantly improved the user experience. I was delighted to work with such an amazing professional like him!"
    ]
  },
  "cristian-karsten": {
    context: "July 17, 2023, Cristian managed Cleisson directly",
    quote: [
      "I led Cleisson for around nine months in the research and development department, and overall it was a privilege to know and work with him. From the start, he embraced the challenge of building a mobile-first application from scratch, which he executed with expertise and quality far above other professionals I have met. Overall, he is one of the developers with the highest future potential I have ever worked with."
    ]
  },
  "gabriel-lobo": {
    context: "April 20, 2023, Gabriel was senior to Cleisson but did not manage Cleisson directly",
    quote: [
      "It is with satisfaction that I express my admiration for Cleisson's competence and commitment. He shows constant interest and enthusiasm in understanding the challenges that are presented to him, being extremely proactive and curious in the search for knowledge.",
      "I reinforce my recommendation to Cleisson as an exceptional professional! He dedicates himself intensely to each activity, always aiming to deliver high quality results."
    ]
  },
  "andrezza-de-melo-troian": {
    context: "July 14, 2023, Andrezza worked with Cleisson on the same team",
    quote: [
      "I recommend Cleisson as a talented developer with whom I had the pleasure of working. While managing the team, I was able to witness his impressive technical ability and commitment to excellence. Cleisson was essential to the success of the projects, contributing with his expertise and collaboration."
    ]
  },
  "matheus-goulart": {
    context: "July 14, 2023, Matheus worked with Cleisson on the same team",
    quote: [
      "It is with great satisfaction that I recommend Cleisson as a React Native developer. I had the pleasure of working alongside him on several projects, and his expertise in this area is impressive. Cleisson has deep technical knowledge, solid development skills, and meticulous attention to detail. His ability to build high-quality applications using React Native is remarkable. In addition, Cleisson is an extremely collaborative team member, always willing to share knowledge and help colleagues. I recommend Cleisson without hesitation as a highly competent React Native developer."
    ]
  },
  "vinicius-dos-santos-bueno": {
    context: "July 14, 2023, Vinicius worked with Cleisson on the same team",
    quote: [
      "I worked with Cleisson in the same internship program and in the same department. He always stood out as an example of dedication, responsibility, and quality in development. It was a pleasure to work with Cleisson and I recommend him 100%. His work ethic, skills, and collaboration make him an outstanding professional."
    ]
  },
  "luisa-foppa": {
    context: "July 14, 2023, Luísa worked with Cleisson on the same team",
    quote: [
      "Cleisson is an excellent developer and had a very good relationship with everyone on the team I worked with. His communication is exceptional, and his organization and dedication to delivering projects are admirable. Considering the qualities mentioned, he has great potential to join and bring success to any team and project."
    ]
  }
}

export const enUSDictionary: LocaleDictionary = {
  site: {
    shortTitle: "Lead Software Engineer",
    headline:
      "Lead Software Engineer | Distributed Systems, Platform Engineering & AI | Python, AWS, Kubernetes & TypeScript"
  },
  ui: {
    nav: {
      home: "Home",
      games: "Games",
      experience: "Experience",
      projects: "Projects",
      contributions: "Contributions",
      blog: "Blog",
      resume: "Resume"
    },
    cta: {
      contact: "Contact",
      emailMe: "Email me",
      viewExperience: "View experience",
      linkedin: "View LinkedIn",
      downloadResume: "Download resume PDF"
    },
    sections: {
      about: "About",
      focusAreas: "Focus Areas",
      experience: "Experience",
      projects: "Projects",
      blog: "Blog"
    },
    labels: {
      locale: "Language",
      light: "Light",
      dark: "Dark",
      readMore: "Read more",
      published: "Published",
      updated: "Updated",
      period: "Period",
      role: "Role",
      status: "Status",
      stack: "Stack",
      topics: "Topics",
      highlights: "Highlights",
      experienceTimelineAria: "Experience timeline",
      mainNavigationAria: "Main navigation",
      skipToContent: "Skip to content",
      backToProjects: "Back to projects",
      backToBlog: "Back to blog",
      backToGames: "Back to games",
      notFoundTitle: "Page not found",
      notFoundDescription: "The page you requested does not exist for this locale.",
      goHome: "Go to home",
      opensInNewTab: "opens in a new tab"
    }
  },
  content: {
    about: [
      "Lead Software Engineer specializing in backend systems, distributed architectures, cloud infrastructure, and platform reliability.",
      "I design and operate production software using Python, TypeScript, AWS, Kubernetes, OpenTelemetry, and event-driven cloud-native architectures.",
      "My experience spans leading architecture and delivery across a 45+ microservice AWS EKS platform, bootstrapping core backend services from scratch, driving fleet-wide observability and resilience initiatives, and shipping AI-enabled products in startup and international remote environments.",
      "I care deeply about system design, performance, and maintainable engineering standards. Outside of work, I build open-source developer tools in Rust and TypeScript and contribute to upstream ecosystems."
    ],
    focusAreas: [
      "Backend & Distributed Systems",
      "Cloud Infrastructure",
      "Platform Engineering",
      "Observability & Reliability",
      "System Design",
      "AWS",
      "Kubernetes",
      "Python",
      "TypeScript",
      "AI-powered products"
    ],
    experienceTimeline: [
      {
        company: "Productera LLC",
        employment: "Full-time",
        location: "United States - Remote",
        roles: [
          {
            title: "Lead Software Engineer - Encore Project",
            period: "Jun 2026 - Present",
            bullets: [
              "Lead technical architecture, service design, and production delivery across a 45+ microservice platform on AWS EKS, reviewing 1,100+ peer pull requests in 2026 and coordinating multi-service releases.",
              "Authored core standards of the Microservices Engineering Handbook and Backstage TechDocs documentation, codifying domain boundaries, transactional event outboxes, and independent worker and API isolation.",
              "Led fleet-wide observability and Kubernetes resilience hardening: OpenTelemetry log-trace correlation, Prometheus and Grafana RED rules, YACE CloudWatch metrics (ALB, NLB, RDS Proxy), PodDisruptionBudgets, TopologySpreadConstraints, graceful shutdown drain hooks, and EKS NetworkPolicies.",
              "Standardized outbound I/O, AWS SDK, and PostgreSQL/RDS Proxy timeout hygiene across services and shipped a custom AST checker in shared CI to catch regressions automatically.",
              "Reduced Python container cold-start latency by ~3x across 13 workloads (median API startup from 4.37s to 1.59s) through fleet-wide uv adoption and Docker build-time bytecode precompilation.",
              "Designed and bootstrapped durable platform capabilities, including a transactional-outbox email delivery service, a Git-backed contract registry and SFTP/S3 file-delivery control plane, a MemoryDB-backed SSE notification gateway, and a Kubernetes diagnostics MCP assistant (kagent, AWS Bedrock, EKS Pod Identity)."
            ]
          },
          {
            title: "Senior Software Engineer - Encore Project",
            period: "Jul 2024 - Jun 2026",
            bullets: [
              "Led the migration of a Django monolith to Python microservices on AWS EKS, defining service boundaries, rollout plans, and service ownership.",
              "Designed and bootstrapped 10+ production services and internal tools from scratch, including OpenSearch-backed transcript search and indexing, real-time WebSocket event delivery (Quart and Redis Streams), a secrets lifecycle control plane (PostgreSQL and AWS Secrets Manager), and high-throughput content distribution pipelines.",
              "Architected event-driven pipelines using AWS SQS, SNS, EventBridge, KEDA-scaled workers, RDS Proxy, and Redis/MemoryDB for distributed processing and caching.",
              "Migrated infrastructure from Terraform and Helm to AWS CDK (TypeScript) and built CI/CD pipelines with GitHub Actions, Octopus Deploy, Kubernetes manifests, and SonarQube Quality Gates.",
              "Built production AI and media processing capabilities—audio processing, transcription (Deepgram, AssemblyAI), translation, topic summarization, highlighting, and document chat—integrating Anthropic (via AWS Bedrock), OpenAI, and Perplexity with per-prompt token budgets and cost monitoring.",
              "Contributed across the GraphQL API gateway (Graphene), SAML SSO and session-inactivity enforcement, React/TypeScript web applications, and external integration documentation (Docusaurus)."
            ]
          },
          {
            title: "Software Engineer - ThirdEdition Project",
            period: "May 2024 - Jul 2024 (2 months)",
            bullets: [
              "This project provided invaluable experience in technology decision-making, comprehensive system infrastructure planning, and front-end development.",
              "Planned and structured the system infrastructure using AWS services.",
              "Employed Terraform to manage and control AWS infrastructure development.",
              "Developed the entire front-end structure and made all technology decisions.",
              "Contributed to backend development."
            ]
          }
        ]
      },
      {
        company: "MeMima.com.br",
        employment: "Full-time",
        location: "Brazil - Remote",
        roles: [
          {
            title: "Software Engineer",
            period: "Jul 2023 - Feb 2025 (1 year and 8 months)",
            bullets: [
              "This early-stage startup experience taught me how to launch a product and drive adoption.",
              "Reached over 2,000 active users within a few months.",
              "Introduced innovative features to ensure continuous product development.",
              "Led strategic planning and collaborative project ideation.",
              "Integrated payment gateways and chat functionalities.",
              "Improved user flow and recommendations using graph databases.",
              "Delivered a robust and scalable cloud infrastructure on AWS.",
              "Leveraged AWS AI services for photo processing workflows including age verification and facial recognition."
            ]
          }
        ]
      },
      {
        company: "Avanti E-commerce & Digital Marketing",
        employment: "Full-time",
        location: "Florianopolis, Santa Catarina, Brazil",
        roles: [
          {
            title: "Software Engineer (Remote)",
            period: "Feb 2024 - May 2024 (3 months)",
            bullets: [
              "Planned and developed an e-commerce mobile application built with React Native and Expo."
            ]
          },
          {
            title: "Software Engineer (Remote)",
            period: "Jan 2023 - Jul 2023 (6 months)",
            bullets: [
              "Successfully developed and deployed mobile applications for major brands.",
              "Developed and maintained software for 150+ users, including applications for GOL, Kopenhagen, and Intelbras on App Store and Play Store.",
              "Built and maintained APIs with Django and Django REST Framework using PostgreSQL and Heroku.",
              "Integrated Firebase Analytics, VTEX Orders, WordPress, and RD Station.",
              "Created a notification system with AWS SNS and SES, Celery, and Firebase Cloud Messaging."
            ]
          },
          {
            title: "Intern Software Engineer (On-site)",
            period: "Aug 2022 - Jan 2023 (6 months)",
            bullets: [
              "Joined the research, development, and innovation team.",
              "Worked with the VTEX framework for e-commerce development.",
              "Developed a mobile application from scratch."
            ]
          }
        ]
      }
    ],
    recommendations: buildRecommendations(recommendationTranslations)
  },
  pages: {
    home: {
      breadcrumbLabel: "Home",
      contributionsLink:
        "My open source contributions to Node.js, Zed, Django, pytest, AWS and Netflix",
      keywords: [
        "Backend & Distributed Systems",
        "Cloud Infrastructure",
        "Platform Engineering",
        "Observability & Reliability",
        "System Design",
        "AWS",
        "Kubernetes",
        "Python",
        "TypeScript",
        "AI-powered products"
      ]
    },
    about: {
      metadataTitle: "About Cleisson de Oliveira Moura",
      metadataDescription:
        "Professional profile of Cleisson de Oliveira Moura, a lead software engineer focused on distributed systems, cloud infrastructure, Kubernetes, and AI-powered products.",
      lead: "Background, technical focus, and verified professional links for Cleisson de Oliveira Moura.",
      profileHeading: "Professional profile",
      focusHeading: "Areas of expertise",
      linksHeading: "Verified profiles and work"
    },
    contact: {
      metadataTitle: "Contact Cleisson de Oliveira Moura",
      metadataDescription:
        "How to contact Cleisson de Oliveira Moura about staff, lead, and senior software engineering roles, technical collaboration, and professional inquiries.",
      lead: "Use this page for a direct professional inquiry about lead or senior software engineering work, collaboration, or the material published on this site.",
      sections: [
        {
          heading: "When to get in touch",
          paragraphs: [
            "The best-fit conversations are about lead, staff, or senior backend and platform engineering roles, cloud infrastructure, distributed systems, observability, developer tools, and AI-powered products. Recruiters, engineering leaders, founders, and other software professionals are welcome to write when there is a concrete role, project, technical question, or collaboration to discuss.",
            "For context before contacting me, review the experience page for employment history, the projects page for public engineering work, the blog for technical writing, and the localized resume for a concise professional record. Those pages are the source of truth for claims made on this portfolio."
          ]
        },
        {
          heading: "What to include",
          paragraphs: [
            "A useful first message identifies you or your organization, explains why you are reaching out, and includes the relevant role, project, timeline, location or remote-work expectations, and a link where appropriate. Please do not send passwords, access tokens, confidential customer data, health information, government identifiers, or other sensitive personal information.",
            "Email is the direct contact channel. LinkedIn is also available for professional context, and GitHub is the best place to inspect public code. There is no contact form, automated booking flow, public phone number, or guaranteed response time on this site."
          ]
        }
      ]
    },
    privacy: {
      metadataTitle: "Privacy",
      metadataDescription:
        "Privacy information for cleisson.com, including cookies, analytics, hosting logs, external links, and direct email contact.",
      lead: "This notice explains the limited information processed when you browse cleisson.com or contact Cleisson de Oliveira Moura directly.",
      sections: [
        {
          heading: "Information this site processes",
          paragraphs: [
            "This portfolio does not provide user accounts, comments, payments, advertising profiles, or a web contact form. The site may process ordinary request information needed to deliver a page, such as an IP address, browser or device details, requested URL, referral information, timestamps, and diagnostic or security events through its hosting infrastructure. Requests to the public REST API or Model Context Protocol (MCP) endpoint may also contain client metadata, operation, tool, or prompt names, a locale, search topics, or a project slug. These endpoints use this information only to operate and protect these read-only interfaces and return public portfolio evidence; they have no account database or server-side language model.",
            "If you choose to send an email, the message, sender details, attachments, and any information you include are processed by the email services used by you and by Cleisson. Send only the information needed for the professional inquiry and avoid confidential credentials or sensitive personal data."
          ]
        },
        {
          heading: "Cookies, analytics, and performance",
          paragraphs: [
            "Falling Blocks stores your best score in this browser when local storage is available. The score is not sent to a server or shared between devices. Clearing this site’s browser data removes the record.",
            "Sudoku saves your current puzzle, entries, pencil notes, elapsed time, hint usage, and best times in this browser when local storage is available. These game details are not sent to a server or shared between devices. Clearing this site’s browser data removes your saved progress and records.",
            "4096 saves your board, score, moves, and best score in this browser when local storage is available. This game progress is not sent to a server or shared between devices. Clearing this site’s browser data removes the saved game and record.",
            "The site uses a locale cookie to support language detection and routing, and a theme cookie when you choose light or dark mode. Each can remain for up to one year. They support requested site behavior rather than advertising. Vercel Analytics and Speed Insights are enabled to understand aggregate usage, page delivery, and performance; Vercel may process technical request and device information under its own terms.",
            "Hosting and security providers may retain operational logs according to their own policies. This site does not sell personal information and does not add third-party advertising trackers. Links to LinkedIn, GitHub, and other external resources leave this site and are governed by those services' privacy practices."
          ]
        },
        {
          heading: "Questions and choices",
          paragraphs: [
            "You can clear the locale and theme cookies in your browser, block optional client-side features, or browse the server-rendered content without JavaScript. REST API and MCP requests and their limited arguments may appear in ordinary hosting, rate-limit, diagnostic, or security logs; do not send a confidential job description, credentials, or sensitive personal data. For a privacy question about this site or a direct email you previously sent, use the contact page and describe the request without including additional sensitive information. This notice was last updated on October 24, 2026."
          ]
        }
      ]
    },
    mcp: {
      metadataTitle: "Professional Evidence MCP",
      metadataDescription:
        "Connect an AI agent to Cleisson de Oliveira Moura's read-only, source-linked professional evidence through the Model Context Protocol.",
      eyebrow: "Model Context Protocol",
      lead: "A public, read-only interface that helps agents retrieve professional evidence, distinguish text matches from missing public evidence, and cite the source.",
      documentationLabel: "Public API and MCP documentation",
      apiHeading: "Public REST API",
      apiDescription:
        "The versioned API exposes Cleisson's localized profile, topic-based evidence, and published project details as structured JSON.",
      openApiLabel: "Open the OpenAPI specification",
      authenticationDescription:
        "No authentication is required. The API is public and read-only; do not send credentials, private job descriptions, or sensitive personal data.",
      endpointsHeading: "REST endpoints",
      apiExamplesHeading: "Example API requests",
      errorsHeading: "Structured API errors",
      errorsDescription:
        "Errors use application/problem+json and include a stable code, a human-readable explanation, and a resolution hint.",
      discoveryLabel: "Verify MCP runtime discovery",
      endpointHeading: "Connect your agent",
      endpointDescription:
        "Use the endpoint below with an MCP client that supports remote Streamable HTTP. No account or authentication is required, and the endpoint exposes only information already published on this site.",
      configurationLabel: "Example remote MCP configuration (client formats vary)",
      toolsHeading: "Available tools",
      tools: [
        {
          name: "get_profile",
          description:
            "Return a localized professional overview, focus areas, the current role published on this site, and verified links."
        },
        {
          name: "find_evidence",
          description:
            "Find source-linked public evidence for concise topics without generating a candidate score. Django contributions include the severity recorded on each linked Trac ticket."
        },
        {
          name: "get_project",
          description:
            "Return the published facts and public artifacts for an available project case study."
        }
      ],
      capabilitiesNote:
        "Clients can also read localized Markdown resources and use the assess_role_fit and prepare_interview prompts.",
      examplesHeading: "Questions to try",
      examples: [
        "Find evidence of Kubernetes, event-driven systems, and architecture ownership.",
        "Map this role's requirements to direct, adjacent, or missing public evidence.",
        "Prepare interview questions that validate project scope, decisions, and production impact."
      ],
      boundariesHeading: "Trust boundaries",
      boundaries: [
        "The MCP is a portfolio information source; it is not Cleisson and does not speak on his behalf.",
        "Results distinguish self-reported experience, public artifacts such as merged pull requests, published writing, and republished testimonials.",
        "Direct and adjacent describe textual relevance, not independent verification; use evidenceType and source links to evaluate provenance.",
        "No public evidence means only that this site did not provide a match; it does not prove an absence of experience.",
        "Do not send confidential job descriptions, credentials, or sensitive personal data; limited request details may appear in hosting or security logs.",
        "The server cannot send email, book meetings, fetch arbitrary URLs, accept uploads, or retain a private recruiter profile."
      ],
      contactLabel: "Contact Cleisson directly"
    },
    experience: {
      metadataTitle: "Experience",
      metadataDescription:
        "Lead software engineer experience across Python, TypeScript, AWS, Kubernetes, distributed systems, observability, AI products, and cloud infrastructure.",
      lead: "A detailed view of the teams, systems, and outcomes behind my software engineering work.",
      overviewHeading: "Professional profile",
      currentRoleLabel: "Current role",
      focusLabel: "Core focus",
      statsLabels: {
        recommendations: "Recommendations"
      },
      latestRoleLabel: "Latest role",
      opensInNewTabLabel: "opens in a new tab",
      timelineHeading: "Professional Experience",
      recommendationsHeading: "Recommendations",
      recommendationsLead: "Recommendations received from colleagues and leaders.",
      viewProfileLabel: "View LinkedIn profile"
    },
    projects: {
      metadataTitle: "Personal Projects",
      metadataDescription:
        "Cleisson Labs developer tools, MCP servers and browser extensions, alongside websites built by Cleisson de Oliveira Moura.",
      lead: "Command-line tools, integrations and websites, with notes on how they work.",
      filterHeading: "Filter by label",
      allLabels: "All labels",
      clearLabels: "Clear labels",
      noResultsDescription: "No projects found for the selected labels.",
      resultsCount: "{count} of {total} projects",
      detailsComingSoonLabel: "Details coming soon",
      notFoundTitle: "Project not found",
      notFoundDescription: "Project not found for this locale.",
      linksHeading: "Links",
      typeHeading: "Type",
      stageHeading: "Stage",
      statusLabels: {
        active: "Active",
        archived: "Archived"
      },
      typeLabels: {
        product: "Product",
        "developer-tool": "Developer Tool",
        website: "Website",
        "systems-lab": "Systems Lab",
        game: "Game",
        experiment: "Experiment"
      },
      stageLabels: {
        live: "Live",
        "in-progress": "In progress",
        maintained: "Maintained",
        lab: "Lab",
        archived: "Archived"
      },
      linkLabels: {
        repo: "Repository",
        live: "Live",
        caseStudy: "Case Study",
        demo: "Demo",
        package: "Package"
      }
    },
    games: {
      metadataTitle: "Browser Games",
      metadataDescription:
        "Play Falling Blocks, Sudoku, and 4096 in your browser, with keyboard and touch controls, fullscreen play, and locally saved records.",
      lead: "Small games from my programming experiments. Pick a game and try it in your browser.",
      playLabel: "Play",
      wasmNote:
        "Playing requires JavaScript and WebAssembly. The rules and controls are available without them.",
      notFoundTitle: "Game not found",
      notFoundDescription: "Game not found for this locale.",
      statusLabels: {
        ready: "Ready",
        playing: "Playing",
        paused: "Paused",
        over: "Game over"
      },
      statsLabels: {
        score: "Score",
        bestScore: "Best score",
        level: "Level",
        lines: "Lines"
      },
      panelLabels: {
        hold: "Reserve",
        next: "Up next",
        controls: "Keyboard shortcuts",
        touch: "Game controls"
      },
      fullscreenLabels: { enter: "Fullscreen", exit: "Exit fullscreen" },
      overlay: {
        canvasLabel: "Falling Blocks board",
        readyHint: "Fill complete horizontal rows to clear them. Start when you are ready.",
        pausedHint: "Resume when you are ready. Your board is saved for this visit.",
        overHintTemplate: "Score {score} · Level {level}",
        startLabel: "Start",
        resumeLabel: "Resume",
        replayLabel: "Play again",
        loadErrorLabel:
          "The game could not load. Try again or check that your browser supports WebAssembly.",
        loadingLabel: "Loading game…",
        errorTitle: "Unable to load",
        retryLabel: "Try again"
      },
      actionLabels: {
        left: "← Left",
        right: "Right →",
        down: "↓ Lower",
        clockwise: "↻ Rotate",
        counterclockwise: "↺ Rotate",
        drop: "Drop",
        hold: "Reserve",
        pause: "Pause",
        restart: "Restart"
      },
      inputHint:
        "Use the touch buttons on your phone, or focus the board for keyboard shortcuts on your laptop. Fullscreen gives the game more room. Leaving the game pauses it.",
      bestScoreNote:
        "Your best score is saved only in this browser when local storage is available. Clearing site data removes it.",
      accessibilityNote:
        "This is a visual puzzle. The board does not have a screen-reader equivalent; the rules and controls are available as text.",
      rulesTitle: "How to play",
      aboutTitle: "About this game",
      rules: [
        "Fit six shapes of one to five cells into a 12×20 board. Move and rotate each falling piece; the shadow shows where it will land. Reserve a piece once per drop.",
        "Fill all 12 cells in a horizontal row to clear it. Incomplete rows stay on the board.",
        "After a clear, the rows above move down intact. Each cleared row earns 90 × level points.",
        "Lowering earns 1 point per cell; dropping earns 2. Every six cleared rows increases the level and speed. The game ends when a new piece cannot enter or a piece lands above the board."
      ],
      controls: [
        {
          key: "Enter",
          action: "Start / resume"
        },
        {
          key: "← / →",
          action: "Move"
        },
        {
          key: "↓",
          action: "Lower"
        },
        {
          key: "↑ / X",
          action: "Rotate clockwise"
        },
        {
          key: "Z",
          action: "Rotate counterclockwise"
        },
        {
          key: "Space",
          action: "Drop"
        },
        {
          key: "C",
          action: "Reserve"
        },
        {
          key: "P / Escape",
          action: "Pause / resume"
        },
        {
          key: "R",
          action: "Restart"
        }
      ],
      entries: {
        "falling-blocks": {
          title: "Falling Blocks",
          summary:
            "Fit six mixed-size shapes, complete horizontal rows, and keep the board from filling up.",
          description:
            "A falling-block puzzle built for this site. Rust handles the game rules in WebAssembly; a canvas draws the board. Each run stays in this tab, with no account, saved leaderboard, or game audio.",
          stack: ["Rust", "WebAssembly", "TypeScript", "Canvas 2D"]
        },
        sudoku: {
          title: "Sudoku",
          summary: sudokuEnUS.summary,
          description: sudokuEnUS.description,
          stack: ["Rust", "WebAssembly", "TypeScript", "HTML"]
        },
        "4096": {
          title: "4096",
          summary: merge4096EnUS.summary,
          description: merge4096EnUS.description,
          stack: ["Rust", "WebAssembly", "TypeScript", "HTML"]
        }
      }
    },
    blog: {
      metadataTitle: "Blog",
      metadataDescription:
        "Writing on backend engineering, cloud infrastructure, and scalable architecture.",
      lead: "Notes from production engineering work: reliability, infrastructure, distributed systems, and delivery strategy.",
      downloadPdfLabel: "Download article PDF",
      notFoundTitle: "Post not found",
      notFoundDescription: "Post not found for this locale."
    },
    resume: {
      metadataTitle: "Resume",
      metadataDescription: "Resume overview with direct PDF download and contact links.",
      summary:
        "Lead Software Engineer focused on distributed systems, cloud infrastructure, Kubernetes, observability, and AI-powered product delivery."
    },
    notFound: {
      metadataTitle: "404",
      metadataDescription: "Localized not found route."
    }
  },
  snippets: {
    readMoreAboutPrefix: "about",
    readingMinutesShort: "min"
  }
}
