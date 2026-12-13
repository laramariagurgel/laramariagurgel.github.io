// Estrutura de cada estudo de caso (Portfolio 101):
// 1. PROBLEMA   -> challenge (pergunta) + contexto (conflito / lacuna)
// 2. PROCESSO   -> processo[] (evolução do raciocínio) + overview (a solução)
// 3. RESULTADOS -> resultados.metricas[], resultados.antesDepois[], resultados.entregues[]
// Campos marcados com "TODO" são lugares onde você deve trocar por dados reais.

export const projectData = [
  {
    id: 'stellaris-site',
    title: 'Stellaris: Conectando Produtores, Público e Parceiros em uma Plataforma Digital',
    category: 'Product Design & Web Development',
    resume: 'Plataforma digital para a Stellaris, empresa de eventos voltada ao público jovem e universitário de Quixadá-CE.',
    role: 'Product Designer, Product Owner (PO), Designer UX/UI, Desenvolvedora',
    tags: ['Figma', 'React', 'TypeScript', 'Node.js', 'Firebase', 'Prototipação', 'UX/UI', 'User Research', 'Design Thinking', 'HTML/CSS', 'Git/GitHub', 'Requisitos de Software'],
    cover: 'https://mir-s3-cdn-cf.behance.net/projects/original/00f124241737957.Y3JvcCwxMzgwLDEwODAsMjcwLDA.png',
    linkSite: 'https://stellaris-site.vercel.app/',
    linkFigma: 'https://www.figma.com/proto/tHIApdVMWrhwuxbF88sDtY/prototipo---P3?node-id=2-2&p=f&t=POsnLGTljACAMi7s-1&scaling=min-zoom&content-scaling=fixed&page-id=0%253A1&starting-point-node-id=2%253A2',
    linkGithub: 'https://github.com/bbeamedeiros/StellarisSite',

    // 1. PROBLEMA
    challenge: 'Como centralizar os serviços da Stellaris em um único ambiente que transmita confiança a patrocinadores sem perder o tom vibrante que o público jovem espera?',
    contexto: 'A Stellaris já tinha público engajado nos eventos, mas seus serviços, vendas e contatos de parceria estavam espalhados, sem um canal oficial. Para patrocinadores, isso passava pouca credibilidade; para o público, tornava a compra de ingressos menos direta. Essa lacuna entre a energia da marca e a sua imagem profissional era o que o projeto precisava fechar.',

    // 2. PROCESSO
    processo: [
      {
        titulo: 'Entender quem usa',
        descricao: 'Pesquisa com o público e mapeamento de três perfis: cliente, empresa parceira e equipe Stellaris. Cada um tinha um objetivo diferente, então a plataforma precisava servir aos três.'
      },
      {
        titulo: 'Priorizar o simples',
        descricao: 'Em vez de construir um sistema de vendas completo, optei por WhatsApp para ingressos e Google Forms para parcerias e pedidos. Isso entregou valor rápido, sem complexidade técnica excessiva.'
      },
      {
        titulo: 'Construir a identidade',
        descricao: 'Criei um design system consistente no Figma, equilibrando a linguagem jovem da marca com a seriedade que patrocinadores esperam.'
      },
      {
        titulo: 'Validar e desenvolver',
        descricao: 'Prototipei, validei com os stakeholders e implementei em React, TypeScript e Firebase, ajustando as telas a cada rodada de feedback.'
      }
    ],
    overview: 'Uma plataforma web que reúne divulgação de serviços, venda de ingressos, captação de parceiros e histórico de eventos em um só lugar, com identidade visual alinhada ao tom jovem da marca.',

    // 3. RESULTADOS
    resultados: {
      metricas: [
        { valor: '55%', rotulo: 'meta de aumento na confiabilidade do público', nota: 'Meta definida no projeto' },
        { valor: '3', rotulo: 'perfis de usuário atendidos em uma só plataforma' }
      ],
      antesDepois: [
        {
          antes: 'Serviços e contatos espalhados, sem canal oficial',
          depois: 'Um site que concentra eventos, ingressos, produtos e parcerias',
          importa: 'Patrocinadores e público encontram tudo no mesmo lugar, o que reforça a credibilidade da marca.'
        },
        {
          antes: 'Compra de ingressos e contato com a produção de forma informal',
          depois: 'Fluxo direto via WhatsApp e formulário dedicado',
          importa: 'Menos etapas até a compra e mais facilidade para uma empresa propor patrocínio.'
        }
      ],
      entregues: [
        'Canal oficial da marca com seção institucional',
        'Vitrine digital de eventos passados e próximos',
        'Módulo de feedback pós-evento'
      ]
    },
    aprendizados: [
      { titulo: 'Validação Contínua', descricao: 'Essencial para alinhar expectativas entre os stakeholders e a equipe de desenvolvimento.' },
      { titulo: 'Simplicidade Eficiente', descricao: 'WhatsApp e Google Forms entregaram valor rápido sem complexidade técnica excessiva.' },
      { titulo: 'Design System Consistente', descricao: 'Transmitiu profissionalismo e credibilidade para a marca perante patrocinadores.' },
      { titulo: 'Trabalho em Equipe', descricao: 'A colaboração multidisciplinar gerou um resultado superior à soma das partes.' }
    ],

    objetivo: 'Criar uma plataforma web para a Stellaris centralizar apresentação, vendas e parcerias, aumentando a confiança do público e o número de contatos e parcerias para os próximos eventos.',
    usuarios: [
      { nome: 'Cliente / Público', descricao: 'Navegar pela agenda de eventos, comprar ingressos, adquirir produtos e avaliar experiências.' },
      { nome: 'Empresa Parceira', descricao: 'Conhecer a marca, avaliar o alcance dos eventos e submeter propostas de patrocínio.' },
      { nome: 'Equipe Stellaris', descricao: 'Gerenciar catálogo de eventos, produtos, parceiros e métricas de satisfação.' }
    ],
    requisitosFuncionais: [
      'Redirecionamento para formulários de parceria (Google Forms)',
      'Integração com WhatsApp para compra direta de ingressos',
      'Fluxo de checkout e pedidos de produtos via formulário dedicado',
      'Módulo de feedback e avaliação pós-evento',
      'Exibição do catálogo de eventos passados e próximos lançamentos',
      'Seção institucional com história, equipe e contatos da marca'
    ],
    requisitosNaoFuncionais: [
      'Interface amigável, intuitiva e acessível',
      'Disponibilidade mínima do sistema de 95%',
      'Conformidade com a LGPD no tratamento de dados de contato'
    ],
    equipe: ['Ana Beatriz Benevinuto', 'Lara Maria Gurgel', 'Natan Henrique', 'Yasmin Maiara'],
    autor: 'Lara Maria Gurgel Medeiros'
  },

  {
    id: 'prevela-app',
    title: 'Prevela: Comunidade de Avaliações Autênticas para Produtos de Maquiagem',
    category: 'Product Design & Mobile App',
    resume: 'Aplicativo mobile para consultar e publicar avaliações reais de maquiagem antes da compra.',
    role: 'Product Designer, Product Owner (PO), UX Researcher, Designer UX/UI',
    tags: ['Figma', 'React Native', 'Firebase', 'Cloudinary', 'UX Research', 'Entrevistas com Usuários', 'Design Thinking', 'MVP Prioritizer Canvas', 'Growth Hacking', 'Prototipação', 'UX/UI', 'Requisitos de Software'],
    cover: 'https://res.cloudinary.com/mwshocat/image/upload/v1786994857/iMac.png',
    linkFigma: 'https://www.figma.com/proto/MykbE5wBL0WbUEoxNUk8mh/PREVELA?node-id=88-73&p=f&t=JZTscnihcE9HaNUI-1&scaling=scale-down&content-scaling=fixed&page-id=56%3A26&starting-point-node-id=88%3A73&show-proto-sidebar=1',
    linkGithub: 'https://github.com/laralara1116/prevela-reactnative-expo',

    challenge: 'Como criar um ambiente seguro em que consumidoras de maquiagem encontrem avaliações genuínas antes de comprar, reduzindo a frustração com produtos que não atendem às expectativas?',
    contexto: 'Quem compra maquiagem online costuma desconfiar das avaliações: boa parte delas é promocional. Nas entrevistas, apenas 13,3% dos participantes acharam fácil encontrar avaliações confiáveis. Ao mesmo tempo, 86,7% preferiam a opinião de usuários comuns. Existia demanda por um espaço de confiança, mas nenhum lugar que a atendesse.',

    previewFormat: 'mobile',

    processo: [
      {
        titulo: 'Validar o problema',
        descricao: 'Entrevistei consumidoras reais para confirmar se a desconfiança em avaliações era uma dor concreta. Os números das entrevistas confirmaram que sim.'
      },
      {
        titulo: 'Priorizar o MVP',
        descricao: 'Usei o MVP Prioritizer Canvas para separar o que era essencial (busca, avaliação, listas) do que podia esperar, ponderando viabilidade e impacto percebido.'
      },
      {
        titulo: 'Desenhar os fluxos',
        descricao: 'Defini cadastro, busca, avaliação e listas de produtos, com linguagem informal e acolhedora e no máximo três cliques até qualquer funcionalidade principal.'
      },
      {
        titulo: 'Planejar o crescimento',
        descricao: 'Montei uma estratégia de Growth Hacking cobrindo aquisição, ativação, retenção, receita e recomendação, pensando em engajamento de longo prazo desde o início.'
      },
      {
        titulo: 'Iterar em sprints',
        descricao: 'Organizei o desenvolvimento em sprints com validação contínua junto aos usuários.'
      }
    ],
    overview: 'Um aplicativo colaborativo e anônimo de avaliações de maquiagem do mercado nacional, em que consumidoras comuns publicam e consultam experiências reais de uso.',

    resultados: {
      metricas: [
        { valor: '13,3%', rotulo: 'achavam fácil encontrar avaliações confiáveis', nota: 'Pesquisa com usuárias (problema)' },
        { valor: '86,7%', rotulo: 'preferem avaliações de usuários comuns', nota: 'Pesquisa com usuárias (direção do produto)' }
      ],
      antesDepois: [
        {
          antes: 'Avaliações misturadas a conteúdo promocional',
          depois: 'Comunidade de avaliações anônimas e transparentes',
          importa: 'A confiança passa a ser o diferencial do produto, não um detalhe.'
        },
        {
          antes: 'Funcionalidades escolhidas por intuição',
          depois: 'MVP priorizado com base em dados das entrevistas',
          importa: 'A equipe construiu primeiro o que mais resolvia a dor das usuárias.'
        }
      ],
      entregues: [
        'Validação do problema com usuárias reais',
        'MVP Prioritizer Canvas com priorização baseada em dados',
        'Fluxos de cadastro, busca, avaliação e listas',
        'Estratégia de Growth Hacking completa',
        'Cronograma de desenvolvimento em sprints'
      ]
    },
    aprendizados: [
      { titulo: 'Pesquisa como Base de Decisão', descricao: 'Os dados das entrevistas direcionaram a priorização das funcionalidades do MVP.' },
      { titulo: 'Confiança como Diferencial', descricao: 'A preferência por usuários comuns reforçou transparência e autenticidade como pilares do produto.' },
      { titulo: 'Priorização Orientada a Dados', descricao: 'O Canvas ajudou a separar funcionalidades essenciais das secundárias.' },
      { titulo: 'Growth Hacking Aplicado a Comunidades', descricao: 'Pensar o funil completo desde o início ajudou a projetar um produto voltado à retenção.' }
    ],

    objetivo: 'Criar uma plataforma mobile de avaliações de maquiagem colaborativa, anônima e transparente, para decisões de compra mais conscientes.',
    usuarios: [
      { nome: 'Consumidora de Maquiagem', descricao: 'Mulheres entre 18 e 24 anos, ativas nas redes sociais, que buscam avaliações confiáveis antes de comprar.' },
      { nome: 'Usuário Avaliador', descricao: 'Consumidor que já possui o produto e quer compartilhar sua experiência real de uso.' }
    ],
    requisitosFuncionais: [
      '[RF001] Ferramenta de busca intuitiva e eficiente para encontrar produtos rapidamente',
      '[RF002] Lista de desejos funcional e acessível para salvar produtos de interesse',
      '[RF003] Categorização de produtos como favoritos, recomendados ou reprovados no perfil',
      '[RF004] Adição de produtos ao perfil de acordo com as categorias criadas pelo usuário',
      '[RF005] Exibição das informações mais importantes dos produtos em destaque nas avaliações'
    ],
    requisitosNaoFuncionais: [
      '[RNF001] Interface simples, fluida e atrativa, com linguagem informal e acolhedora',
      '[RNF002] Padrões consistentes de design, alinhados a boas práticas de UX/UI',
      '[RNF003] Criptografia das senhas dos usuários',
      '[RNF004] Carregamento de páginas e listas inferior a 3 segundos',
      '[RNF005] No máximo três cliques até qualquer funcionalidade principal',
      '[RNF006] Transparência e segurança nas avaliações de cada produto'
    ],
    equipe: ['Lara Maria Gurgel Medeiros', 'Yasmin Maiara Almeida'],
    autor: 'Lara Maria Gurgel Medeiros'
  },

  {
    id: 'portal-de-servicos-ufc',
    title: 'Portal de Serviços da Universidade Federal do Ceará: Simplificando a Navegação e Administração de Serviços da Ouvidoria',
    category: 'Product Design & Web Development & IA/AI',
    resume: 'Portal web que substitui a Carta de Serviços em PDF da UFC por uma busca digital simples e acessível.',
    role: 'Product Designer, Product Owner (PO), UX Researcher, Designer UX/UI, Estagiária',
    tags: ['Figma', 'UX Research', 'Entrevistas com Usuários', 'Double Diamond', 'MVP Prioritizer Canvas', 'Prototipação', 'UX/UI', 'React', 'TypeScript', 'Tailwind CSS', 'Acessibilidade (WCAG/VLibras)', 'IA/AI', 'Card Sorting', 'Metodologias Ágeis', 'Requisitos de Software'],
    cover: 'https://res.cloudinary.com/mwshocat/image/upload/v1786993129/MacBook_Air_-_1.jpg',
    linkSite: 'https://portal-de-servicos-ufc.figma.site',

    challenge: 'Como transformar a Carta de Serviços da UFC, um PDF estático de 448 páginas, em um portal acessível, intuitivo e com gestão descentralizada pelos setores?',
    contexto: 'Estudantes, servidores e cidadãos precisavam encontrar procedimentos, documentos e prazos dentro de um documento extenso e difícil de pesquisar. Ao mesmo tempo, manter as informações atualizadas dependia da Ouvidoria, o que criava um gargalo. O problema tinha dois lados: quem consulta e quem mantém o conteúdo.',

    processo: [
      {
        titulo: 'Analisar o formato atual',
        descricao: 'O estudo da Carta em PDF mostrou que a busca manual em documentos densos era inviável. Isso levou à decisão de organizar a navegação por categorias e busca rápida.'
      },
      {
        titulo: 'Estruturar a informação',
        descricao: 'Com Card Sorting e entrevistas, reorganizei os serviços em 14 categorias e 4 públicos-alvo: servidor, estudante, cidadão externo e instituições.'
      },
      {
        titulo: 'Resolver a atualização',
        descricao: 'Desenhei um fluxo em que cada setor cadastra e edita seus serviços, e a Ouvidoria revisa e aprova. A gestão fica descentralizada, mas com moderação.'
      },
      {
        titulo: 'Projetar para todos',
        descricao: 'Incluí alto contraste, ajuste de fonte, navegação por teclado e suporte a VLibras desde o protótipo, seguindo diretrizes WCAG.'
      },
      {
        titulo: 'Prototipar e construir',
        descricao: 'Validei o protótipo no Figma e desenvolvi o front-end em React, TypeScript e Tailwind, com especificação de requisitos (ERS v1.0) entregue à Ouvidoria.'
      }
    ],
    overview: 'Um sistema web que permite à comunidade acadêmica e à sociedade consultar serviços por público e categoria, com painel administrativo para que os setores mantenham suas informações atualizadas.',

    resultados: {
      metricas: [
        { valor: '448 → 1', rotulo: 'de um PDF de 448 páginas para uma busca digital' },
        { valor: '96%', rotulo: 'menos complexidade na busca de serviços' },
        { valor: '14 + 4', rotulo: 'categorias e públicos-alvo para navegar' }
      ],
      antesDepois: [
        {
          antes: 'Consulta em PDF de 448 páginas',
          depois: 'Busca por palavra-chave, setor, categoria e público',
          importa: 'O usuário chega ao serviço certo sem ler o documento inteiro.'
        },
        {
          antes: 'Atualização centralizada na Ouvidoria',
          depois: 'Cada setor edita seu conteúdo, com aprovação da Ouvidoria',
          importa: 'As informações ficam atualizadas sem sobrecarregar a equipe central.'
        },
        {
          antes: 'Sem recursos de acessibilidade no formato PDF',
          depois: 'VLibras, alto contraste e navegação por teclado',
          importa: 'O serviço público passa a ser acessível a mais pessoas.'
        }
      ],
      entregues: [
        'Reestruturação completa da Carta de Serviços',
        'Especificação de Requisitos de Software (ERS v1.0)',
        'Protótipo funcional em Figma e front-end em React',
        'Fluxo de revisão e aprovação por setor',
        'Recursos de acessibilidade digital integrados'
      ]
    },
    aprendizados: [
      { titulo: 'Pesquisa como Base de Decisão', descricao: 'Entender a inviabilidade do formato antigo definiu a estrutura de navegação.' },
      { titulo: 'Governança Descentralizada com Moderação', descricao: 'Cada unidade gerencia seus dados com aprovação da Ouvidoria, o que resolve o gargalo de atualização.' },
      { titulo: 'Design Inclusivo e Acessibilidade', descricao: 'Planejar desde o início com atalhos, alto contraste e Libras torna o serviço público universal.' }
    ],

    objetivo: 'Centralizar informações, padronizar a apresentação dos serviços e facilitar o acesso da comunidade universitária e da sociedade às soluções oferecidas pela UFC.',
    usuarios: [
      { nome: 'Comunidade Acadêmica (Estudantes e Servidores)', descricao: 'Consultam procedimentos, documentos e prazos de serviços internos de forma ágil.' },
      { nome: 'Sociedade e Público Externo', descricao: 'Cidadãos e instituições que buscam atendimento, informações institucionais ou serviços da universidade.' },
      { nome: 'Gestor de Unidade / Setor', descricao: 'Servidor que cadastra, atualiza e gerencia a Carta de Serviços da sua unidade.' },
      { nome: 'Administrador (Ouvidoria Geral)', descricao: 'Equipe central que revisa e aprova alterações, gerencia usuários, mantém o FAQ e emite relatórios.' }
    ],
    requisitosFuncionais: [
      '[RF001] Busca intuitiva e eficiente por palavra-chave, setor e público',
      '[RF002] Organização de serviços por 14 categorias e 4 públicos-alvo (Servidor, Estudante, Cidadão Externo e Instituições)',
      '[RF003] Detalhamento do serviço com requisitos, documentos, etapas, prazos, taxas e locais de atendimento',
      '[RF004] Painel do Gestor para solicitar cadastro/edição de serviços de sua unidade',
      '[RF005] Painel do Administrador com fluxo de revisão, aprovação e controle de acesso (RBAC)',
      '[RF006] Módulo de avaliação de serviços e feedback geral do portal',
      '[RF007] Exportação da Carta de Serviços e relatórios em PDF e CSV'
    ],
    requisitosNaoFuncionais: [
      '[RNF001] Interface responsiva para desktops, tablets e smartphones',
      '[RNF002] Conformidade com WCAG, alto contraste, ajuste de fonte e suporte a VLibras',
      '[RNF003] Identidade visual institucional da UFC (Azul #004494 e Laranja #F28705)',
      '[RNF004] Áreas administrativas restritas a e-mails institucionais (@ufc.br)',
      '[RNF005] Arquitetura SPA com React 18, TypeScript, Tailwind CSS e Vite',
      '[RNF006] Rastreabilidade e auditoria das alterações enviadas pelos gestores'
    ],
    equipe: ['NPI 03'],
    autor: 'Lara Maria Gurgel Medeiros'
  }
];

