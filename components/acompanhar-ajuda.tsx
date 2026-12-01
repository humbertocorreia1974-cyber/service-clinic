const FAQ = [
  {
    q: "Onde encontro meu código?",
    a: "O código da ordem de serviço (no formato OS-AAAA-0000) é enviado por e-mail ou WhatsApp quando o atendimento é registrado. Se você não localizar, fale com a nossa equipe pelo canal de contato.",
  },
  {
    q: "O que significa cada etapa?",
    a: "“Ordem registrada” indica que recebemos sua solicitação. “Em atendimento” significa que o serviço está em execução ou agendado. “Concluída” indica que o atendimento foi finalizado.",
  },
  {
    q: "Posso remarcar a visita?",
    a: "Sim. Entre em contato com a equipe informando o código da ordem de serviço e a nova data desejada. A remarcação depende de disponibilidade da agenda.",
  },
];

export function AcompanharAjuda() {
  return (
    <section aria-labelledby="acompanhar-ajuda-titulo">
      <h2
        id="acompanhar-ajuda-titulo"
        className="font-display text-lg font-semibold text-fg"
      >
        Dúvidas frequentes
      </h2>
      <div className="mt-3 space-y-2">
        {FAQ.map((item) => (
          <details
            key={item.q}
            className="group rounded-lg border border-border bg-surface p-4 open:bg-surface-2"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-fg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
              <span>{item.q}</span>
              <span
                aria-hidden="true"
                className="text-fg-muted transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default AcompanharAjuda;
