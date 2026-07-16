import { Service } from './types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'data-engineering',
    title: 'Engenharia de Dados & ETL',
    shortDescription: 'Conectamos, limpamos e estruturamos seus fluxos de dados em tempo real com governança completa.',
    detailedDescription: 'Construímos arquiteturas modernas de dados (Data Lakes, Lakehouses e Data Warehouses) que coletam informações estruturadas e não estruturadas de múltiplos ERPs, CRMs, APIs e sistemas de terceiros. Transformamos dados brutos em informações prontas para consumo por ferramentas de BI e IA, com latência zero e compliance integral à LGPD.',
    category: 'data',
    icon: 'Database',
    benefits: [
      'Decisões 10x mais rápidas com dados em tempo real',
      'Eliminação completa de silos de informação',
      'Até 60% de economia com otimização de queries e storage'
    ],
    features: [
      'Pipelines automatizadas de extração, transformação e carga (ETL)',
      'Monitoramento ativo de qualidade e consistência dos dados',
      'Mascaramento automático de dados sensíveis (LGPD)',
      'Particionamento de Big Data e indexação otimizada'
    ],
    techStack: ['Python', 'Apache Airflow', 'AWS Glue', 'Snowflake', 'PostgreSQL', 'Docker'],
    complexityOptions: [
      { label: 'Essencial', factor: 1.0, description: 'Até 3 fontes de dados estruturadas, atualização diária.' },
      { label: 'Avançado', factor: 1.6, description: 'Até 8 fontes de dados variadas, pipelines em tempo real (Streaming).' },
      { label: 'Corporativo', factor: 2.5, description: 'Fontes ilimitadas, barramentos de mensageria, segurança multi-tenant.' }
    ]
  },
  {
    id: 'software-development',
    title: 'Desenvolvimento de Software sob Medida',
    shortDescription: 'Sistemas corporativos, SaaS e portais web escaláveis com arquitetura resiliente.',
    detailedDescription: 'Projetamos e desenvolvemos plataformas web e mobile modernas que resolvem gargalos operacionais específicos. Nossos softwares contam com arquitetura modular orientada a microsserviços, interfaces fluidas e alta performance, garantindo que sua aplicação cresça de forma estável e segura à medida que seu negócio escala.',
    category: 'software',
    icon: 'CodeXml',
    benefits: [
      'Código-fonte 100% proprietário e documentado',
      'UX/UI desenhada sob medida para seu fluxo operacional',
      'Flexibilidade total para integrações futuras sem barreiras'
    ],
    features: [
      'Backends RESTful ou GraphQL de alta performance',
      'Segurança de nível bancário com autenticação robusta (OAuth2/JWT)',
      'Design responsivo impecável focado no usuário final',
      'Integrações com gateways de pagamento, ERPs e redes sociais'
    ],
    techStack: ['TypeScript', 'React.js', 'Node.js', 'NestJS', 'PostgreSQL', 'Vite', 'Tailwind CSS'],
    complexityOptions: [
      { label: 'MVP / Protótipo', factor: 0.8, description: 'Funcionalidades centrais essenciais para validar o modelo de negócio.' },
      { label: 'Médio Porte', factor: 1.5, description: 'Sistemas corporativos internos com relatórios e múltiplos níveis de acesso.' },
      { label: 'Enterprise / SaaS', factor: 2.3, description: 'Plataforma comercial de alta disponibilidade com infraestrutura auto-escalável.' }
    ]
  },
  {
    id: 'business-intelligence',
    title: 'Business Intelligence & Dashboards',
    shortDescription: 'Painéis interativos consolidados que convertem dados complexos em decisões visuais imediatas.',
    detailedDescription: 'Centralizamos as métricas vitais da sua operação em painéis de BI executivos e operacionais. Integramos diretamente suas bases de vendas, financeiro, recursos humanos e marketing em visualizações de dados imersivas e em tempo real, permitindo identificar gargalos de receita e oportunidades em segundos.',
    category: 'bi',
    icon: 'TrendingUp',
    benefits: [
      'Visibilidade completa de ponta a ponta em uma única tela',
      'Geração de relatórios executivos automatizada via E-mail ou Slack',
      'Redução de 95% do tempo gasto preparando relatórios manuais'
    ],
    features: [
      'Indicadores de Performance (KPIs) customizados',
      'Filtros dinâmicos cruzados para análises multidimensionais',
      'Previsões de tendência com modelos de machine learning integrados',
      'Alertas automáticos para anomalias no faturamento ou operações'
    ],
    techStack: ['Power BI', 'Metabase', 'D3.js', 'React Charts', 'SQL Server', 'Python (Pandas)'],
    complexityOptions: [
      { label: 'Standard', factor: 0.9, description: 'Até 4 visões (dashboards), fontes de dados consolidadas.' },
      { label: 'Avançado', factor: 1.4, description: 'Até 10 visões integradas, forecast dinâmico, atualização automática.' },
      { label: 'Corporate Suite', factor: 2.2, description: 'Multi-departamentos, controle de acessos fino por usuário, relatórios móveis.' }
    ]
  },
  {
    id: 'cloud-devops',
    title: 'Consultoria Cloud & DevOps',
    shortDescription: 'Migração de sistemas, otimização de custos e governança de infraestrutura Cloud.',
    detailedDescription: 'Planejamos e executamos a jornada da sua infraestrutura para nuvem com zero downtime. Implementamos práticas avançadas de DevOps para automatizar compilações, testes e deploys, reduzindo drasticamente o tempo de entrega de novos recursos e blindando sua infraestrutura contra instabilidades e ataques virtuais.',
    category: 'consulting',
    icon: 'Cloud',
    benefits: [
      'Economia de até 40% em gastos com serviços de nuvem',
      'Infraestrutura como Código (IaC) para replicação instantânea',
      'Sistemas tolerantes a falhas e auto-recuperáveis'
    ],
    features: [
      'Migrações complexas de servidores on-premise para nuvem',
      'Criação de pipelines de CI/CD (Integração e Entrega Contínuas)',
      'Auditoria completa de segurança e vazamento de dados',
      'Configuração de Auto-scaling e balanceadores de carga avançados'
    ],
    techStack: ['AWS', 'Google Cloud', 'Terraform', 'Kubernetes', 'GitHub Actions', 'Docker'],
    complexityOptions: [
      { label: 'Otimização Essencial', factor: 1.0, description: 'Auditoria de custos e migração de servidores básicos para cloud.' },
      { label: 'DevOps & CI/CD', factor: 1.6, description: 'Automação de deploys, conteinerização de microsserviços.' },
      { label: 'High Availability', factor: 2.4, description: 'Arquiteturas Multi-region, Kubernetes corporativo, Disaster Recovery planejado.' }
    ]
  }
];

