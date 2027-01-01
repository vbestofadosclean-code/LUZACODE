const fs = require("node:fs");
const assert = require("node:assert/strict");

const html = fs.readFileSync("index.html", "utf8");
const app = fs.readFileSync("app.js", "utf8");
const profile = fs.readFileSync("profile.js", "utf8");
const css = fs.readFileSync("style.css", "utf8");

const ids = [
  "profile","professionalProfileCover","professionalProfileCoverImage",
  "professionalProfileAvatarImage","profileAvatarInput","profileCoverInput",
  "professionalProfileDisplayName","professionalProfileUsername",
  "professionalProfileBio","professionalProfileTechnologies",
  "professionalProfileSpecialties","professionalProfileGoals",
  "professionalProfileLinks","professionalProfileProjects",
  "profileStatProjects","profileStatFavorites","profileStatFiles",
  "profilePrivacyPanel","profilePrivacyProfile","profileEditModal",
  "profileEditForm","profileShareBtn"
];
for (const id of ids) assert.match(html,new RegExp('id="'+id+'"'),"Elemento de perfil em falta: "+id);
for (const key of ["profile","display_name","avatar","cover","bio","programming_level","technologies","specialties","goals","links","projects"]) {
  assert.ok(html.includes('data-profile-privacy="'+key+'"'),"Privacidade individual em falta: "+key);
}
assert.match(html,/Ver perfil profissional/);
assert.ok(html.indexOf('src="profile.js"') < html.indexOf('src="app.js"'),"O módulo do perfil tem de ser carregado antes do router.");
assert.match(app,/if\(id==="profile"\)/);
assert.match(app,/loadPublicProfessionalProfile/);
assert.match(profile,/get_public_profile/);
assert.match(profile,/profile-media/);
assert.match(profile,/user-avatars/);
assert.match(profile,/featured_project_ids/);
assert.match(profile,/profileCompressImage/);
assert.match(profile,/profileSafeUrl/);
assert.match(profile,/createSignedUrl/);
assert.match(profile,/profilePublicMode/);
assert.match(css,/\.professional-profile-grid/);
assert.match(css,/\.profile-privacy-fields/);
assert.match(css,/@media\(max-width:600px\)/);
console.log("Fase 4 Perfil: interface, privacidade, projectos, Storage e responsividade — aprovado.");
