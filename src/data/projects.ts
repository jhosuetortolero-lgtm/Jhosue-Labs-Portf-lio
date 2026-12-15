import type { Project, ProjectCategory } from '../types/project';

/**
 * PROJETOS — fonte única de verdade.
 *
 * Para adicionar um projeto, copie um bloco e altere os campos.
 * - `image`: coloque o arquivo em `public/images/projects/`. Use `null` para
 *   cair no cartão gerado automaticamente (sem imagem quebrada).
 * - `status`: online | development | private
 * - `category`: WEB | SAAS | AI | AUTOMATION | CRM | API | MOBILE
 */
export const projects: Project[] = [
  {
    id: 'aivo',
    title: 'AIVO',
    category: 'SAAS',
    year: '2026',
    featured: true,
    status: 'online',
    technologies: ['Go', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'Tailwind CSS', 'Docker'],
    projectUrl: 'https://aivo.ia.br/',
    repositoryUrl: null,
    image: '/images/projects/aivo-640.webp',
    shortDescription: {
      'pt-BR':
        'CRM com IA para concessionárias e revendas de carros e motos, com atendimento pelo WhatsApp e Instagram, funil de vendas e gestão de estoque.',
      'en-US':
        'AI-powered CRM for car and motorcycle dealerships, with WhatsApp and Instagram messaging, a sales pipeline and inventory management.',
      es: 'CRM con IA para concesionarios de autos y motos, con atención por WhatsApp e Instagram, embudo de ventas y gestión de inventario.',
    },
    fullDescription: {
      'pt-BR':
        'O AIVO reúne atendimento, estoque, agenda de test-drives, simulação de financiamento e gestão financeira em um só painel. A IA responde com base no estoque da loja e encaminha a conversa para um vendedor quando necessário. Cada revenda tem uma conta isolada e pode personalizar a marca e usar domínio próprio.',
      'en-US':
        'AIVO brings customer conversations, inventory, test-drive scheduling, financing estimates and financial management into one dashboard. Its AI answers using the dealership’s inventory and hands conversations over to a salesperson when needed. Each dealership has an isolated account and can use its own branding and domain.',
      es: 'AIVO reúne atención al cliente, inventario, agenda de pruebas de manejo, simulación de financiación y gestión financiera en un solo panel. La IA responde según el inventario de la tienda y deriva la conversación a un vendedor cuando hace falta. Cada concesionario tiene una cuenta aislada y puede usar su propia marca y dominio.',
    },
    imageAlt: {
      'pt-BR': 'Tela de login da plataforma AIVO',
      'en-US': 'AIVO platform sign-in screen',
      es: 'Pantalla de inicio de sesión de la plataforma AIVO',
    },
  },
  {
    id: 'intellizap-ai',
    title: 'IntelliZap AI',
    category: 'AI',
    year: '2026',
    featured: true,
    status: 'online',
    technologies: [
      'Laravel',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Redis',
      'OpenAI',
      'Anthropic',
      'Evolution Go',
      'Stripe',
      'Docker',
    ],
    projectUrl: 'https://intellizap-ai.site/',
    repositoryUrl: null,
    image: '/images/projects/intellizap-ai-640.webp',
    shortDescription: {
      'pt-BR':
        'SaaS multi-tenant de funcionários de IA que atendem, agendam e vendem pelo WhatsApp 24/7, com painel, inbox da equipe e cobrança integrada.',
      'en-US':
        'Multi-tenant SaaS of AI employees that answer, book and sell over WhatsApp 24/7, with a dashboard, team inbox and built-in billing.',
      es: 'SaaS multi-tenant de empleados de IA que atienden, agendan y venden por WhatsApp 24/7, con panel, inbox del equipo y cobro integrado.',
    },
    fullDescription: {
      'pt-BR':
        'Plataforma B2B em produção que coloca uma equipe de agentes de IA (recepção, vendas, suporte e cobrança) no WhatsApp de clínicas, barbearias, escritórios e imobiliárias, com até seis números por empresa. Os agentes entendem texto e áudio, consultam a agenda integrada ao Google Agenda, marcam horários sem overbooking, transferem a conversa entre si e ficam em silêncio quando a equipe assume pelo inbox. Por trás, Laravel 13 com filas no Horizon, isolamento entre empresas por Row-Level Security no PostgreSQL, segredos cifrados com XChaCha20, débito atômico da cota de tokens, roteador OpenAI ⇄ Anthropic com circuit breaker e assinaturas por cartão (Stripe) ou USDT com webhooks idempotentes. Painel em React 19 e TypeScript, em português, inglês e espanhol.',
      'en-US':
        'B2B platform in production that puts a team of AI agents (reception, sales, support and collections) on the WhatsApp of clinics, barbershops, firms and real estate agencies, with up to six numbers per business. The agents understand text and voice messages, check a schedule synced with Google Calendar, book appointments without double booking, hand conversations off to each other and stay silent when the team takes over from the inbox. Under the hood: Laravel 13 with Horizon queues, tenant isolation through PostgreSQL Row-Level Security, secrets encrypted with XChaCha20, atomic token quota charging, an OpenAI ⇄ Anthropic router with a circuit breaker, and card (Stripe) or USDT subscriptions backed by idempotent webhooks. Dashboard in React 19 and TypeScript, in Portuguese, English and Spanish.',
      es: 'Plataforma B2B en producción que pone un equipo de agentes de IA (recepción, ventas, soporte y cobranza) en el WhatsApp de clínicas, barberías, despachos e inmobiliarias, con hasta seis números por empresa. Los agentes entienden texto y audio, consultan la agenda sincronizada con Google Calendar, reservan citas sin sobreagendar, se transfieren la conversación entre sí y guardan silencio cuando el equipo toma el control desde el inbox. Por detrás, Laravel 13 con colas en Horizon, aislamiento entre empresas mediante Row-Level Security en PostgreSQL, secretos cifrados con XChaCha20, débito atómico de la cuota de tokens, un enrutador OpenAI ⇄ Anthropic con circuit breaker y suscripciones con tarjeta (Stripe) o USDT respaldadas por webhooks idempotentes. Panel en React 19 y TypeScript, en portugués, inglés y español.',
    },
    imageAlt: {
      'pt-BR':
        'Página inicial do IntelliZap AI com o título “Nenhum cliente esperando. Nenhuma venda perdida.”',
      'en-US':
        'IntelliZap AI home page with the headline “Nenhum cliente esperando. Nenhuma venda perdida.”',
      es: 'Página de inicio de IntelliZap AI con el titular “Nenhum cliente esperando. Nenhuma venda perdida.”',
    },
  },
  {
    id: 'inovar-sertao',
    title: 'Inovar Sertão',
    category: 'WEB',
    year: '2025',
    featured: true,
    status: 'online',
    technologies: ['Astro', 'TypeScript', 'CSS', 'Cloudflare'],
    projectUrl: 'https://inovarsertao.com.br/',
    repositoryUrl: null,
    image: '/images/projects/inovar-sertao-640.webp',
    shortDescription: {
      'pt-BR':
        'Marketplace regional de materiais de construção que conecta clientes a depósitos parceiros e facilita pedidos pelo WhatsApp.',
      'en-US':
        'Regional building materials marketplace that connects customers with partner stores and streamlines orders through WhatsApp.',
      es: 'Marketplace regional de materiales de construcción que conecta clientes con tiendas asociadas y facilita pedidos por WhatsApp.',
    },
    fullDescription: {
      'pt-BR':
        'Marketplace de materiais de construção criado para exibir preços da região, localizar depósitos parceiros, calcular materiais e acompanhar pedidos até a entrega na obra.',
      'en-US':
        'Building materials marketplace designed to show regional prices, locate partner stores, calculate materials and track orders through delivery to the job site.',
      es: 'Marketplace de materiales de construcción diseñado para mostrar precios regionales, localizar tiendas asociadas, calcular materiales y seguir pedidos hasta la entrega en la obra.',
    },
    imageAlt: {
      'pt-BR': 'Página inicial do marketplace de materiais de construção Inovar Sertão',
      'en-US': 'Inovar Sertão building materials marketplace home page',
      es: 'Página de inicio del marketplace de materiales de construcción Inovar Sertão',
    },
  },
  {
    id: 'visium-system',
    title: 'Visium System',
    category: 'SAAS',
    year: '2025',
    featured: true,
    status: 'online',
    technologies: ['Golang', 'Fiber', 'PostgreSQL', 'Redis', 'React', 'Docker'],
    projectUrl: 'https://www.visiumsystem.com.br/',
    repositoryUrl: null,
    image: '/images/projects/visium-system-640.webp',
    shortDescription: {
      'pt-BR':
        'Sistema de gestão para óticas que integra vendas, estoque, ordens de serviço, laboratório, CRM e financeiro.',
      'en-US':
        'Optical store management system integrating sales, inventory, work orders, laboratory, CRM and finance.',
      es: 'Sistema de gestión para ópticas que integra ventas, inventario, órdenes de servicio, laboratorio, CRM y finanzas.',
    },
    fullDescription: {
      'pt-BR':
        'Plataforma SaaS criada para centralizar a operação de óticas, do balcão ao caixa, com vendas, clientes, estoque, laboratório, ordens de serviço e gestão financeira em tempo real.',
      'en-US':
        'SaaS platform designed to centralize optical store operations from the counter to checkout, with real-time sales, customers, inventory, laboratory, work orders and financial management.',
      es: 'Plataforma SaaS creada para centralizar la operación de ópticas, desde el mostrador hasta la caja, con ventas, clientes, inventario, laboratorio, órdenes de servicio y gestión financiera en tiempo real.',
    },
    imageAlt: {
      'pt-BR': 'Página do Visium System com painel de gestão para óticas',
      'en-US': 'Visium System page featuring an optical store management dashboard',
      es: 'Página de Visium System con panel de gestión para ópticas',
    },
  },
  {
    id: 'hub-rmc-engenharia',
    title: 'Hub RMC',
    category: 'SAAS',
    year: '2026',
    featured: true,
    status: 'online',
    technologies: [
      'Next.js',
      'TypeScript',
      'NestJS',
      'PostgreSQL',
      'Redis',
      'Prisma',
      'Docker',
    ],
    projectUrl: 'https://rmcconstrucoes.com/',
    repositoryUrl: 'https://github.com/jhosuetortolero-lgtm/hub-rmc-engenharia',
    image: '/images/projects/hub-rmc-engenharia-640.webp',
    shortDescription: {
      'pt-BR':
        'Plataforma SaaS que centraliza finanças, obras, orçamentos, CRM e automações para empresas de engenharia e construção.',
      'en-US':
        'SaaS platform that centralizes finance, projects, budgets, CRM and automation for engineering and construction companies.',
      es: 'Plataforma SaaS que centraliza finanzas, obras, presupuestos, CRM y automatizaciones para empresas de ingeniería y construcción.',
    },
    fullDescription: {
      'pt-BR':
        'O Hub RMC reúne gestão financeira, planejamento e execução de obras, compras, propostas, CRM, portais e automações em uma arquitetura multi-tenant, com integrações de WhatsApp, OCR e inteligência artificial.',
      'en-US':
        'Hub RMC brings together financial management, construction planning and execution, procurement, proposals, CRM, portals and automation in a multi-tenant architecture with WhatsApp, OCR and artificial intelligence integrations.',
      es: 'Hub RMC reúne gestión financiera, planificación y ejecución de obras, compras, propuestas, CRM, portales y automatizaciones en una arquitectura multi-tenant con integraciones de WhatsApp, OCR e inteligencia artificial.',
    },
    imageAlt: {
      'pt-BR': 'Painel de orçamento analítico do Hub RMC',
      'en-US': 'Hub RMC analytical budgeting dashboard',
      es: 'Panel de presupuesto analítico de Hub RMC',
    },
  },
  {
    id: 'saas-barbearia',
    title: 'SaaS para Barbearia',
    category: 'SAAS',
    year: '2025',
    featured: true,
    status: 'online',
    technologies: [
      'Next.js',
      'TypeScript',
      'PostgreSQL',
      'Prisma',
      'Stripe',
      'OpenAI',
    ],
    projectUrl: 'https://jhosuetortolero-lgtm.github.io/Saas-para-Barbearia/',
    repositoryUrl: 'https://github.com/jhosuetortolero-lgtm/Saas-para-Barbearia',
    image: '/images/projects/saas-barbearia-640.webp',
    shortDescription: {
      'pt-BR':
        'Plataforma de agendamentos para barbearias com busca de serviços, reservas, pagamentos e assistente virtual com IA.',
      'en-US':
        'Barbershop booking platform with service discovery, reservations, payments and an AI-powered virtual assistant.',
      es: 'Plataforma de reservas para barberías con búsqueda de servicios, pagos y asistente virtual con IA.',
    },
    fullDescription: {
      'pt-BR':
        'SaaS full stack criado para conectar clientes e barbearias, reunindo catálogo de serviços, horários disponíveis, gestão de reservas, pagamentos via Stripe e um assistente de IA para apoiar o agendamento.',
      'en-US':
        'Full-stack SaaS built to connect customers and barbershops through a service catalog, available time slots, booking management, Stripe payments and an AI assistant that helps schedule appointments.',
      es: 'SaaS full stack creado para conectar clientes y barberías mediante un catálogo de servicios, horarios disponibles, gestión de reservas, pagos con Stripe y un asistente de IA para facilitar las citas.',
    },
    imageAlt: {
      'pt-BR': 'Tela inicial do SaaS para Barbearia com busca, categorias e agendamento',
      'en-US': 'SaaS for Barbershops home screen with search, categories and booking',
      es: 'Pantalla inicial del SaaS para Barberías con búsqueda, categorías y reservas',
    },
  },
  {
    id: 'saas-ecommerce-bewear',
    title: 'Saas de E-commerce Bewear',
    category: 'SAAS',
    year: '2025',
    featured: true,
    status: 'online',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Drizzle ORM',
      'Better Auth',
      'Stripe',
      'Tailwind CSS',
    ],
    projectUrl: 'https://jhosuetortolero-lgtm.github.io/Saas-ecomerce-bewear/',
    repositoryUrl: 'https://github.com/jhosuetortolero-lgtm/Saas-ecomerce-bewear',
    image: '/images/projects/saas-ecommerce-bewear-640.webp',
    shortDescription: {
      'pt-BR':
        'E-commerce de moda full stack com catálogo por variantes, carrinho, endereços de entrega, checkout no Stripe e histórico de pedidos.',
      'en-US':
        'Full-stack fashion e-commerce with variant-based catalog, cart, shipping addresses, Stripe checkout and order history.',
      es: 'E-commerce de moda full stack con catálogo por variantes, carrito, direcciones de entrega, checkout con Stripe e historial de pedidos.',
    },
    fullDescription: {
      'pt-BR':
        'Loja de roupas e acessórios construída com o App Router do Next.js 15 e React 19. A escrita de dados passa por Server Actions, o estado de servidor no cliente é sincronizado com TanStack Query, a autenticação usa Better Auth com sessão em banco e o pagamento acontece no Stripe Checkout, confirmado por webhook.',
      'en-US':
        'Clothing and accessories store built with the Next.js 15 App Router and React 19. Data writes go through Server Actions, client-side server state is synchronized with TanStack Query, authentication runs on Better Auth with database-backed sessions and payment happens in Stripe Checkout, confirmed by webhook.',
      es: 'Tienda de ropa y accesorios construida con el App Router de Next.js 15 y React 19. La escritura de datos pasa por Server Actions, el estado de servidor en el cliente se sincroniza con TanStack Query, la autenticación usa Better Auth con sesión en base de datos y el pago ocurre en Stripe Checkout, confirmado por webhook.',
    },
    imageAlt: {
      'pt-BR': 'Página inicial do e-commerce BEWEAR com o banner “Leve uma vida com estilo”',
      'en-US': 'BEWEAR e-commerce home page with the “Leve uma vida com estilo” banner',
      es: 'Página de inicio del e-commerce BEWEAR con el banner “Leve uma vida com estilo”',
    },
  },
  {
    id: 'saas-doutor-agenda',
    title: 'SaaS Doutor Agenda',
    category: 'SAAS',
    year: '2025',
    featured: true,
    status: 'online',
    technologies: ['Next.js', 'TypeScript', 'Drizzle ORM', 'PostgreSQL', 'Better Auth', 'Stripe'],
    projectUrl: 'https://jhosuetortolero-lgtm.github.io/Saas-Doutor-agenda/',
    repositoryUrl: 'https://github.com/jhosuetortolero-lgtm/Saas-Doutor-agenda',
    image: '/images/projects/saas-doutor-agenda-640.webp',
    shortDescription: {
      'pt-BR':
        'SaaS de gestão para clínicas com médicos, pacientes, agendamentos, dashboard de faturamento e assinaturas.',
      'en-US':
        'Clinic management SaaS with doctors, patients, appointments, revenue dashboard and subscriptions.',
      es: 'SaaS de gestión para clínicas con médicos, pacientes, citas, panel de facturación y suscripciones.',
    },
    fullDescription: {
      'pt-BR':
        'Plataforma SaaS que centraliza a operação de clínicas e consultórios: cadastro de médicos com especialidade, horários e valor da consulta, gestão de pacientes, agendamentos com validação de disponibilidade, dashboard de faturamento e métricas, autenticação com Better Auth e planos de assinatura via Stripe.',
      'en-US':
        'SaaS platform that centralizes clinic and practice operations: doctor profiles with specialty, working hours and consultation fee, patient management, appointments with availability validation, a revenue and metrics dashboard, Better Auth authentication and Stripe subscription plans.',
      es: 'Plataforma SaaS que centraliza la operación de clínicas y consultorios: registro de médicos con especialidad, horarios y valor de la consulta, gestión de pacientes, citas con validación de disponibilidad, panel de facturación y métricas, autenticación con Better Auth y planes de suscripción vía Stripe.',
    },
    imageAlt: {
      'pt-BR': 'Página do SaaS Doutor Agenda com o painel de gestão da clínica',
      'en-US': 'SaaS Doutor Agenda page showing the clinic management dashboard',
      es: 'Página del SaaS Doutor Agenda con el panel de gestión de la clínica',
    },
  },
  {
    id: 'totem-self-checkout-mcdonalds',
    title: 'Totem Self-Checkout McDonald’s',
    category: 'WEB',
    year: '2025',
    featured: false,
    status: 'online',
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
    projectUrl: 'https://jhosuetortolero-lgtm.github.io/self-checkout-toten-clone-mcdonalds/',
    repositoryUrl: 'https://github.com/jhosuetortolero-lgtm/self-checkout-toten-clone-mcdonalds',
    image: '/images/projects/totem-self-checkout-mcdonalds-640.webp',
    shortDescription: {
      'pt-BR':
        'Clone do totem de autoatendimento do McDonald’s: cardápio por categorias, carrinho em tempo real e pedido finalizado com pagamento.',
      'en-US':
        'Clone of the McDonald’s self-checkout kiosk: category-based menu, real-time cart and order checkout with payment.',
      es: 'Clon del tótem de autoservicio de McDonald’s: menú por categorías, carrito en tiempo real y pedido finalizado con pago.',
    },
    fullDescription: {
      'pt-BR':
        'Aplicação full stack que reproduz o fluxo dos totens de autoatendimento das lojas físicas: escolha entre comer no local ou levar, cardápio por categorias com foto, preço e ingredientes, carrinho com total em tempo real, finalização do pedido com nome e CPF, pagamento via Stripe e consulta do histórico de pedidos.',
      'en-US':
        'Full-stack application that reproduces the in-store self-checkout kiosk flow: dine-in or takeaway selection, a category-based menu with photos, prices and ingredients, a real-time cart total, order checkout with customer details, Stripe payment and order history lookup.',
      es: 'Aplicación full stack que reproduce el flujo de los tótems de autoservicio de las tiendas físicas: elección entre comer en el local o llevar, menú por categorías con foto, precio e ingredientes, carrito con total en tiempo real, finalización del pedido con los datos del cliente, pago vía Stripe y consulta del historial de pedidos.',
    },
    imageAlt: {
      'pt-BR': 'Página do totem de autoatendimento clone do McDonald’s',
      'en-US': 'McDonald’s self-checkout kiosk clone project page',
      es: 'Página del tótem de autoservicio clon de McDonald’s',
    },
  },
  {
    id: 'landing-gta-vi',
    title: 'Landing Page Clone Site GTA VI',
    category: 'WEB',
    year: '2026',
    featured: false,
    status: 'online',
    technologies: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    projectUrl: 'https://jhosuetortolero-lgtm.github.io/curso-clone-site-gta-vi-dev-em-dobro/',
    repositoryUrl: 'https://github.com/jhosuetortolero-lgtm/curso-clone-site-gta-vi-dev-em-dobro',
    image: '/images/projects/landing-gta-vi-640.webp',
    shortDescription: {
      'pt-BR':
        'Recriação da página de divulgação de GTA VI, feita como exercício de curso, com animações amarradas à rolagem.',
      'en-US':
        'Recreation of the GTA VI promo page, built as a course exercise, with scroll-driven animations.',
      es: 'Recreación de la página promocional de GTA VI, hecha como ejercicio de curso, con animaciones ligadas al scroll.',
    },
    fullDescription: {
      'pt-BR':
        'Clone da landing page oficial de GTA VI escrito em HTML, CSS e JavaScript puro, sem framework. Reproduz o mosaico da arte promocional, a seção de história, o trailer e o rodapé, com as animações presas à rolagem pelo GSAP ScrollTrigger. Exercício do curso Dev em Dobro, publicado no GitHub Pages.',
      'en-US':
        'Clone of the official GTA VI landing page written in plain HTML, CSS and JavaScript, with no framework. It reproduces the promo art mosaic, the story section, the trailer and the footer, with animations tied to scrolling through GSAP ScrollTrigger. A Dev em Dobro course exercise, published on GitHub Pages.',
      es: 'Clon de la landing page oficial de GTA VI escrito en HTML, CSS y JavaScript puro, sin framework. Reproduce el mosaico del arte promocional, la sección de historia, el trailer y el pie de página, con animaciones ligadas al scroll mediante GSAP ScrollTrigger. Ejercicio del curso Dev em Dobro, publicado en GitHub Pages.',
    },
    imageAlt: {
      'pt-BR':
        'Topo da landing page de GTA VI com o mosaico da arte promocional e a data de lançamento',
      'en-US': 'Top of the GTA VI landing page with the promo art mosaic and the release date',
      es: 'Parte superior de la landing page de GTA VI con el mosaico del arte promocional y la fecha de lanzamiento',
    },
  },
];


const usedCategories = new Set<ProjectCategory>(projects.map((project) => project.category));

/** Ordem fixa dos filtros; só aparecem os que têm projeto. */
const filterOrder: ProjectCategory[] = [
  'WEB',
  'SAAS',
  'AI',
  'AUTOMATION',
  'CRM',
  'API',
  'MOBILE',
];

export const projectFilters: ProjectCategory[] = [
  'ALL',
  ...filterOrder.filter((category) => usedCategories.has(category)),
];

export const featuredProjects = projects.filter((project) => project.featured);
