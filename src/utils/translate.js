const memoryCache = new Map();
const STORAGE_PREFIX = 'portfolio_tr_v2_';

// Limpa cache antigo da versão v1 que guardou traduções bugadas
try {
  Object.keys(window.localStorage)
    .filter((key) => key.startsWith('auto_tr_v1_'))
    .forEach((key) => window.localStorage.removeItem(key));
} catch {
  // ignora erro de storage indisponível
}

const PT_TO_EN = {
  // Títulos, botões e navegação
  Sobre: 'About',
  Projetos: 'Projects',
  'Sobre mim': 'About me',
  'Sou boa nisso!': 'What I’m good at',
  'Outros links': 'Other links',
  Online: 'Online',
  'Resetar posições': 'Reset positions',
  'Moldura da foto': 'Profile frame',
  'Venha ver mais': 'See more',
  'Impacto do Projeto': 'Project Impact',
  Fechar: 'Close',
  'Fechar janela': 'Close window',
  'Projeto não encontrado!': 'Project not found!',
  'Meu papel:': 'My role:',
  'A solução:': 'The solution:',
  'O problema': 'The problem',
  'Pergunta do projeto': 'Project question',
  'Como resolvi': 'How I solved it',
  'Etapas do processo': 'Process steps',
  Resultados: 'Results',
  Antes: 'Before',
  Depois: 'After',
  'Por que importa': 'Why it matters',
  'Antes e depois do projeto': 'Before and after the project',
  'O que foi entregue': 'What was delivered',
  'O que levei do projeto': 'Key takeaways',
  'Detalhes técnicos: objetivo, usuários e requisitos':
    'Technical details: goal, users, and requirements',
  Objetivo: 'Goal',
  'Usuários do sistema': 'System users',
  'Requisitos do sistema': 'System requirements',
  'Requisitos funcionais': 'Functional requirements',
  'Requisitos não funcionais': 'Non-functional requirements',
  'Equipe:': 'Team:',
  'Autor:': 'Author:',
  'Acessar Site': 'Visit Website',
  'Acessar protótipo Figma': 'Open Figma prototype',
  'Acessar repositório GitHub': 'Open GitHub repository',

  // Contatos
  Email: 'Email',
  LinkedIn: 'LinkedIn',
  GitHub: 'GitHub',
  Behance: 'Behance',

  // Bio / cargos / skills
  'Design Digital | Product Designer | UX/UI Designer | UX Researcher | Front-end':
    'Digital Design | Product Designer | UX/UI Designer | UX Researcher | Front-end',
  'Sou designer de produtos com 2 anos de experiência em pesquisa UX e design de produtos digitais. Trabalhei em discovery, entrevistas, arquitetura da informação e prototipação no Figma. Busco oportunidades como product designer, UX/UI designer ou UX researcher. Gosto de assistir séries e aprender novos idiomas.':
    'I’m a product designer with 2 years of experience in UX research and digital product design. I’ve worked on discovery, user interviews, information architecture, and prototyping in Figma. I’m looking for roles as a product designer, UX/UI designer, or UX researcher. I enjoy watching TV shows and learning new languages.',
  'Design Gráfico': 'Graphic Design',
  'Design de Interface': 'Interface Design',
  'Web Design': 'Web Design',
  'Mobile Design': 'Mobile Design',
  'Experiência do Usuário (UX)': 'User Experience (UX)',
  'Processos de Design': 'Design Processes',
  'Teste de Usabilidade': 'Usability Testing',
  'Comunicação visual': 'Visual Communication',
  Prototipação: 'Prototyping',
  'Entrevistas com Usuários': 'User Interviews',
  'Requisitos de Software': 'Software Requirements',
  'Metodologias Ágeis': 'Agile Methodologies',
  'Acessibilidade (WCAG/VLibras)': 'Accessibility (WCAG/VLibras)',
  'Product Design & Web Development': 'Product Design & Web Development',
  'Product Design & Mobile App': 'Product Design & Mobile App',
  'Product Design & Web Development & IA/AI':
    'Product Design & Web Development & AI',

  // Stellaris
  'Stellaris: Conectando Produtores, Público e Parceiros em uma Plataforma Digital':
    'Stellaris: Connecting Producers, Audience, and Partners in a Digital Platform',
  'Plataforma digital para a Stellaris, empresa de eventos voltada ao público jovem e universitário de Quixadá-CE.':
    'Digital platform for Stellaris, an events company focused on young and college audiences in Quixadá-CE.',
  'Product Designer, Product Owner (PO), Designer UX/UI, Desenvolvedora':
    'Product Designer, Product Owner (PO), UX/UI Designer, Developer',
  'Como centralizar os serviços da Stellaris em um único ambiente que transmita confiança a patrocinadores sem perder o tom vibrante que o público jovem espera?':
    'How can we centralize Stellaris services in a single place that builds sponsor trust without losing the vibrant energy young audiences expect?',
  'Uma plataforma web que reúne divulgação de serviços, venda de ingressos, captação de parceiros e histórico de eventos em um só lugar, com identidade visual alinhada ao tom jovem da marca.':
    'A web platform bringing together service promotion, ticket sales, partner outreach, and event history in one place, with visual identity aligned with the brand’s youthful voice.',
  'meta de aumento na confiabilidade do público':
    'target increase in audience trust',
  'perfis de usuário atendidos em uma só plataforma':
    'user profiles served on one platform',

  // Prevela
  'Prevela: Comunidade de Avaliações Autênticas para Produtos de Maquiagem':
    'Prevela: Authentic Review Community for Makeup Products',
  'Aplicativo mobile para consultar e publicar avaliações reais de maquiagem antes da compra.':
    'Mobile app to read and post real makeup reviews before buying.',
  'Product Designer, Product Owner (PO), UX Researcher, Designer UX/UI':
    'Product Designer, Product Owner (PO), UX Researcher, UX/UI Designer',
  'Como criar um ambiente seguro em que consumidoras de maquiagem encontrem avaliações genuínas antes de comprar, reduzindo a frustração com produtos que não atendem às expectativas?':
    'How can we create a safe space where makeup shoppers find genuine reviews before buying, reducing frustration with products that miss expectations?',
  'Um aplicativo colaborativo e anônimo de avaliações de maquiagem do mercado nacional, em que consumidoras comuns publicam e consultam experiências reais de uso.':
    'A collaborative, anonymous makeup review app for the Brazilian market where everyday shoppers share and browse real usage experiences.',
  'achavam fácil encontrar avaliações confiáveis':
    'found it easy to find trustworthy reviews',
  'preferem avaliações de usuários comuns':
    'prefer reviews from everyday users',

  // Portal UFC
  'Portal de Serviços da Universidade Federal do Ceará: Simplificando a Navegação e Administração de Serviços da Ouvidoria':
    'Federal University of Ceará Service Portal: Simplifying Navigation and Ombudsman Service Management',
  'Portal web que substitui a Carta de Serviços em PDF da UFC por uma busca digital simples e acessível.':
    'Web portal replacing UFC’s 448-page PDF Service Charter with simple, accessible digital search.',
  'Product Designer, Product Owner (PO), UX Researcher, Designer UX/UI, Estagiária':
    'Product Designer, Product Owner (PO), UX Researcher, UX/UI Designer, Intern',
  'Como transformar a Carta de Serviços da UFC, um PDF estático de 448 páginas, em um portal acessível, intuitivo e com gestão descentralizada pelos setores?':
    'How can we turn UFC’s static 448-page PDF Service Charter into an accessible, intuitive portal with decentralized department management?',
  'Um sistema web que permite à comunidade acadêmica e à sociedade consultar serviços por público e categoria, com painel administrativo para que os setores mantenham suas informações atualizadas.':
    'A web system enabling the academic community and public to browse services by audience and category, with an admin dashboard so departments keep info up to date.',
  'de um PDF de 448 páginas para uma busca digital':
    'from a 448-page PDF to digital search',
  'menos complexidade na busca de serviços':
    'less complexity finding services',
  'categorias e públicos-alvo para navegar':
    'categories and target audiences to browse'
};

function getCached(key) {
  if (memoryCache.has(key)) return memoryCache.get(key);
  try {
    const saved = window.localStorage.getItem(STORAGE_PREFIX + key);
    if (saved !== null) {
      memoryCache.set(key, saved);
      return saved;
    }
  } catch {
    // ignora erro de storage indisponível
  }
  return null;
}

function setCached(key, value) {
  memoryCache.set(key, value);
  try {
    window.localStorage.setItem(STORAGE_PREFIX + key, value);
  } catch {
    // ignora erro de quota/storage
  }
}

export async function translateText(text, sourceLang = 'pt', targetLang = 'en') {
  if (!text || typeof text !== 'string' || sourceLang === targetLang) {
    return text;
  }

  if (sourceLang === 'pt' && targetLang === 'en') {
    const cacheKey = `pt:en:${text}`;
    const cached = getCached(cacheKey);
    if (cached !== null) return cached;

    const mapped = PT_TO_EN[text] ?? PT_TO_EN[text.trim()] ?? text;
    setCached(cacheKey, mapped);
    return mapped;
  }

  return text;
}