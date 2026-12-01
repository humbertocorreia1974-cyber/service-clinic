// Mapa único de TODAS as áreas do Service Clinic, por perfil. Usado pela Central de Áreas (/areas) e pelo painel inicial.
export type AreaItem = { href: string; label: string; desc: string; roles?: string[] };
export type Area = { id: string; title: string; subtitle: string; icon: string; items: AreaItem[] };

export const STAFF_ROLES = ["admin", "gerente", "atendente", "comercial", "vendas", "compras", "financeiro", "engenheiro"];
const ALL_STAFF = STAFF_ROLES;
const G = ["admin", "gerente"];

export const AREAS: Area[] = [
  {
    id: "cliente",
    title: "Área do cliente",
    subtitle: "O que o cliente da clínica enxerga e usa",
    icon: "UserRound",
    items: [
      { href: "/portal", label: "Portal do cliente", desc: "Ordens de serviço, laudos, pedidos e pagamentos do cliente.", roles: ["cliente"] },
      { href: "/acompanhar", label: "Acompanhar ordem de serviço", desc: "Consulta pública do andamento por código, sem login." },
      { href: "/orcamento", label: "Orçamento com foto", desc: "O cliente descreve o problema, envia fotos e recebe orçamento." },
      { href: "/servicos", label: "Serviços e manutenção", desc: "Catálogo dos serviços oferecidos." },
      { href: "/area-atendida", label: "Área atendida", desc: "Cidades e regiões cobertas pela equipe." },
    ],
  },
  {
    id: "loja",
    title: "Loja — visão do comprador",
    subtitle: "Peças e equipamentos: vitrine, carrinho e entrega",
    icon: "ShoppingBag",
    items: [
      { href: "/pecas", label: "Vitrine de peças", desc: "Catálogo com fotos, preços, avaliações e disponibilidade." },
      { href: "/pecas/carrinho", label: "Carrinho e pagamento", desc: "Compra com Pix ou cartão (Mercado Pago)." },
      { href: "/pecas/rastreio", label: "Rastreio do pedido", desc: "Acompanhe o pedido pelo código, da separação à entrega." },
    ],
  },
  {
    id: "tecnica",
    title: "Área técnica",
    subtitle: "Execução em campo: ordens, agenda, laudos",
    icon: "Wrench",
    items: [
      { href: "/tecnico", label: "Minhas ordens (visão do técnico)", desc: "Fila do dia/semana do técnico, com checklist e fotos.", roles: ["tecnico"] },
      { href: "/ordens-servico", label: "Ordens de serviço", desc: "Todas as OS: abertas, em andamento e concluídas.", roles: [...G, "atendente", "engenheiro", "tecnico"] },
      { href: "/ordens-servico/agenda", label: "Agenda da semana", desc: "Visitas agendadas por técnico e região.", roles: [...G, "atendente", "engenheiro", "tecnico"] },
      { href: "/ordens-servico/novo", label: "Nova ordem de serviço", desc: "Abertura de OS com equipamento, prioridade e técnico.", roles: [...G, "atendente", "engenheiro"] },
      { href: "/laudos", label: "Laudos técnicos", desc: "Laudos emitidos e assinados, com PDF.", roles: [...G, "engenheiro", "tecnico"] },
      { href: "/tecnicos", label: "Equipe técnica", desc: "Cadastro, cidades atendidas e especialidades.", roles: [...G, "atendente", "engenheiro"] },
    ],
  },
  {
    id: "economica",
    title: "Área econômica",
    subtitle: "Faturamento, recebíveis e resultado",
    icon: "Wallet",
    items: [
      { href: "/dashboard/negocio", label: "Painel de negócio", desc: "Indicadores da operação: OS, receita, conversão e carteira.", roles: G },
      { href: "/financeiro", label: "Financeiro", desc: "Faturado no mês, a receber, atrasos e vendas da loja.", roles: [...G, "financeiro"] },
      { href: "/contratos", label: "Contratos", desc: "Contratos de manutenção, vigência e assinaturas.", roles: [...G, "comercial", "financeiro"] },
    ],
  },
  {
    id: "vendas",
    title: "Vendas — parte comercial",
    subtitle: "Do lead ao pedido fechado",
    icon: "Handshake",
    items: [
      { href: "/leads", label: "Leads e orçamentos", desc: "Pedidos de orçamento recebidos, com fotos e status.", roles: [...G, "comercial", "vendas", "atendente"] },
      { href: "/pecas/pedidos", label: "Pedidos da loja", desc: "Pedidos de peças: pagamento, separação e envio.", roles: [...G, "vendas", "comercial", "compras"] },
      { href: "/pecas/catalogo", label: "Catálogo e fotos", desc: "Cadastro de produtos, fotos e moderação de avaliações.", roles: [...G, "vendas", "compras"] },
      { href: "/clientes", label: "Clientes", desc: "Carteira de clientes, equipamentos e histórico.", roles: [...ALL_STAFF] },
    ],
  },
  {
    id: "controle",
    title: "Controle e estoque",
    subtitle: "Estoque, compras e rastreabilidade",
    icon: "ClipboardList",
    items: [
      { href: "/pecas/estoque", label: "Estoque de peças", desc: "Quantidades, mínimos e alertas de reposição.", roles: [...G, "compras", "engenheiro"] },
      { href: "/pecas/pedidos", label: "Logística dos pedidos", desc: "Status, transportadora e código de rastreio.", roles: [...G, "compras", "vendas"] },
    ],
  },
  {
    id: "admin",
    title: "Administrativa",
    subtitle: "Usuários, acessos e integrações",
    icon: "ShieldCheck",
    items: [
      { href: "/usuarios", label: "Usuários e perfis", desc: "Criação de contas e papéis de acesso.", roles: ["admin"] },
      { href: "/admin/whatsapp-connect", label: "Conexão do WhatsApp", desc: "Pareamento do número que envia avisos aos clientes.", roles: ["admin"] },
      { href: "/clientes/novo", label: "Novo cliente", desc: "Cadastro de cliente com acesso ao portal.", roles: [...G, "atendente", "comercial"] },
      { href: "/tecnicos/novo", label: "Novo técnico", desc: "Cadastro de técnico com acesso à área técnica.", roles: G },
    ],
  },
  {
    id: "institucional",
    title: "Institucional e conteúdo",
    subtitle: "Site público, blog e ajuda",
    icon: "Globe",
    items: [
      { href: "/", label: "Site público", desc: "A página inicial que o visitante vê." },
      { href: "/blog", label: "Blog", desc: "Artigos sobre manutenção de equipamentos odontológicos." },
      { href: "/sobre", label: "Sobre a empresa", desc: "Quem somos e como trabalhamos." },
      { href: "/contato", label: "Contato", desc: "Formulário e canais de atendimento." },
      { href: "/primeiros-passos", label: "Como usar a plataforma", desc: "Guia rápido por perfil de usuário." },
      { href: "/termos", label: "Termos de uso", desc: "Condições de uso do serviço." },
      { href: "/privacidade", label: "Política de privacidade", desc: "Tratamento de dados pessoais (LGPD)." },
    ],
  },
];

/** Áreas e itens visíveis para o perfil. Item sem `roles` é livre para qualquer usuário logado. */
export function areasForRole(role?: string | null): Area[] {
  const r = role ?? "";
  return AREAS.map((a) => ({
    ...a,
    items: a.items.filter((i) => r === "admin" ? true : !i.roles || i.roles.includes(r)),
  })).filter((a) => a.items.length > 0);
}
