import { DashboardPage } from "./features/dashboard/dashboard-page";
import { ProjectsPage } from "./features/projects/projects-page";
import { ManualPage } from "./features/manual/manual-page";
import { ProfessionalProfilePage } from "./features/profile/profile-page";
import { SettingsHeader, SettingsNavigation } from "./features/settings/settings-page";
import { AiChatExperience } from "./features/ai/ai-chat-page";
import { EditorHeaderToolbar, EditorFileTree, EditorFileTabs } from "./features/editor/editor-page";
import { installEditorDomain } from "./features/editor/editor-domain";
import { installEditorHistory } from "./features/editor/editor-history";
import { installEditorTabs } from "./features/editor/editor-tabs";
import { installEditorProjectLifecycle } from "./features/editor/editor-project";
import { installEditorPersistence } from "./features/editor/editor-persistence";
import { installEditorFiles } from "./features/editor/editor-files";
import { installEditorDocument } from "./features/editor/editor-document";
import { installEditorRuntime } from "./features/editor/editor-runtime";
import { mountReactIsland } from "./react/mount-island";

import "./features/dashboard/dashboard.css";
import "./features/projects/projects.css";
import "./features/manual/manual.css";
import "./features/profile/profile.css";
import "./features/settings/settings.css";
import "./features/ai/ai-chat.css";
import "./features/editor/editor.css";

function mountIsland(id: string, node: Parameters<typeof mountReactIsland>[1]): void {
  const container = document.getElementById(id);
  if (container) mountReactIsland(container, node);
}

installEditorDomain(window);
installEditorHistory(window);
installEditorTabs(window);
installEditorProjectLifecycle(window);
installEditorPersistence(window);
installEditorFiles(window);
installEditorDocument(window);
installEditorRuntime(window);

function startReactPages(): void {
  mountIsland("dashboardReactIsland", <DashboardPage />);
  mountIsland("projectsReactIsland", <ProjectsPage />);
  mountIsland("manualReactIsland", <ManualPage />);
  mountIsland("profileReactIsland", <ProfessionalProfilePage />);
  mountIsland("settingsHeaderReactIsland", <SettingsHeader />);
  mountIsland("settingsNavReactIsland", <SettingsNavigation />);
  mountIsland("aiReactIsland", <AiChatExperience scope="global" />);
  mountIsland("projectAiReactIsland", <AiChatExperience scope="project" />);
  mountIsland("learningAiReactIsland", <AiChatExperience scope="learning" />);
  mountIsland("editorReactIsland", <EditorHeaderToolbar />);
  mountIsland("editorFileTreeReactIsland", <EditorFileTree />);
  mountIsland("editorFileTabsReactIsland", <EditorFileTabs />);

  // Reaproveita os dados e controladores existentes depois de os pontos React
  // estarem montados, sem duplicar chamadas Supabase ou regras de privacidade.
  window.updateAccountUI?.();
  window.renderProjects?.();
  window.renderManual?.();
  window.renderProfessionalProfile?.();
  window.luzaAiRebind?.();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startReactPages, { once: true });
} else {
  startReactPages();
}
