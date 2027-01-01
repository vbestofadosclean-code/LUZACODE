import { useEffect, useState } from "react";
import { Icon, type IconName } from "../../shared/ui/icon";

type SettingsCategory = {
  id: string;
  number: string;
  label: string;
  icon: IconName;
  description: string;
};

const panelIds: Record<string, string> = { account: "settingsPanelAccount", appearance: "settingsPanelAppearance", editor: "settingsPanelEditor", ai: "settingsPanelAI", notifications: "settingsPanelNotifications", "privacy-security": "settingsPanelPrivacy", integrations: "settingsPanelIntegrations", storage: "settingsPanelStorage", accessibility: "settingsPanelAccessibility", about: "settingsPanelAbout" };

const categories: SettingsCategory[] = [
  { id: "account", number: "01", label: "Conta", icon: "user", description: "Dados da conta e perfil" },
  { id: "appearance", number: "02", label: "Aparência", icon: "palette", description: "Tema e apresentação" },
  { id: "editor", number: "03", label: "Editor", icon: "code", description: "Preferências de código" },
  { id: "ai", number: "04", label: "Inteligência artificial", icon: "sparkles", description: "Comportamento da IA" },
  { id: "notifications", number: "05", label: "Notificações", icon: "bell", description: "Alertas e avisos" },
  { id: "privacy-security", number: "06", label: "Privacidade e segurança", icon: "shield", description: "Protecção da conta" },
  { id: "integrations", number: "07", label: "Integrações", icon: "plug", description: "Serviços conectados" },
  { id: "storage", number: "08", label: "Armazenamento e dados", icon: "hard-drive", description: "Dados e cópias" },
  { id: "accessibility", number: "09", label: "Acessibilidade", icon: "accessibility", description: "Conforto de utilização" },
  { id: "about", number: "10", label: "Sobre o LUZACODE", icon: "info", description: "Versão e informação" }
];

function getActivePanel(): string {
  return document.querySelector<HTMLElement>("[data-settings-panel].active")?.dataset.settingsPanel ?? "account";
}

export function SettingsHeader() {
  return (
    <>
      <div className="page-head settings-page-head">
        <div>
          <span className="eyebrow">CONTA E PREFERÊNCIAS</span>
          <h1>Definições</h1>
          <p>Controla a tua conta e personaliza o funcionamento do LUZACODE.</p>
        </div>
        <span id="settingsSyncStatus" className="settings-sync-status" role="status" aria-live="polite">Preferências neste dispositivo</span>
      </div>
      <section className="settings-card account-profile-card settings-account-summary settings-react-account-summary">
        <div className="profile-avatar-large" id="profileAvatar">L</div>
        <div className="profile-account-copy">
          <span className="eyebrow">CONTA ACTUAL</span>
          <h2 id="profileDisplayName">A sua conta</h2>
          <p id="profileEmail">Sem sessão iniciada</p>
          <span className="profile-account-state" id="profileAccountState">Sessão não iniciada</span>
        </div>
        <button className="secondary account-action" id="accountBtnSettings" type="button" onClick={() => document.getElementById("accountBtn")?.click()}>Entrar</button>
      </section>
    </>
  );
}

export function SettingsNavigation() {
  const [active, setActive] = useState(getActivePanel);

  useEffect(() => {
    const sync = (event: Event) => {
      const detail = (event as CustomEvent<{ name?: string }>).detail;
      setActive(detail?.name || getActivePanel());
    };
    window.addEventListener("luzacode:settings-category-changed", sync);
    return () => window.removeEventListener("luzacode:settings-category-changed", sync);
  }, []);

  return (
    <div className="settings-react-nav">
      <div className="settings-react-nav-heading">
        <span>PERSONALIZAR</span>
        <strong>Preferências</strong>
      </div>
      {categories.map((category) => (
        <button
          type="button"
          key={category.id}
          className={active === category.id ? "settings-category active" : "settings-category"}
          role="tab"
          aria-selected={active === category.id}
          aria-controls={panelIds[category.id]}
          data-settings-tab={category.id}
          tabIndex={active === category.id ? 0 : -1}
          onClick={(event) => {
            event.stopPropagation();
            setActive(category.id);
            window.luzaSettingsOpenCategory?.(category.id);
            if (window.matchMedia("(max-width:900px)").matches) {
              window.requestAnimationFrame(() => {
                document.getElementById(panelIds[category.id] || "settingsPanelAccount")?.scrollIntoView({ behavior: "auto", block: "start" });
              });
            }
          }}
        >
          <span className="settings-category-number">{category.number}</span>
          <Icon className="settings-category-icon" name={category.icon} size={17} />
          <span className="settings-category-label">{category.label}</span>
        </button>
      ))}
      <p className="settings-react-nav-note">As alterações são guardadas nas preferências desta conta.</p>
    </div>
  );
}