export const projectDataEn = [
  {
    id: 'stellaris-site',
    title: 'Stellaris: Connecting Producers, Audience, and Partners in a Digital Platform',
    category: 'Product Design & Web Development',
    resume: 'Digital platform for Stellaris, an events company focused on young and college audiences in Quixadá-CE.',
    role: 'Product Designer, Product Owner (PO), UX/UI Designer, Developer',
    tags: ['Figma', 'React', 'TypeScript', 'Node.js', 'Firebase', 'Prototyping', 'UX/UI', 'User Research', 'Design Thinking', 'HTML/CSS', 'Git/GitHub', 'Software Requirements'],
    cover: 'https://mir-s3-cdn-cf.behance.net/projects/original/00f124241737957.Y3JvcCwxMzgwLDEwODAsMjcwLDA.png',
    linkSite: 'https://stellaris-site.vercel.app/',
    linkFigma: 'https://www.figma.com/proto/tHIApdVMWrhwuxbF88sDtY/prototipo---P3?node-id=2-2&p=f&t=POsnLGTljACAMi7s-1&scaling=min-zoom&content-scaling=fixed&page-id=0%253A1&starting-point-node-id=2%253A2',
    linkGithub: 'https://github.com/bbeamedeiros/StellarisSite',

    challenge: 'How can we centralize Stellaris services in a single place that builds sponsor trust without losing the vibrant energy young audiences expect?',
    contexto: 'Stellaris already had an engaged event crowd, but its services, ticket sales, and partnership contacts were scattered without an official hub. For sponsors, that hurt credibility; for attendees, buying tickets felt less direct. Closing the gap between the brand’s energy and a professional presence was the core challenge.',

    processo: [
      {
        titulo: 'Understand who uses it',
        descricao: 'Audience research and mapping of three profiles: attendee/customer, partner company, and the Stellaris team. Each had different goals, so the platform needed to serve all three.'
      },
      {
        titulo: 'Prioritize simplicity',
        descricao: 'Instead of building a full custom checkout from scratch, I used WhatsApp for tickets and Google Forms for partnerships and orders. This delivered fast value without unnecessary technical complexity.'
      },
      {
        titulo: 'Build the identity',
        descricao: 'I created a consistent design system in Figma, balancing the brand’s youthful voice with the polish sponsors expect.'
      },
      {
        titulo: 'Validate and build',
        descricao: 'I prototyped, validated with stakeholders, and implemented in React, TypeScript, and Firebase, refining screens after each feedback round.'
      }
    ],
    overview: 'A web platform bringing together service showcase, ticket sales, partner outreach, and past event history in one place, with a visual identity aligned to the brand’s youthful tone.',

    resultados: {
      metricas: [
        { valor: '55%', rotulo: 'target increase in audience trust', nota: 'Target defined in the project' },
        { valor: '3', rotulo: 'user profiles served on a single platform' }
      ],
      antesDepois: [
        {
          antes: 'Services and contacts scattered with no official channel',
          depois: 'One site centralizing events, tickets, products, and partnerships',
          importa: 'Sponsors and audiences find everything in one place, reinforcing brand credibility.'
        },
        {
          antes: 'Informal ticket purchases and production outreach',
          depois: 'Direct WhatsApp flow and dedicated form',
          importa: 'Fewer steps to buy and easier sponsorship inquiries for partner companies.'
        }
      ],
      entregues: [
        'Official brand hub with an institutional section',
        'Digital showcase of past and upcoming events',
        'Post-event feedback module'
      ]
    },
    aprendizados: [
      { titulo: 'Continuous Validation', descricao: 'Essential to align expectations between stakeholders and the engineering team.' },
      { titulo: 'Efficient Simplicity', descricao: 'WhatsApp and Google Forms delivered fast value without over-engineering.' },
      { titulo: 'Consistent Design System', descricao: 'Conveyed professionalism and credibility to sponsors.' },
      { titulo: 'Teamwork', descricao: 'Cross-functional collaboration produced a stronger outcome than working in silos.' }
    ],

    objetivo: 'Create a web platform for Stellaris to centralize presentation, sales, and partnerships, increasing audience trust and partner inquiries for upcoming events.',
    usuarios: [
      { nome: 'Customer / Audience', descricao: 'Browse the event schedule, buy tickets, order products, and rate experiences.' },
      { nome: 'Partner Company', descricao: 'Learn about the brand, evaluate event reach, and submit sponsorship proposals.' },
      { nome: 'Stellaris Team', descricao: 'Manage the catalog of events, products, partners, and satisfaction metrics.' }
    ],
    requisitosFuncionais: [
      'Redirects to partnership forms (Google Forms)',
      'WhatsApp integration for direct ticket purchases',
      'Product checkout and order flow via dedicated form',
      'Post-event feedback and rating module',
      'Showcase of past events and upcoming releases',
      'Institutional section with brand story, team, and contact info'
    ],
    requisitosNaoFuncionais: [
      'Friendly, intuitive, and accessible interface',
      'Minimum system availability of 95%',
      'LGPD compliance when handling contact data'
    ],
    equipe: ['Ana Beatriz Benevinuto', 'Lara Maria Gurgel', 'Natan Henrique', 'Yasmin Maiara'],
    autor: 'Lara Maria Gurgel Medeiros'
  },

  {
    id: 'prevela-app',
    title: 'Prevela: Authentic Review Community for Makeup Products',
    category: 'Product Design & Mobile App',
    resume: 'Mobile app to browse and publish real makeup reviews before buying.',
    role: 'Product Designer, Product Owner (PO), UX Researcher, UX/UI Designer',
    tags: ['Figma', 'React Native', 'Firebase', 'Cloudinary', 'UX Research', 'User Interviews', 'Design Thinking', 'MVP Prioritizer Canvas', 'Growth Hacking', 'Prototyping', 'UX/UI', 'Software Requirements'],
    cover: 'https://res.cloudinary.com/mwshocat/image/upload/v1786994857/iMac.png',
    linkFigma: 'https://www.figma.com/proto/MykbE5wBL0WbUEoxNUk8mh/PREVELA?node-id=88-73&p=f&t=JZTscnihcE9HaNUI-1&scaling=scale-down&content-scaling=fixed&page-id=56%3A26&starting-point-node-id=88%3A73&show-proto-sidebar=1',
    linkGithub: 'https://github.com/laralara1116/prevela-reactnative-expo',

    challenge: 'How can we create a safe space where makeup shoppers find genuine reviews before buying, reducing frustration with products that miss expectations?',
    contexto: 'Online makeup shoppers often distrust reviews because so many feel promotional. In our interviews, only 13.3% of participants found it easy to spot trustworthy reviews, while 86.7% preferred feedback from everyday users. There was clear demand for a trustworthy space, but no product meeting that need.',

    previewFormat: 'mobile',

    processo: [
      {
        titulo: 'Validate the problem',
        descricao: 'I interviewed real shoppers to confirm that review skepticism was a genuine pain point. The interview data backed it up.'
      },
      {
        titulo: 'Prioritize the MVP',
        descricao: 'I used the MVP Prioritizer Canvas to separate core features (search, reviews, lists) from later ones, weighing feasibility against perceived impact.'
      },
      {
        titulo: 'Map the user flows',
        descricao: 'I structured sign-up, search, review posting, and product lists with a friendly, casual tone and at most three clicks to any main feature.'
      },
      {
        titulo: 'Plan growth',
        descricao: 'I put together a Growth Hacking strategy across acquisition, activation, retention, revenue, and referral to support long-term engagement early on.'
      },
      {
        titulo: 'Iterate in sprints',
        descricao: 'I organized development into sprints with ongoing user validation.'
      }
    ],
    overview: 'A collaborative, anonymous makeup review app for the Brazilian market where everyday shoppers publish and browse real usage experiences.',

    resultados: {
      metricas: [
        { valor: '13.3%', rotulo: 'found it easy to find trustworthy reviews', nota: 'User research (problem)' },
        { valor: '86.7%', rotulo: 'prefer reviews from everyday users', nota: 'User research (product direction)' }
      ],
      antesDepois: [
        {
          antes: 'Reviews mixed with promotional content',
          depois: 'Anonymous, transparent review community',
          importa: 'Trust becomes the core product differentiator rather than an afterthought.'
        },
        {
          antes: 'Features picked by intuition',
          depois: 'MVP prioritized using interview findings',
          importa: 'The team built what solved shoppers’ biggest pain points first.'
        }
      ],
      entregues: [
        'Problem validation with real shoppers',
        'Data-informed MVP Prioritizer Canvas',
        'Sign-up, search, review, and list flows',
        'End-to-end Growth Hacking strategy',
        'Sprint development roadmap'
      ]
    },
    aprendizados: [
      { titulo: 'Research-Driven Decisions', descricao: 'Interview findings guided how we prioritized MVP features.' },
      { titulo: 'Trust as a Differentiator', descricao: 'Preference for everyday users reinforced transparency and authenticity as core pillars.' },
      { titulo: 'Data-Informed Prioritization', descricao: 'The Canvas helped separate must-have features from secondary ones.' },
      { titulo: 'Growth Hacking for Communities', descricao: 'Thinking through the full funnel early helped shape a retention-focused product.' }
    ],

    objetivo: 'Build a collaborative, anonymous, and transparent mobile review platform for makeup to support more informed buying decisions.',
    usuarios: [
      { nome: 'Makeup Shopper', descricao: 'Women aged 18–24, active on social media, looking for reliable reviews before buying.' },
      { nome: 'Reviewer', descricao: 'Shoppers who already own a product and want to share real usage feedback.' }
    ],
    requisitosFuncionais: [
      '[RF001] Intuitive, fast search tool to find products quickly',
      '[RF002] Accessible wishlist to save products of interest',
      '[RF003] Categorize profile products as favorites, recommended, or not recommended',
      '[RF004] Add products to profile under user-created categories',
      '[RF005] Highlight key product details prominently inside reviews'
    ],
    requisitosNaoFuncionais: [
      '[RNF001] Simple, smooth, inviting UI with casual and friendly copy',
      '[RNF002] Consistent design patterns aligned with UX/UI best practices',
      '[RNF003] Encryption for user passwords',
      '[RNF004] Page and list load times under 3 seconds',
      '[RNF005] At most three clicks to reach any core feature',
      '[RNF006] Transparency and safety across product reviews'
    ],
    equipe: ['Lara Maria Gurgel Medeiros', 'Yasmin Maiara Almeida'],
    autor: 'Lara Maria Gurgel Medeiros'
  },

  {
    id: 'portal-de-servicos-ufc',
    title: 'Federal University of Ceará Service Portal: Simplifying Navigation and Ombudsman Service Management',
    category: 'Product Design & Web Development & AI',
    resume: 'Web portal replacing UFC’s PDF Service Charter with simple, accessible digital search.',
    role: 'Product Designer, Product Owner (PO), UX Researcher, UX/UI Designer, Intern',
    tags: ['Figma', 'UX Research', 'User Interviews', 'Double Diamond', 'MVP Prioritizer Canvas', 'Prototyping', 'UX/UI', 'React', 'TypeScript', 'Tailwind CSS', 'Accessibility (WCAG/VLibras)', 'AI', 'Card Sorting', 'Agile Methodologies', 'Software Requirements'],
    cover: 'https://res.cloudinary.com/mwshocat/image/upload/v1786993129/MacBook_Air_-_1.jpg',
    linkSite: 'https://portal-de-servicos-ufc.figma.site',

    challenge: 'How can we turn UFC’s static 448-page PDF Service Charter into an accessible, intuitive portal with decentralized department management?',
    contexto: 'Students, staff, and citizens needed to find procedures, documents, and deadlines inside a massive PDF that was hard to search. At the same time, keeping content up to date relied on the Ombudsman office, creating a bottleneck. There were two sides to the problem: people searching for services and teams maintaining them.',

    processo: [
      {
        titulo: 'Analyze the current format',
        descricao: 'Reviewing the PDF charter showed that manual scanning through dense pages was impractical, leading to category navigation and quick search.'
      },
      {
        titulo: 'Structure the information',
        descricao: 'Using Card Sorting and interviews, I organized services into 14 categories and 4 audiences: staff, students, external citizens, and institutions.'
      },
      {
        titulo: 'Solve content updates',
        descricao: 'I designed a workflow where each department adds and edits its services while the Ombudsman reviews and approves—decentralizing updates with moderation.'
      },
      {
        titulo: 'Design for everyone',
        descricao: 'I included high contrast, font scaling, keyboard navigation, and VLibras support from the prototype stage following WCAG guidelines.'
      },
      {
        titulo: 'Prototype and build',
        descricao: 'I validated the prototype in Figma and built the front-end with React, TypeScript, and Tailwind, delivering a Software Requirements Specification (ERS v1.0) to the Ombudsman.'
      }
    ],
    overview: 'A web system allowing the academic community and general public to browse services by audience and category, with an admin panel so departments keep information current.',

    resultados: {
      metricas: [
        { valor: '448 → 1', rotulo: 'from a 448-page PDF to digital search' },
        { valor: '96%', rotulo: 'less complexity when searching for services' },
        { valor: '14 + 4', rotulo: 'categories and audiences to browse' }
      ],
      antesDepois: [
        {
          antes: 'Searching a 448-page PDF',
          depois: 'Search by keyword, department, category, and audience',
          importa: 'Users reach the right service without reading the whole document.'
        },
        {
          antes: 'Updates centralized in the Ombudsman office',
          depois: 'Each department edits its content with Ombudsman approval',
          importa: 'Information stays current without overloading the central team.'
        },
        {
          antes: 'No accessibility features in the PDF format',
          depois: 'VLibras, high contrast, and keyboard navigation',
          importa: 'Public services become accessible to more people.'
        }
      ],
      entregues: [
        'Full restructuring of the Service Charter',
        'Software Requirements Specification (ERS v1.0)',
        'Interactive Figma prototype and React front-end',
        'Department review and approval workflow',
        'Built-in digital accessibility features'
      ]
    },
    aprendizados: [
      { titulo: 'Research-Driven Decisions', descricao: 'Understanding why the old format fell short shaped the navigation structure.' },
      { titulo: 'Moderated Decentralization', descricao: 'Letting each unit manage its data with Ombudsman approval solved the update bottleneck.' },
      { titulo: 'Inclusive Design & Accessibility', descricao: 'Planning shortcuts, high contrast, and Libras from the start makes public services more universal.' }
    ],

    objetivo: 'Centralize information, standardize service presentation, and make it easier for the university community and public to access UFC services.',
    usuarios: [
      { nome: 'Academic Community (Students & Staff)', descricao: 'Look up procedures, documents, and deadlines for internal services quickly.' },
      { nome: 'General Public & External Users', descricao: 'Citizens and institutions seeking support, institutional info, or university services.' },
      { nome: 'Unit / Department Manager', descricao: 'Staff member who registers, updates, and manages their unit’s Service Charter.' },
      { nome: 'Administrator (General Ombudsman)', descricao: 'Central team that reviews and approves changes, manages users, maintains the FAQ, and exports reports.' }
    ],
    requisitosFuncionais: [
      '[RF001] Intuitive, fast search by keyword, department, and audience',
      '[RF002] Services organized across 14 categories and 4 audiences (Staff, Students, External Citizens, Institutions)',
      '[RF003] Service detail view with requirements, documents, steps, deadlines, fees, and locations',
      '[RF004] Manager panel to request adding/editing unit services',
      '[RF005] Admin panel with review/approval flow and role-based access control (RBAC)',
      '[RF006] Service rating and general portal feedback module',
      '[RF007] Export Service Charter and reports to PDF and CSV'
    ],
    requisitosNaoFuncionais: [
      '[RNF001] Responsive interface for desktop, tablet, and mobile',
      '[RNF002] WCAG compliance, high contrast, font adjustment, and VLibras support',
      '[RNF003] UFC institutional visual identity (Blue #004494 and Orange #F28705)',
      '[RNF004] Admin areas restricted to institutional email accounts (@ufc.br)',
      '[RNF005] SPA architecture with React 18, TypeScript, Tailwind CSS, and Vite',
      '[RNF006] Traceability and audit trail for changes submitted by managers'
    ],
    equipe: ['NPI 03'],
    autor: 'Lara Maria Gurgel Medeiros'
  }
];

export function getProjectData(lang = 'pt') {
  return lang === 'en' ? projectDataEn : projectData;
}