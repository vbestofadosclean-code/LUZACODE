import { Icon } from "../../shared/ui/icon";

export type AiScope = "global" | "project" | "learning";

function AttachMenu({ scope }: { scope: AiScope }) {
  const project = scope === "project";
  return (
    <div id={project ? "projectAiAttachMenu" : "aiAttachMenu"} className="ai-attach-menu" hidden>
      <button type="button" {...(project ? { "data-project-ai-attach": "photo" } : { "data-ai-attach": "photo" })}>
        <span><Icon name="image" size={17} /></span>
        <strong>Fotos</strong>
        <small>Adicionar imagens</small>
      </button>
      <button type="button" className="ai-attach-item" {...(project ? { "data-project-ai-attach": "file" } : { "data-ai-attach": "file" })}>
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
      {project && (
        <>
          <div className="ai-attach-menu-divider" />
          <div className="ai-attach-menu-heading">Ferramentas do projecto</div>
          <button type="button" data-ai-task="diagnose">
            <span><Icon name="activity" size={17} /></span>
            <strong>Diagnosticar projecto</strong>
            <small>Analisar a estrutura e os pontos críticos.</small>
          </button>
          <button type="button" data-ai-task="errors">
            <span><Icon name="search" size={17} /></span>
            <strong>Identificar erros</strong>
            <small>Procurar problemas no código autorizado.</small>
          </button>
          <button type="button" data-ai-task="convert">
            <span><Icon name="refresh-cw" size={17} /></span>
            <strong>Converter código</strong>
            <small>Preparar uma conversão para outro formato.</small>
          </button>
        </>
      )}
      <div className="ai-attach-menu-divider" />
      <div className="ai-attach-menu-heading">Modo</div>
      <button type="button" className="ai-mode-option" data-ai-mode="basic" aria-pressed="false">
        <span><Icon name="gauge" size={17} /></span>
        <strong>Modo - Básico</strong>
      </button>
      <button type="button" className="ai-mode-option" data-ai-mode="normal" aria-pressed="true">
        <span><Icon name="sliders-horizontal" size={17} /></span>
        <strong>Modo - Normal</strong>
      </button>
      <button type="button" className="ai-mode-option" data-ai-mode="advanced" aria-pressed="false">
        <span><Icon name="sparkles" size={17} /></span>
        <strong>Modo - Avançado</strong>
      </button>
    </div>
  );
}

