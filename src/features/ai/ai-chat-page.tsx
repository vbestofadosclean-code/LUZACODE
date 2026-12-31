import { Icon } from "../../shared/ui/icon";

type AiScope = "global" | "project";

function AttachMenu({ scope }: { scope: AiScope }) {
  const project = scope === "project";
  return (
    <div id={project ? "projectAiAttachMenu" : "aiAttachMenu"} className="ai-attach-menu" hidden>
      <button type="button" {...(project ? { "data-project-ai-attach": "photo" } : { "data-ai-attach": "photo" })}>
        <span><Icon name="image" size={17} /></span>
        <strong>Fotos</strong>
        <small>Adicionar imagens</small>
      </button>
      <button type="button" {...(project ? { "data-project-ai-attach": "file" } : { "data-ai-attach": "file" })}>
        <span><Icon name="file" size={17} /></span>
        <strong>Ficheiros</strong>
        <small>Código e documentos de texto</small>
      </button>
      {!project && (
        <button type="button" data-ai-attach="project">
          <span><Icon name="folder" size={17} /></span>
          <strong>Projecto</strong>
          <small>Escolher projecto para analisar</small>
        </button>
      )}
    </div>
  );
}

function ChatMenu({ scope }: { scope: AiScope }) {
  const project = scope === "project";
  const drawerId = project ? "projectAiMenuDrawer" : "aiMenuDrawer";
  const title = project ? "Menu deste projecto" : "Menu do LUZACODE AI";

  return (
    <>
      <button
        type="button"
        className="ai-menu-backdrop"
        data-ai-close-menu={scope}
        aria-label="Fechar menu"
        hidden
      />
      <aside className="ai-menu-drawer ai-react-drawer" id={drawerId} aria-label={title} hidden>
        <div className="ai-menu-drawer-heading">
          <div className="ai-react-drawer-title">
            <span className="ai-react-drawer-mark"><Icon name="sparkles" size={17} /></span>
            <strong>{project ? "Assistente do projecto" : "LUZACODE AI"}</strong>
          </div>
          <button type="button" data-ai-close-menu={scope} aria-label="Fechar menu"><Icon name="plus" size={17} /></button>
        </div>
        <button type="button" className="ai-menu-new-chat" data-ai-new-chat={scope}>
          <span><Icon name="plus" size={17} /></span> Nova conversa
        </button>
        {!project && (
          <button type="button" className="ai-menu-permissions ai-menu-plugins" data-ai-open-plugins>
            <span><Icon name="plug" size={17} /></span> Plugins
          </button>
        )}
        <div className="ai-menu-section-label">CONVERSAS</div>
        {!project && (
          <label className="ai-history-search">
            <Icon name="search" size={15} />
            <input type="search" id="aiHistorySearch" placeholder="Pesquisar conversas" aria-label="Pesquisar conversas" />
          </label>
        )}
        <div
          id={project ? "projectAiHistoryList" : "aiHistoryList"}
          className="ai-history-list"
          aria-label={project ? "Conversas deste projecto" : "Conversas anteriores"}
        />
        <div className="ai-menu-drawer-footer">
          <button type="button" className="ai-menu-permissions" data-ai-open-permissions={scope}>
            <span><Icon name="shield" size={17} /></span> Permissões da IA
          </button>
          <p>{project
            ? "A IA mantém o foco neste projecto. As permissões deste espaço são independentes das permissões globais."
            : "As conversas são separadas por conta. Não envies palavras-passe, tokens ou credenciais."}</p>
        </div>
      </aside>
    </>
  );
}

