import { useEffect, useState, type ReactNode } from "react";
import { Icon } from "../../shared/ui/icon";

export interface EditorFileSummary {
  id: string;
  name: string;
  parentId: string | null;
  binary: boolean;
}

export interface EditorFolderSummary {
  id: string;
  name: string;
  parentId: string | null;
}

export interface LuzaEditorSnapshot {
  projectName: string;
  language: string;
  editorDirty: boolean;
  currentProjectId: string | null;
  activeFileId: string | null;
  selectedFolderId: string | null;
  activeFilePath: string;
  files: EditorFileSummary[];
  folders: EditorFolderSummary[];
  openFileIds: string[];
  expandedFolderIds: string[];
  cutFileId: string | null;
  runtimeBuildVisible: boolean;
  runtimeStopVisible: boolean;
  repositoryCommitVisible: boolean;
  repositoryMode: boolean;
  saveLabel: string;
  lineNumbers: boolean;
}

const EMPTY_EDITOR: LuzaEditorSnapshot = {
  projectName: "Meu projeto",
  language: "html",
  editorDirty: false,
  currentProjectId: null,
  activeFileId: null,
  selectedFolderId: null,
  activeFilePath: "",
  files: [],
  folders: [],
  openFileIds: [],
  expandedFolderIds: [],
  cutFileId: null,
  runtimeBuildVisible: false,
  runtimeStopVisible: false,
  repositoryCommitVisible: false,
  repositoryMode: false,
  saveLabel: "Guardar",
  lineNumbers: false
};

function readEditorSnapshot(): LuzaEditorSnapshot {
  try {
    return window.LuzaCodeEditorBridge?.getEditorState() ?? EMPTY_EDITOR;
  } catch (error) {
    console.warn("Não foi possível ler o estado do Editor React:", error);
    return EMPTY_EDITOR;
  }
}

function useEditorSnapshot(): LuzaEditorSnapshot {
  const [snapshot, setSnapshot] = useState<LuzaEditorSnapshot>(readEditorSnapshot);

  useEffect(() => {
    const refresh = () => setSnapshot(readEditorSnapshot());
    window.addEventListener("luzacode:editor-state-changed", refresh);
    refresh();
    return () => window.removeEventListener("luzacode:editor-state-changed", refresh);
  }, []);

  return snapshot;
}

function clickLegacyControl(id: string): void {
  document.getElementById(id)?.click();
}

function updateLegacyControl(id: string, value: string | boolean, eventName: "input" | "change"): void {
  const element = document.getElementById(id) as HTMLInputElement | HTMLSelectElement | null;
  if (!element) return;
  if (typeof value === "boolean" && element instanceof HTMLInputElement) {
    element.checked = value;
  } else {
    element.value = String(value);
  }
  element.dispatchEvent(new Event(eventName, { bubbles: true }));
  window.dispatchEvent(new CustomEvent("luzacode:editor-state-changed"));
}