function ChatMenu({ scope }: { scope: AiScope }) {
  const project = scope === "project";
  const learning = scope === "learning";
  const drawerId = project ? "projectAiMenuDrawer" : learning ? "learningAiMenuDrawer" : "aiMenuDrawer";
  const historyId = project ? "projectAiHistoryList" : learning ? "learningAiHistoryList" : "aiHistoryList";
  const title = project ? "Centro de controlo do projecto" : learning ? "Menu do Professor IA" : "Centro de controlo do LUZACODE AI";
  const assistantTitle = project ? "Assistente do projecto" : learning ? "Professor IA" : "LUZACODE AI";
  const contextText = project
    ? "Controlos e conversas deste projecto."
    : learning
      ? "A tua área de aprendizagem."
      : "Controla acessos, integrações e conversas da conta.";

  return (
    <>
      <button type="button" className="ai-menu-backdrop" data-ai-close-menu={scope} aria-label="Fechar menu" hidden />
      <aside className="ai-menu-drawer ai-react-drawer ai-control-center-drawer" id={drawerId} aria-label={title} hidden>
        <div className="ai-menu-drawer-heading ai-control-center-heading">
          <div className="ai-control-center-brand">
            <span className="ai-react-drawer-mark"><Icon name={learning ? "graduation-cap" : "sparkles"} size={18} /></span>
            <div>
              <small>CENTRO DE CONTROLO</small>
              <strong>{assistantTitle}</strong>
              <p>{contextText}</p>
            </div>
          </div>
          <button type="button" data-ai-close-menu={scope} aria-label="Fechar menu"><Icon name="plus" size={17} /></button>
        </div>

        <button type="button" className="ai-menu-new-chat ai-control-center-new-chat" data-ai-new-chat={scope}>
          <span><Icon name="plus" size={17} /></span>
          <span className="ai-control-center-new-copy"><strong>Nova conversa</strong><small>Começar uma conversa separada</small></span>
          <Icon name="arrow" size={16} />
        </button>

        {!learning && (
          <section className="ai-menu-control-section" aria-label="Controlos da IA">
            <div className="ai-menu-section-heading">
              <span>CONTROLAR A IA</span>
              <small>{project ? "Âmbito do projecto" : "Âmbito da conta"}</small>
            </div>
            <div className="ai-menu-control-grid">
              {!project && (
                <button type="button" className="ai-menu-control-item" data-ai-open-plugins>
                  <span className="ai-menu-control-icon"><Icon name="plug" size={17} /></span>
                  <span><strong>Plugins e integrações</strong><small>Contas ligadas e serviços</small></span>
                  <Icon name="chevron-right" size={15} />
                </button>
              )}
              <button type="button" className="ai-menu-control-item" data-ai-open-activity={scope}>
                <span className="ai-menu-control-icon"><Icon name="clock" size={17} /></span>
                <span><strong>Histórico de actividades</strong><small>Acções e respectivos resultados</small></span>
                <Icon name="chevron-right" size={15} />
              </button>
              <button type="button" className="ai-menu-control-item" data-ai-open-permissions={scope}>
                <span className="ai-menu-control-icon"><Icon name="shield" size={17} /></span>
                <span><strong>Permissões e acessos</strong><small>O que esta IA pode consultar ou executar</small></span>
                <Icon name="chevron-right" size={15} />
              </button>
            </div>
          </section>
        )}

        <section className="ai-menu-conversations" aria-label="Conversas e histórico">
          <div className="ai-menu-section-heading ai-menu-conversations-heading">
            <span>{learning ? "CONVERSAS DE APRENDIZAGEM" : "CONVERSAS"}</span>
            <small>Recentes e anteriores</small>
          </div>
          <label className="ai-history-search ai-control-center-search">
            <Icon name="search" size={15} />
            <input
              type="search"
              id={project ? "projectAiHistorySearch" : learning ? "learningAiHistorySearch" : "aiHistorySearch"}
              placeholder="Pesquisar conversas"
              aria-label="Pesquisar conversas"
            />
            <kbd>/</kbd>
          </label>
          <div id={historyId} className="ai-history-list ai-control-center-history" aria-label={project ? "Conversas deste projecto" : learning ? "Conversas de aprendizagem" : "Conversas da conta"} />
        </section>

        <div className="ai-menu-drawer-footer ai-control-center-footer">
          <span className="ai-control-center-footer-mark"><Icon name={learning ? "book" : "lock"} size={14} /></span>
          <p>{learning
            ? "O Professor IA recebe apenas o contexto da lição e as mensagens desta conversa. Não acede aos teus projectos, ficheiros ou Plugins."
            : project
              ? "As permissões deste espaço são independentes das permissões globais. As operações importantes continuam a exigir confirmação."
              : "As permissões são separadas por capacidade. As credenciais nunca são apresentadas à IA e as operações importantes exigem confirmação."}</p>
        </div>
      </aside>
    </>
  );
}

