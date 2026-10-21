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
    contexto: 'A Stellaris já tinha público engajado nos eventos, mas seus serviços, vendas e contatos de parceria estavam espalhados, sem um canal oficial. Para patrocinadores, isso passava pouca credibilidade; para o público, tornava a compra de ingressos menos direta. Essa lacuna entre a energia da marca e a sua imagem profissional era o que o projeto precisava fechar.', // TODO: confirmar/ajustar com o contexto real do cliente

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
        { valor: '55%', rotulo: 'meta de aumento na confiabilidade do público', nota: 'Meta definida no projeto' }, // TODO: se tiver medição real, troque por resultado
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

    // Detalhes técnicos (ficam recolhidos no fim da página)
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
      // TODO: se o app já foi testado com usuárias, adicione aqui números reais (ex.: taxa de conclusão de tarefas, feedback do teste)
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