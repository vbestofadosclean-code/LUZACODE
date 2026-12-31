import type { ReactNode } from "react";

type LegacyPage = "write" | "projects" | "manual" | "ai";

type IconName = "code" | "folder" | "book" | "sparkles" | "arrow" | "plus" | "compass";

function Icon({ name, size = 20 }: { name: IconName; size?: number }): ReactNode {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const
  };

  switch (name) {
    case "code":
      return <svg {...common}><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" /></svg>;
    case "folder":
      return <svg {...common}><path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H10l2 2h7.5A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z" /><path d="M3 10h18" /></svg>;
    case "book":
      return <svg {...common}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22z" /><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5A2.5 2.5 0 0 1 20 22z" /></svg>;
    case "sparkles":
      return <svg {...common}><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" /></svg>;
    case "plus":
      return <svg {...common}><path d="M12 5v14M5 12h14" /></svg>;
    case "compass":
      return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="m15.8 8.2-2.5 5.1-5.1 2.5 2.5-5.1z" /></svg>;
    case "arrow":
      return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
  }
}

function navigateTo(page: LegacyPage): void {
  // Reutiliza a navegação já testada da aplicação clássica, sem duplicar estado.
  const legacyButton = document.querySelector<HTMLButtonElement>(`.nav-item[data-page="${page}"]`);
  legacyButton?.click();
}

function openProjectWizard(): void {
  document.getElementById("newBtn")?.click();
}

interface Shortcut {
  page: LegacyPage;
  title: string;
  description: string;
  icon: IconName;
  label: string;
}

const shortcuts: Shortcut[] = [
  {
    page: "write",
    title: "Editor",
    description: "Escreve código e vê o resultado no navegador.",
    icon: "code",
    label: "Abrir editor"
  },
  {
    page: "projects",
    title: "Os meus projectos",
    description: "Acede aos teus trabalhos e continua de onde paraste.",
    icon: "folder",
    label: "Ver projectos"
  },
  {
    page: "manual",
    title: "Manual",
    description: "Aprende conceitos e consulta exemplos passo a passo.",
    icon: "book",
    label: "Abrir manual"
  },
  {
    page: "ai",
    title: "LUZACODE AI",
    description: "Pede ajuda para compreender e melhorar o teu trabalho.",
    icon: "sparkles",
    label: "Conversar com a IA"
  }
];

export function DashboardPage(): ReactNode {
  return (
    <div className="dashboard-v2">
      <section className="dashboard-hero" aria-labelledby="dashboardWelcomeTitle">
        <div className="dashboard-hero-copy">
          <span className="dashboard-kicker"><span className="dashboard-kicker-dot" /> O TEU ESPAÇO DE CRIAÇÃO</span>
          <h1 id="dashboardWelcomeTitle">O que vamos construir <em>hoje?</em></h1>
          <p>Encontra rapidamente as ferramentas de que precisas para aprender, desenvolver e organizar os teus projectos.</p>
          <div className="dashboard-hero-actions">
            <button className="dashboard-button dashboard-button-primary" type="button" onClick={() => navigateTo("write")}>
              <Icon name="code" size={19} /> Abrir editor <Icon name="arrow" size={17} />
            </button>
            <button className="dashboard-button dashboard-button-secondary" type="button" onClick={openProjectWizard}>
              <Icon name="plus" size={18} /> Novo projecto
            </button>
          </div>
          <div className="dashboard-trust-note"><Icon name="compass" size={15} /> Um espaço organizado para aprender e criar ao teu ritmo.</div>
        </div>

        <div className="dashboard-code-card" aria-label="Exemplo de código JavaScript">
          <div className="dashboard-code-top">
            <div className="dashboard-window-dots"><span /><span /><span /></div>
            <span className="dashboard-code-file"><Icon name="code" size={14} /> exemplo.js</span>
            <span className="dashboard-code-status">Pronto</span>
          </div>
          <div className="dashboard-code-body">
            <div className="dashboard-code-line"><span className="dashboard-line-no">01</span><code><b>function</b> <i>criarIdeia</i>() {"{"}</code></div>
            <div className="dashboard-code-line"><span className="dashboard-line-no">02</span><code>&nbsp;&nbsp;<b>return</b> <strong>"O próximo projecto começa aqui."</strong>;</code></div>
            <div className="dashboard-code-line"><span className="dashboard-line-no">03</span><code>{"}"}</code></div>
            <div className="dashboard-code-line"><span className="dashboard-line-no">04</span><code><i>console</i>.log(criarIdeia());</code></div>
          </div>
          <div className="dashboard-code-footer"><span><span className="dashboard-code-light" /> JavaScript</span><span>Pré-visualização ilustrativa</span></div>
        </div>
      </section>

      <section className="dashboard-shortcuts-section" aria-labelledby="dashboardShortcutsTitle">
        <div className="dashboard-section-heading">
          <div>
            <span className="dashboard-section-eyebrow">ACESSO RÁPIDO</span>
            <h2 id="dashboardShortcutsTitle">Continua o teu trabalho</h2>
          </div>
          <span className="dashboard-section-hint">Escolhe uma área para começar</span>
        </div>
        <div className="dashboard-shortcuts">
          {shortcuts.map((shortcut) => (
            <button
              key={shortcut.page}
              className="dashboard-shortcut"
              type="button"
              onClick={() => navigateTo(shortcut.page)}
              aria-label={shortcut.label}
            >
              <span className={`dashboard-shortcut-icon dashboard-shortcut-icon-${shortcut.page}`}>
                <Icon name={shortcut.icon} size={22} />
              </span>
              <span className="dashboard-shortcut-copy">
                <strong>{shortcut.title}</strong>
                <small>{shortcut.description}</small>
              </span>
              <span className="dashboard-shortcut-arrow"><Icon name="arrow" size={17} /></span>
            </button>
          ))}
        </div>
      </section>

      <section className="dashboard-guidance" aria-label="Sugestões para começar">
        <article className="dashboard-guidance-card">
          <span className="dashboard-guidance-icon"><Icon name="folder" size={20} /></span>
          <div>
            <h3>Organiza as tuas ideias</h3>
            <p>Cria um projecto para manter os ficheiros, o código e as alterações no mesmo espaço.</p>
            <button type="button" className="dashboard-text-link" onClick={openProjectWizard}>Criar um projecto <Icon name="arrow" size={15} /></button>
          </div>
        </article>
        <article className="dashboard-guidance-card dashboard-guidance-card-ai">
          <span className="dashboard-guidance-icon"><Icon name="sparkles" size={20} /></span>
          <div>
            <h3>Não precisas de fazer tudo sozinho</h3>
            <p>A LUZACODE AI pode explicar conceitos, analisar código e sugerir melhorias.</p>
            <button type="button" className="dashboard-text-link" onClick={() => navigateTo("ai")}>Explorar a LUZACODE AI <Icon name="arrow" size={15} /></button>
          </div>
        </article>
      </section>
    </div>
  );
}