export function AiChatExperience({ scope }: { scope: AiScope }) {
  const project = scope === "project";
  const learning = scope === "learning";
  const messagesId = project ? "projectAiMessages" : learning ? "learningAiMessages" : "aiMessages";
  const welcomeId = project ? "projectAiWelcomePanel" : learning ? "learningAiWelcomePanel" : "aiWelcomePanel";
  const composerId = project ? "projectAiComposer" : learning ? "learningAiComposer" : "aiComposer";
  const sendId = project ? "projectAiSendBtn" : learning ? "learningAiSendBtn" : "aiSendBtn";
  const plusId = project ? "projectAiPlusBtn" : learning ? "learningAiPlusBtn" : "aiPlusBtn";
  const attachmentId = project ? "projectAiAttachmentTray" : learning ? "learningAiAttachmentTray" : "aiAttachmentTray";
  const photoInputId = project ? "projectAiPhotoInput" : learning ? "learningAiPhotoInput" : "globalAiPhotoInput";
  const fileInputId = project ? "projectAiFileInput" : learning ? "learningAiFileInput" : "globalAiFileInput";
  const scopeName = scope;

  return (
    <div className={project ? "ai-app-shell ai-project-shell ai-react-v4 ai-react-v5 ai-react-v6 ai-react-v7 ai-react-v8" : learning ? "ai-app-shell ai-learning-shell ai-react-v4 ai-react-v5 ai-react-v6 ai-react-v7 ai-react-v8" : "ai-app-shell ai-global-shell ai-react-v4 ai-react-v5 ai-react-v6 ai-react-v7 ai-react-v8"} data-ai-scope={scopeName}>
      <section className="ai-chat-panel" aria-label={project ? "Conversa sobre este projecto" : learning ? "Conversa com o Professor IA de Aprendizagem" : "Conversa com LUZACODE AI"}>
        <header className="ai-chat-header ai-react-header">
          <button type="button" className="ai-menu-toggle" data-ai-toggle-menu={scope} aria-label="Abrir menu da IA" aria-expanded="false" aria-controls={project ? "projectAiMenuDrawer" : learning ? "learningAiMenuDrawer" : "aiMenuDrawer"}>
            <span /><span /><span />
          </button>
          <div className="ai-chat-identity">
            <span className="ai-chat-avatar"><Icon name={learning ? "graduation-cap" : "sparkles"} size={19} /></span>
            <div>
              <strong>{learning ? "Professor IA" : "LUZACODE AI"}</strong>
              <small>{project ? <span id="projectAiContextName">Projecto actual</span> : learning ? "Tutor de programação" : "Assistente de desenvolvimento"}</small>
            </div>
          </div>
          {project
            ? <span className="ai-scope-chip" id="projectAiBranchChip">Projecto actual</span>
            : learning
              ? <span className="ai-react-context-chip"><Icon name="shield" size={13} /> Aprendizagem isolada</span>
              : <span className="ai-react-context-chip"><Icon name="shield" size={13} /> Assistente principal</span>}
          <button
            type="button"
            className="ai-header-new-chat"
            data-ai-new-chat={scope}
            aria-label="Iniciar nova conversa"
            title="Nova conversa"
          >
            <Icon name="plus" size={16} />
            <span>Nova conversa</span>
          </button>
        </header>

        <div id={welcomeId} className="ai-welcome-panel ai-react-welcome">
          <span className="ai-react-welcome-kicker">{project ? "CONTEXTO DO PROJECTO" : learning ? "APRENDER COM ORIENTAÇÃO" : "O TEU ASSISTENTE DE DESENVOLVIMENTO"}</span>
          <div className="ai-welcome-orb"><Icon name={learning ? "graduation-cap" : "sparkles"} size={27} /></div>
          <h2>{project ? "Vamos trabalhar neste projecto." : learning ? "Vamos aprender passo a passo." : "Em que posso ajudar?"}</h2>
          <p>{project
            ? "Faz perguntas sobre este projecto, pede ajuda com o código ou planeia a próxima funcionalidade."
            : learning
              ? "Pede uma explicação mais simples, uma pista para o exercício ou uma revisão do teu raciocínio. O professor adapta a explicação ao nível e à lição que estás a estudar."
              : "Conversa sobre programação, aprendizagem e os teus projectos. Podes pedir explicações, ideias e sugestões de código."}</p>
          {!learning && (
            <div className="ai-v5-prompt-grid" aria-label={project ? "Sugestões para este projecto" : "Sugestões para a IA principal"}>
              {project ? (
                <>
                  <button type="button" data-ai-prompt="Com base apenas no contexto autorizado deste projecto, explica a sua estrutura e os principais ficheiros.">
                    <span className="ai-v5-prompt-icon"><Icon name="code" size={17} /></span>
                    <span className="ai-v5-prompt-copy"><strong>Compreender o código</strong><small>Explora a estrutura e os ficheiros autorizados.</small></span>
                  </button>
                  <button type="button" data-ai-prompt="Ajuda-me a rever o código deste projecto. Identifica possíveis problemas e explica como posso corrigi-los.">
                    <span className="ai-v5-prompt-icon"><Icon name="search" size={17} /></span>
                    <span className="ai-v5-prompt-copy"><strong>Rever o projecto</strong><small>Procura problemas e oportunidades de melhoria.</small></span>
                  </button>
                  <button type="button" data-ai-prompt="Ajuda-me a planear uma funcionalidade para este projecto. Divide o trabalho em passos claros.">
                    <span className="ai-v5-prompt-icon"><Icon name="sparkles" size={17} /></span>
                    <span className="ai-v5-prompt-copy"><strong>Planear uma funcionalidade</strong><small>Transforma uma ideia num plano de trabalho.</small></span>
                  </button>
                  <button type="button" data-ai-prompt="Analisa a organização actual deste projecto e sugere melhorias sem alterar ficheiros.">
                    <span className="ai-v5-prompt-icon"><Icon name="folder" size={17} /></span>
                    <span className="ai-v5-prompt-copy"><strong>Organizar o projecto</strong><small>Recebe sugestões sem aplicar alterações.</small></span>
                  </button>
                </>
              ) : (
                <>
                  <button type="button" data-ai-prompt="Ajuda-me a planear um novo projecto no LUZACODE. Começa por clarificar o objectivo, as tecnologias e os passos principais.">
                    <span className="ai-v5-prompt-icon"><Icon name="folder" size={17} /></span>
                    <span className="ai-v5-prompt-copy"><strong>Planear um projecto</strong><small>Define o objectivo e as tecnologias.</small></span>
                  </button>
                  <button type="button" data-ai-prompt="Explica-me um conceito de programação de forma simples, com um exemplo prático.">
                    <span className="ai-v5-prompt-icon"><Icon name="book" size={17} /></span>
                    <span className="ai-v5-prompt-copy"><strong>Explicar código</strong><small>Aprende com exemplos claros.</small></span>
                  </button>
                  <button type="button" data-ai-prompt="Ajuda-me a comparar formas de resolver um problema e indica vantagens, limitações e boas práticas.">
                    <span className="ai-v5-prompt-icon"><Icon name="sparkles" size={17} /></span>
                    <span className="ai-v5-prompt-copy"><strong>Melhorar uma solução</strong><small>Compara abordagens e boas práticas.</small></span>
                  </button>
                  <button type="button" data-ai-prompt="Ajuda-me a transformar esta ideia numa lista organizada de tarefas e etapas.">
                    <span className="ai-v5-prompt-icon"><Icon name="code" size={17} /></span>
                    <span className="ai-v5-prompt-copy"><strong>Organizar tarefas</strong><small>Divide a ideia em passos possíveis.</small></span>
                  </button>
                </>
              )}
            </div>
          )}
          <div className="ai-react-prompt-note">
            <span><Icon name={learning ? "book" : project ? "code" : "graduation-cap"} size={16} /></span>
            <small>{project
              ? "A IA utiliza apenas o contexto e as permissões deste projecto."
              : learning
                ? "Só recebe o contexto da lição seleccionada e as mensagens desta conversa. Não lê os teus projectos nem ficheiros."
                : "Anexa um projecto quando quiseres que a IA analise o seu contexto."}</small>
          </div>
          {learning && <div className="ai-learning-prompts">
            <button type="button" data-ai-prompt="Explica este conceito de outra forma, com um exemplo simples.">Explica de outra forma</button>
            <button type="button" data-ai-prompt="Dá-me uma pista para começar o exercício, sem resolver tudo.">Dá-me uma pista</button>
            <button type="button" data-ai-prompt="Faz três perguntas curtas para confirmar se percebi a lição.">Testa o que aprendi</button>
          </div>}
        </div>

        <div id={messagesId} className="ai-messages ai-react-messages" role="log" aria-live="polite" aria-label={project ? "Mensagens do projecto" : learning ? "Mensagens de aprendizagem" : "Mensagens da conversa"} hidden />

        <div className="ai-composer-area ai-react-composer-area">
          {!project && !learning && <div id="aiAttachedProjects" className="ai-attached-projects" hidden />}
          {!learning && <div id={attachmentId} className="ai-attachment-tray" aria-live="polite" />}
          <div className="ai-composer-card ai-react-composer">
            {!learning && <div className="ai-composer-toolbar">
              <div className="ai-attach-wrap">
                <button type="button" className="ai-plus-btn ai-react-plus" id={plusId} aria-label="Adicionar anexo" aria-expanded="false" aria-controls={project ? "projectAiAttachMenu" : "aiAttachMenu"}>
                  <Icon name="plus" size={19} />
                </button>
                <AttachMenu scope={scope} />
              </div>
              <span className="ai-react-composer-hint" aria-label={project ? "Anexos deste projecto" : "Anexos e projectos opcionais"} title={project ? "Anexos deste projecto" : "Anexos e projectos opcionais"}><Icon name="paperclip" size={13} /></span>
            </div>}
            <textarea id={composerId} rows={1} maxLength={8000} placeholder={project ? "Escreve uma mensagem sobre este projecto..." : learning ? "Pergunta sobre a lição, o exemplo ou o exercício..." : "Escreve a tua mensagem para o LUZACODE AI..."} aria-label={learning ? "Escrever pergunta ao Professor IA" : project ? "Escrever mensagem sobre o projecto" : "Escrever mensagem para a IA principal"} />
            <div className="ai-composer-bottom ai-react-composer-bottom">
              <button type="button" id={sendId} className="ai-send-btn ai-react-send" disabled aria-label="Enviar mensagem"><Icon name="send" size={17} /></button>
            </div>
          </div>
          <p className="ai-react-footer-note">{project
            ? "As alterações ao projecto exigem as permissões correspondentes e confirmação."
            : learning
              ? "O Professor IA não executa o teu código nem acede ao Editor. Usa as explicações e testa o exemplo em separado."
              : "A IA só acede aos projectos e ficheiros que as tuas permissões autorizam."}</p>
        </div>
      </section>
      <ChatMenu scope={scope} />
      {!learning && <>
        <input id={photoInputId} type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple hidden />
        <input id={fileInputId} type="file" accept=".txt,.md,.markdown,.json,.html,.htm,.css,.js,.mjs,.ts,.tsx,.jsx,.py,.xml,.yaml,.yml,.csv,.sql,.log,.svg,.sh,.toml,.ini,.config,.gitignore,.env.example" multiple hidden />
      </>}
    </div>
  );
}
