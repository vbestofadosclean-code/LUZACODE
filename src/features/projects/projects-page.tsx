import { useEffect, useMemo, useState } from "react";
import { Icon } from "../../shared/ui/icon";

type ProjectCardData = {
  id: string;
  name: string;
  description: string;
  framework: string;
  projectType: string;
  language: string;
  fileCount: number;
  folderCount: number;
  favorite: boolean;
  created: string;
  updated: string;
};

const projectTypeLabels: Record<string, string> = {
  website: "Website",
  webapp: "Aplicação web",
  mobile: "Aplicação móvel",
  game2d: "Jogo 2D",
  game3d: "Jogo 3D"
};

function formatProjectDate(value: string): string {
  if (!value) return "Data não disponível";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Data não disponível";
  return new Intl.DateTimeFormat("pt-PT", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(date);
}

function getSnapshot(): ProjectCardData[] {
  return window.LuzaCodeReactBridge?.getProjects?.() ?? [];
}

export function ProjectsPage() {
  const [projects, setProjects] = useState<ProjectCardData[]>(getSnapshot);

  useEffect(() => {
    const refresh = () => setProjects(getSnapshot());
    window.addEventListener("luzacode:projects-updated", refresh);
    document.getElementById("projectsSearch")?.addEventListener("input", refresh);
    document.getElementById("projectsFilter")?.addEventListener("change", refresh);
    refresh();
    return () => {
      window.removeEventListener("luzacode:projects-updated", refresh);
      document.getElementById("projectsSearch")?.removeEventListener("input", refresh);
      document.getElementById("projectsFilter")?.removeEventListener("change", refresh);
    };
  }, []);

  const visibleProjects = useMemo(() => {
    const query = String(document.getElementById("projectsSearch")?.getAttribute("value") ??
      (document.getElementById("projectsSearch") as HTMLInputElement | null)?.value ?? "")
      .trim().toLocaleLowerCase("pt");
    const mode = (document.getElementById("projectsFilter") as HTMLSelectElement | null)?.value ?? "all";
    const newest = [...projects].sort((a, b) =>
      new Date(b.updated || b.created || 0).getTime() - new Date(a.updated || a.created || 0).getTime()
    );
    let result = newest.filter((project) => project.name.toLocaleLowerCase("pt").includes(query));
    if (mode === "favorites") result = result.filter((project) => project.favorite);
    if (mode === "recent") result = result.slice(0, 5);
    return result;
  }, [projects]);

  const bridge = window.LuzaCodeReactBridge;

  return (
    <section className="projects-v3" aria-label="Lista de projectos">
      <div className="projects-v3-intro">
        <div>
          <span className="projects-v3-eyebrow">A TUA BIBLIOTECA DE CÓDIGO</span>
          <h2>Os teus projectos, num só lugar</h2>
          <p>Abre um projecto para continuar a trabalhar, ou cria algo novo.</p>
        </div>
        <span className="projects-v3-total" aria-live="polite">
          <strong>{visibleProjects.length}</strong> de {projects.length} projectos
        </span>
      </div>

      {visibleProjects.length === 0 ? (
        <div className="projects-v3-empty">
          <span className="projects-v3-empty-icon"><Icon name="folder" size={28} /></span>
          <h3>{projects.length === 0 ? "Ainda não tens projectos" : "Não encontrámos projectos"}</h3>
          <p>{projects.length === 0
            ? "Cria o teu primeiro projecto e começa a transformar uma ideia em código."
            : "Experimenta outro nome ou altera o filtro seleccionado."}</p>
          {projects.length === 0 && (
            <button type="button" className="projects-v3-primary" onClick={() => bridge?.createProject()}>
              <Icon name="plus" size={17} /> Criar primeiro projecto
            </button>
          )}
        </div>
      ) : (
        <div className="projects-v3-grid">
          {visibleProjects.map((project) => (
            <article className="projects-v3-card" key={project.id}>
              <div className="projects-v3-card-top">
                <span className="projects-v3-project-icon"><Icon name="code" size={22} /></span>
                <button
                  type="button"
                  className={project.favorite ? "projects-v3-favorite is-active" : "projects-v3-favorite"}
                  onClick={() => bridge?.toggleFavorite(project.id)}
                  aria-label={project.favorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
                  title={project.favorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
                >
                  <Icon name="star" size={18} />
                </button>
              </div>
              <div className="projects-v3-card-copy">
                <h3>{project.name || "Projecto sem nome"}</h3>
                <p>{project.description || "Continua a desenvolver e organizar este projecto."}</p>
              </div>
              <div className="projects-v3-meta">
                <span><Icon name="code" size={14} /> {project.framework || project.language || "HTML + CSS + JavaScript"}</span>
                <span>{projectTypeLabels[project.projectType] || "Projecto"}</span>
                <span><Icon name="file" size={14} /> {project.fileCount} ficheiros</span>
                <span><Icon name="clock" size={14} /> {formatProjectDate(project.updated || project.created)}</span>
              </div>
              <div className="projects-v3-actions">
                <button type="button" className="projects-v3-open" onClick={() => void bridge?.openProject(project.id)}>
                  Abrir projecto <Icon name="arrow" size={16} />
                </button>
                <button type="button" className="projects-v3-icon-action" onClick={() => bridge?.downloadProject(project.id)} aria-label="Baixar projecto" title="Baixar projecto">
                  <Icon name="download" size={17} />
                </button>
                <button type="button" className="projects-v3-icon-action danger" onClick={() => void bridge?.deleteProject(project.id)} aria-label="Apagar projecto" title="Apagar projecto">
                  <Icon name="trash" size={17} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
