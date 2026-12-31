import { useEffect, useMemo, useState } from "react";
import { Icon } from "../../shared/ui/icon";

type ManualGroup = { id: string; name: string; intro: string; count: number };
type ManualState = { language: string; shortcutsActive: boolean };

function readGroups(): ManualGroup[] {
  return window.LuzaCodeReactBridge?.getManualGroups?.() ?? [];
}
function readState(): ManualState {
  return window.LuzaCodeReactBridge?.getManualState?.() ?? { language: "html", shortcutsActive: false };
}

export function ManualPage() {
  const [groups, setGroups] = useState<ManualGroup[]>(readGroups);
  const [active, setActive] = useState<ManualState>(readState);
  const [filter, setFilter] = useState("all");
  const bridge = window.LuzaCodeReactBridge;

  useEffect(() => {
    const refresh = () => {
      setGroups(readGroups());
      setActive(readState());
    };
    const filterElement = document.getElementById("manualFilter") as HTMLSelectElement | null;
    const filterChanged = () => setFilter(filterElement?.value ?? "all");
    window.addEventListener("luzacode:manual-updated", refresh);
    filterElement?.addEventListener("change", filterChanged);
    filterChanged();
    refresh();
    return () => {
      window.removeEventListener("luzacode:manual-updated", refresh);
      filterElement?.removeEventListener("change", filterChanged);
    };
  }, []);

  const visibleGroups = useMemo(
    () => filter === "all" ? groups : groups.filter((group) => group.id === filter),
    [filter, groups]
  );

  return (
    <div className="manual-v3">
      <aside className="manual-v3-nav" aria-label="Escolher linguagem ou guia">
        <div className="manual-v3-nav-heading">
          <span className="manual-v3-nav-eyebrow">BIBLIOTECA DE APRENDIZAGEM</span>
          <strong>Conteúdos</strong>
        </div>
        <button
          type="button"
          className={active.shortcutsActive ? "manual-v3-nav-item is-active" : "manual-v3-nav-item"}
          aria-current={active.shortcutsActive ? "page" : undefined}
          onClick={() => bridge?.selectShortcutManual()}
        >
          <span className="manual-v3-nav-icon"><Icon name="keyboard" size={18} /></span>
          <span className="manual-v3-nav-copy"><strong>Atalhos do LUZACODE</strong><small>15 atalhos do editor</small></span>
          <Icon name="chevron-right" size={16} />
        </button>
        {visibleGroups.map((group) => (
          <button
            type="button"
            key={group.id}
            className={!active.shortcutsActive && active.language === group.id ? "manual-v3-nav-item is-active" : "manual-v3-nav-item"}
            aria-current={!active.shortcutsActive && active.language === group.id ? "page" : undefined}
            onClick={() => bridge?.selectManualLanguage(group.id)}
          >
            <span className="manual-v3-language-mark">{group.name.slice(0, 2).toUpperCase()}</span>
            <span className="manual-v3-nav-copy"><strong>{group.name}</strong><small>{group.count} temas</small></span>
            <Icon name="chevron-right" size={16} />
          </button>
        ))}
        {visibleGroups.length === 0 && <p className="manual-v3-no-languages">Não existem conteúdos para este filtro.</p>}
      </aside>
      <main className="manual-v3-content">
        <div className="manual-v3-content-heading">
          <div>
            <span className="manual-v3-content-eyebrow">EXPLICAÇÕES E EXEMPLOS</span>
            <h2>{active.shortcutsActive ? "Atalhos do editor" : (groups.find((group) => group.id === active.language)?.name ?? "Manual de códigos")}</h2>
            <p>Aprende passo a passo, consulta exemplos e experimenta o código no editor.</p>
          </div>
          <span className="manual-v3-learning-badge"><Icon name="graduation-cap" size={16} /> Aprender ao teu ritmo</span>
        </div>
        {/* O conteúdo dos exemplos continua a ser gerado pelo manual existente. */}
        <div id="manualContent" className="manual-content" />
      </main>
    </div>
  );
}