export const CLIENT_TESTIMONIALS = [
  {
    quote: "A GS Gestão de Dados transformou nossa operação. Reduzimos o tempo de conciliação financeira de 4 dias para menos de 5 minutos com a pipeline automatizada de ETL. Indispensável.",
    author: "Ricardo Mendes",
    role: "Diretor de TI, LogisCargo Brasil",
    metrics: "Tempo reduzido em 98%"
  },
  {
    quote: "O software customizado desenvolvido pela equipe da GS superou todas as expectativas. Uma interface extremamente limpa, rápida e que nossa equipe de vendas aprendeu a usar em um único dia.",
    author: "Patrícia Albuquerque",
    role: "CEO, Innova SaaS",
    metrics: "+45% Produtividade"
  },
  {
    quote: "Nossos novos dashboards de BI nos deram o controle total das margens de produto em tempo real. Identificamos duas linhas de prejuízo que passaram despercebidas por meses.",
    author: "Felipe S. Castanho",
    role: "CFO, VarejoMax",
    metrics: "3.2x ROI no primeiro trimestre"
  }
];

export const COMPANY_STATS = [
  { value: '50M+', label: 'Registros Processados/dia', desc: 'Pipelines seguras e otimizadas' },
  { value: '99.99%', label: 'Uptime das Aplicações', desc: 'Monitoramento contínuo proativo' },
  { value: '40%+', label: 'Economia em Nuvem', desc: 'Otimização ativa de infraestrutura' },
  { value: '150+', label: 'Projetos Entregues', desc: 'Clientes satisfeitos e escalando' }
];