export function EditorHeaderToolbar(): ReactNode {
  const snapshot = useEditorSnapshot();
  const [projectName, setProjectName] = useState(snapshot.projectName);
  const [language, setLanguage] = useState(snapshot.language);
  const [aiTestActive, setAiTestActive] = useState(false);

  useEffect(() => {
    setProjectName(snapshot.projectName);
    setLanguage(snapshot.language);
  }, [snapshot.projectName, snapshot.language]);

  useEffect(() => {
    const onTestStarted = () => setAiTestActive(true);
    const onTestEnded = () => setAiTestActive(false);
    window.addEventListener("luzacode:ai-project-test-started", onTestStarted);
    window.addEventListener("luzacode:ai-project-test-ended", onTestEnded);
    return () => {
      window.removeEventListener("luzacode:ai-project-test-started", onTestStarted);
      window.removeEventListener("luzacode:ai-project-test-ended", onTestEnded);
    };
  }, []);

  return (
    <div className="editor-react-shell">
      <div className="page-head editor-react-page-head">
        <div>
          <span className="eyebrow">EDITOR DE PROJECTOS</span>
          <h1>Editor</h1>
          <p>Edite os ficheiros, execute o código e acompanhe o resultado.</p>
        </div>
        <div className="editor-actions">
          {aiTestActive && (
            <button className="secondary" type="button" onClick={() => window.dispatchEvent(new CustomEvent("luzacode:ai-project-test-return"))}>
              ← Voltar à IA
            </button>
          )}
          <input
            className="project-name"
            value={projectName}
            maxLength={120}
            aria-label="Nome do projecto"
            placeholder="Nome do projecto"
            onChange={(event) => {
              const value = event.currentTarget.value;
              setProjectName(value);
              updateLegacyControl("projectName", value, "input");
            }}
          />
          <select
            value={language}
            aria-label="Linguagem do projecto"
            onChange={(event) => {
              const value = event.currentTarget.value;
              setLanguage(value);
              updateLegacyControl("language", value, "change");
            }}
          >
            <option value="html">HTML + CSS + JavaScript</option>
            <option value="javascript">JavaScript</option>
          </select>
          <button className="secondary" type="button" onClick={() => clickLegacyControl("saveBtn")}>
            {snapshot.saveLabel || "Guardar"}
          </button>
          {snapshot.runtimeBuildVisible && (
            <button className="secondary" type="button" onClick={() => clickLegacyControl("buildBtn")}>Build</button>
          )}
          {snapshot.runtimeStopVisible && (
            <button className="secondary" type="button" onClick={() => clickLegacyControl("stopRuntimeBtn")}>Parar</button>
          )}
          {snapshot.repositoryCommitVisible && (
            <button className="secondary repo-editor-commit-btn" type="button" onClick={() => clickLegacyControl("repoEditorCommitBtn")}>
              <span aria-hidden="true">●</span> Commit
            </button>
          )}
          <button className="primary" type="button" onClick={() => clickLegacyControl("runBtn")}>
            <span aria-hidden="true">▶</span> Executar
          </button>
        </div>
      </div>

      <div className="toolbar editor-react-toolbar" role="toolbar" aria-label="Ferramentas do editor">
        <label>
          <input
            type="checkbox"
            checked={snapshot.lineNumbers}
            onChange={(event) => updateLegacyControl("lineNumbers", event.currentTarget.checked, "change")}
          />
          Números de linhas
        </label>
        <button type="button" title="Expandir editor" aria-label="Expandir editor" onClick={() => clickLegacyControl("fullscreenBtn")}>
          <Icon name="maximize" size={16} /> <span>Tela cheia</span>
        </button>
        <button type="button" title="Diminuir tamanho do texto" aria-label="Diminuir texto" onClick={() => clickLegacyControl("fontMinus")}>
          <Icon name="minus" size={16} /> <span>Diminuir texto</span>
        </button>
        <button type="button" title="Aumentar tamanho do texto" aria-label="Aumentar texto" onClick={() => clickLegacyControl("fontPlus")}>
          <Icon name="plus" size={16} /> <span>Aumentar texto</span>
        </button>
        <button type="button" title="Formatar código" aria-label="Formatar código" onClick={() => clickLegacyControl("formatBtn")}>
          <Icon name="code" size={15} /> <span>Formatar</span>
        </button>
        <button id="editorDiagnosticsToggle" className="editor-diagnostics-toggle" type="button"
          title="Ver erros e avisos no código" aria-label="Ver erros e avisos no código"
          aria-controls="editorDiagnostics" aria-expanded="false"
          onClick={() => window.dispatchEvent(new CustomEvent("luzacode:editor-diagnostics-toggle"))}>
          <Icon name="alert-triangle" size={16} />
          <span>Erros</span>
          <span className="editor-error-count" data-editor-error-count hidden />
        </button>
        <button type="button" title="Limpar ficheiro actual" aria-label="Limpar ficheiro" onClick={() => clickLegacyControl("clearBtn")}>
          <Icon name="trash" size={15} /> <span>Limpar</span>
        </button>
        <span className="shortcut">Ctrl + Shift + S para guardar • Ctrl + Enter para executar • Esc para sair da tela cheia</span>
      </div>
    </div>
  );
}

function sortByName<T extends { name: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.name.localeCompare(b.name, "pt"));
}

