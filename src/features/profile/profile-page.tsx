import type { ReactNode } from "react";
import { Icon } from "../../shared/ui/icon";

function ProfileCard({ eyebrow, title, children, action }: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className="profile-content-card">
      <div className="profile-card-heading">
        <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function ProfessionalProfilePage() {
  const openPage = (page: "projects" | "settings") => {
    document.querySelector<HTMLButtonElement>(`.nav-item[data-page="${page}"]`)?.click();
  };

  return (
    <div className="professional-profile-shell profile-react-v3">
      <header className="professional-profile-header">
        <div className="professional-profile-cover" id="professionalProfileCover">
          <img id="professionalProfileCoverImage" alt="Imagem de capa do perfil" hidden />
          <div className="professional-profile-cover-shade" />
          <label className="profile-cover-change" htmlFor="profileCoverInput" id="profileCoverChangeLabel">
            <Icon name="image" size={16} /><span>Alterar capa</span>
          </label>
          <input id="profileCoverInput" type="file" accept="image/jpeg,image/png,image/webp,image/avif" hidden />
        </div>
        <div className="professional-profile-identity">
          <div className="professional-profile-avatar-wrap">
            <img id="professionalProfileAvatarImage" alt="Fotografia do perfil" hidden />
            <span id="professionalProfileAvatarInitials">L</span>
            <label className="profile-avatar-change" htmlFor="profileAvatarInput" id="profileAvatarChangeLabel" title="Alterar fotografia">
              <Icon name="camera" size={15} />
            </label>
            <input id="profileAvatarInput" type="file" accept="image/jpeg,image/png,image/webp,image/avif" hidden />
          </div>
          <div className="professional-profile-name">
            <span className="eyebrow">PERFIL PROFISSIONAL</span>
            <h1 id="professionalProfileDisplayName">O teu perfil</h1>
            <p id="professionalProfileUsername">@utilizador</p>
            <span className="profile-visibility-badge" id="professionalProfileVisibilityBadge">Perfil privado</span>
          </div>
          <div className="professional-profile-actions">
            <button className="secondary" type="button" id="profileEditBtn"><Icon name="user" size={16} /> Editar perfil</button>
            <button className="secondary" type="button" id="profileShareBtn"><Icon name="link" size={16} /> Copiar link</button>
            <button className="secondary" type="button" id="profileReturnOwnBtn" hidden>O meu perfil</button>
            <button className="secondary" type="button" onClick={() => openPage("settings")}><Icon name="settings" size={16} /> Definições</button>
          </div>
        </div>
      </header>

      <p className="professional-profile-status" id="professionalProfileStatus" role="status" aria-live="polite" />

      <section className="professional-profile-stats" aria-label="Estatísticas do perfil">
        <article><span>Projectos</span><strong id="profileStatProjects">0</strong></article>
        <article><span>Favoritos</span><strong id="profileStatFavorites">0</strong></article>
        <article><span>Ficheiros</span><strong id="profileStatFiles">0</strong></article>
        <article><span>Tecnologias</span><strong id="profileStatTechnologies">0</strong></article>
      </section>

      <div className="professional-profile-grid">
        <div className="professional-profile-main">
          <ProfileCard eyebrow="SOBRE" title="Biografia">
            <p id="professionalProfileBio" className="profile-bio-text">Adiciona uma breve apresentação ao teu perfil.</p>
            <div className="profile-fact-row"><span>Nível de programação</span><strong id="professionalProfileLevel">Não definido</strong></div>
          </ProfileCard>
          <ProfileCard eyebrow="COMPETÊNCIAS" title="Tecnologias">
            <div id="professionalProfileTechnologies" className="profile-chip-list"><span className="profile-empty-inline">Ainda não foram adicionadas tecnologias.</span></div>
          </ProfileCard>
          <ProfileCard eyebrow="ÁREAS DE FOCO" title="Especialidades">
            <div id="professionalProfileSpecialties" className="profile-chip-list"><span className="profile-empty-inline">Adiciona as tuas especialidades.</span></div>
          </ProfileCard>
          <ProfileCard eyebrow="PRÓXIMOS PASSOS" title="Objectivos">
            <div id="professionalProfileGoals" className="profile-goal-list"><span className="profile-empty-inline">Ainda não foram definidos objectivos.</span></div>
          </ProfileCard>
          <ProfileCard eyebrow="PRESENÇA ONLINE" title="Links externos">
            <div id="professionalProfileLinks" className="profile-external-links"><span className="profile-empty-inline">Ainda não foram adicionados links.</span></div>
          </ProfileCard>
          <ProfileCard
            eyebrow="PORTFÓLIO"
            title="Os meus projectos"
            action={<button className="secondary profile-small-action" type="button" data-go="projects" onClick={() => openPage("projects")}>Ver todos <Icon name="arrow" size={14} /></button>}
          >
            <p id="profileProjectsDescription" className="profile-projects-description">Escolhe os projectos que queres destacar no teu perfil.</p>
            <div id="professionalProfileProjects" className="professional-profile-projects"><div className="profile-empty-inline">Os teus projectos aparecerão aqui.</div></div>
          </ProfileCard>
        </div>

        <aside className="professional-profile-sidebar">
          <section className="profile-content-card profile-privacy-card" id="profilePrivacyPanel">
            <div className="profile-card-heading"><div><span className="eyebrow">CONTROLO DE VISIBILIDADE</span><h2>Privacidade</h2></div><Icon name="shield" size={20} /></div>
            <p className="profile-privacy-intro">Decide o que outras pessoas com conta LUZACODE podem consultar. O email nunca é publicado.</p>
            <label className="profile-privacy-global">
              <span><strong>Perfil público</strong><small>Permite encontrar e consultar o teu perfil através do link.</small></span>
              <input id="profilePrivacyProfile" type="checkbox" data-profile-privacy="profile" role="switch" />
            </label>
            <div className="profile-privacy-fields">
              <label><span>Nome de apresentação</span><input type="checkbox" data-profile-privacy="display_name" role="switch" /></label>
              <label><span>Fotografia</span><input type="checkbox" data-profile-privacy="avatar" role="switch" /></label>
              <label><span>Imagem de capa</span><input type="checkbox" data-profile-privacy="cover" role="switch" /></label>
              <label><span>Biografia</span><input type="checkbox" data-profile-privacy="bio" role="switch" /></label>
              <label><span>Nível de programação</span><input type="checkbox" data-profile-privacy="programming_level" role="switch" /></label>
              <label><span>Tecnologias</span><input type="checkbox" data-profile-privacy="technologies" role="switch" /></label>
              <label><span>Especialidades</span><input type="checkbox" data-profile-privacy="specialties" role="switch" /></label>
              <label><span>Objectivos</span><input type="checkbox" data-profile-privacy="goals" role="switch" /></label>
              <label><span>Links externos</span><input type="checkbox" data-profile-privacy="links" role="switch" /></label>
              <label><span>Projectos destacados</span><input type="checkbox" data-profile-privacy="projects" role="switch" /></label>
            </div>
            <p className="profile-privacy-footnote">Os ficheiros e o código dos projectos nunca são mostrados no perfil público.</p>
          </section>
        </aside>
      </div>
    </div>
  );
}