export function AiChatExperience({ scope }: { scope: AiScope }) {
  const project = scope === "project";
  const messagesId = project ? "projectAiMessages" : "aiMessages";
  const welcomeId = project ? "projectAiWelcomePanel" : "aiWelcomePanel";
  const composerId = project ? "projectAiComposer" : "aiComposer";
  const sendId = project ? "projectAiSendBtn" : "aiSendBtn";
  const plusId = project ? "projectAiPlusBtn" : "aiPlusBtn";
  const attachmentId = project ? "projectAiAttachmentTray" : "aiAttachmentTray";
  const photoInputId = project ? "projectAiPhotoInput" : "globalAiPhotoInput";
  const fileInputId = project ? "projectAiFileInput" : "globalAiFileInput";
  const scopeName = project ? "project" : "global";

  return (
    <div className={project ? "ai-app-shell ai-project-shell ai-react-v4" : "ai-app-shell ai-global-shell ai-react-v4"} data-ai-scope={scopeName}>
      <section className="ai-chat-panel" aria-label={project ? "Conversa com LUZACODE AI sobre este projecto" : "Conversa com LUZACODE AI"}>
        <header className="ai-chat-header ai-react-header">
          <button
            type="button"
            className="ai-menu-toggle"
            data-ai-toggle-menu={scope}
            aria-label="Abrir menu da IA"
            aria-expanded="false"
            aria-controls={project ? "projectAiMenuDrawer" : "aiMenuDrawer"}
          >
            <span /><span /><span />
          </button>
          <div className="ai-chat-identity">
            <span className="ai-chat-avatar"><Icon name="sparkles" size={19} /></span>
            <div>
              <strong>LUZACODE AI</strong>
              <small>{project ? <span id="projectAiContextName">Projecto actual</span> : "Assistente de desenvolvimento"}</small>
            </div>
          </div>
          {project
            ? <span className="ai-scope-chip" id="projectAiBranchChip">Projecto actual</span>
            : <span className="ai-react-context-chip"><Icon name="shield" size={13} /> Assistente principal</span>}
        </header>

        <div id={welcomeId} className="ai-welcome-panel ai-react-welcome">
          <span className="ai-react-welcome-kicker">{project ? "CONTEXTO DO PROJECTO" : "O TEU ASSISTENTE DE DESENVOLVIMENTO"}</span>
          <div className="ai-welcome-orb"><Icon name="sparkles" size={27} /></div>
          <h2>{project ? "Vamos trabalhar neste projecto." : "Em que posso ajudar?"}</h2>
          <p>{project
            ? "Faz perguntas sobre este projecto, pede ajuda com o código ou planeia a próxima funcionalidade."
            : "Conversa sobre programação, aprendizagem e os teus projectos. Podes pedir explicações, ideias e sugestões de código."}</p>
          <div className="ai-react-prompt-note">
            <span><Icon name={project ? "code" : "graduation-cap"} size={16} /></span>
            <small>{project
              ? "A IA utiliza apenas o contexto e as permissões deste projecto."
              : "Anexa um projecto quando quiseres que a IA analise o seu contexto."}</small>
          </div>
        </div>

        <div id={messagesId} className="ai-messages ai-react-messages" role="log" aria-live="polite" aria-label={project ? "Mensagens do projecto" : "Mensagens da conversa"} hidden />

        <div className="ai-composer-area ai-react-composer-area">
          {!project && <div id="aiAttachedProjects" className="ai-attached-projects" hidden />}
          <div id={attachmentId} className="ai-attachment-tray" aria-live="polite" />
          <div className="ai-composer-card ai-react-composer">
            <div className="ai-composer-toolbar">
              <div className="ai-attach-wrap">
                <button
                  type="button"
                  className="ai-plus-btn ai-react-plus"
                  id={plusId}
                  aria-label="Adicionar anexo"
                  aria-expanded="false"
                  aria-controls={project ? "projectAiAttachMenu" : "aiAttachMenu"}
                >
                  <Icon name="plus" size={19} />
                </button>
                <AttachMenu scope={scope} />
              </div>
              <span className="ai-react-composer-hint"><Icon name="paperclip" size={13} /> {project ? "Anexos deste projecto" : "Anexos e projectos opcionais"}</span>
            </div>
            <textarea
              id={composerId}
              rows={2}
              maxLength={8000}
              placeholder={project ? "Escreve uma mensagem sobre este projecto..." : "Escreve a tua mensagem para o LUZACODE AI..."}
              aria-label="Escrever mensagem"
            />
            <div className="ai-composer-bottom ai-react-composer-bottom">
              <small>Enter para enviar · Shift + Enter para nova linha</small>
              <button type="button" id={sendId} className="ai-send-btn ai-react-send" disabled aria-label="Enviar mensagem">
                <Icon name="send" size={17} />
              </button>
            </div>
          </div>
          <p className="ai-react-footer-note">{project
            ? "As alterações ao projecto exigem as permissões correspondentes e confirmação."
            : "A IA só acede aos projectos e ficheiros que as tuas permissões autorizam."}</p>
        </div>
      </section>
      <ChatMenu scope={scope} />
      <input id={photoInputId} type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple hidden />
      <input
        id={fileInputId}
        type="file"
        accept=".txt,.md,.markdown,.json,.html,.htm,.css,.js,.mjs,.ts,.tsx,.jsx,.py,.xml,.yaml,.yml,.csv,.sql,.log,.svg,.sh,.toml,.ini,.config,.gitignore,.env.example"
        multiple
        hidden
      />
    </div>
  );
}