export function EditorFileTree(): ReactNode {
  const snapshot = useEditorSnapshot();
  const expanded = new Set(snapshot.expandedFolderIds.map(String));

  function renderLevel(parentId: string | null, depth: number): ReactNode[] {
    const nodes: ReactNode[] = [];
    const folders = sortByName(snapshot.folders.filter((folder) => (folder.parentId || null) === (parentId || null)));
    const files = sortByName(snapshot.files.filter((file) => (file.parentId || null) === (parentId || null)));

    folders.forEach((folder) => {
      const isExpanded = expanded.has(String(folder.id));
      const isSelected = snapshot.selectedFolderId === String(folder.id);
      nodes.push(
        <button
          key={"folder-" + folder.id}
          className={"file-node folder-node" + (isSelected ? " active" : "")}
          style={{ paddingLeft: 9 + depth * 17 }}
          data-node-type="folder"
          data-node-id={folder.id}
          type="button"
          draggable="true"
          title="Arraste para mover esta pasta e todo o seu conteúdo"
          aria-expanded={isExpanded}
          data-drop-target="folder"
        >
          <span className="file-icon">
            <span className={isExpanded ? "editor-tree-chevron is-expanded" : "editor-tree-chevron"}>›</span>
          </span>
          <span className="file-name">{folder.name}</span>
          <span
            className="folder-import"
            role="button"
            tabIndex={0}
            title="Importar ficheiros para esta pasta"
            aria-label={"Importar ficheiros para " + folder.name}
            data-node-action="import"
            data-node-type="folder"
            data-node-id={folder.id}
          >↑</span>
          <span className="node-actions">
            <span role="button" tabIndex={0} title="Renomear" data-node-action="rename" data-node-type="folder" data-node-id={folder.id}>✎</span>
            <span role="button" tabIndex={0} title="Apagar" data-node-action="delete" data-node-type="folder" data-node-id={folder.id}>×</span>
          </span>
        </button>
      );
      if (isExpanded) nodes.push(...renderLevel(String(folder.id), depth + 1));
    });

    files.forEach((file) => {
      const isActive = snapshot.activeFileId === String(file.id);
      const cutPending = snapshot.cutFileId === String(file.id);
      nodes.push(
        <button
          key={"file-" + file.id}
          className={"file-node" + (isActive ? " active" : "") + (cutPending ? " cut-pending" : "")}
          style={{ paddingLeft: 9 + depth * 17 }}
          data-node-type="file"
          data-node-id={file.id}
          type="button"
          draggable="true"
          title="Arraste para uma pasta ou use Ctrl+X e Ctrl+V"
        >
          <span className="file-icon"><Icon name={file.binary ? "file" : "code"} size={15} /></span>
          <span className="file-name">{file.name}{snapshot.editorDirty && isActive ? " •" : ""}</span>
          <span className="node-actions">
            <span role="button" tabIndex={0} title="Duplicar" data-node-action="duplicate" data-node-type="file" data-node-id={file.id}>⧉</span>
            <span role="button" tabIndex={0} title="Renomear" data-node-action="rename" data-node-type="file" data-node-id={file.id}>✎</span>
            <span role="button" tabIndex={0} title="Apagar" data-node-action="delete" data-node-type="file" data-node-id={file.id}>×</span>
          </span>
        </button>
      );
    });

    return nodes;
  }

  const nodes = renderLevel(null, 0);
  return (
    <>
      {nodes.length > 0
        ? nodes
        : <div className="file-empty">Este projecto ainda não tem ficheiros.<br />Use “＋ Ficheiro” para começar.</div>}
    </>
  );
}

export function EditorFileTabs(): ReactNode {
  const snapshot = useEditorSnapshot();
  const openFiles = snapshot.files.filter((file) => snapshot.openFileIds.includes(String(file.id)));

  return (
    <>
      {openFiles.map((file) => (
        <button
          key={file.id}
          className={"file-tab" + (snapshot.activeFileId === String(file.id) ? " active" : "")}
          data-tab-id={file.id}
          role="tab"
          type="button"
          aria-selected={snapshot.activeFileId === String(file.id)}
          title={file.name}
        >
          <span className="tab-icon"><Icon name={file.binary ? "file" : "code"} size={13} /></span>
          <span className="tab-name">{file.name}</span>
          {snapshot.editorDirty && snapshot.activeFileId === String(file.id) && <span className="dirty">●</span>}
        </button>
      ))}
    </>
  );
}
