import assert from "node:assert/strict";
import { learningTracks, findLearningTrack, findLearningLesson } from "../src/features/manual/learning-catalog.ts";

const required = [
  "html","css","javascript","typescript","python",
  "react","nextjs","vue","tailwind",
  "vite","node","threejs","phaser","chartjs","gsap",
  "supabase","firebase","neon","mongodb"
];
const ids = new Set(learningTracks.map(track => track.id));
for (const id of required) assert.equal(ids.has(id), true, "Percurso em falta: " + id);
assert.equal(learningTracks.length, required.length, "O catálogo deve conter cada percurso uma só vez.");

let lessonCount = 0;
let exerciseCount = 0;
for (const track of learningTracks) {
  assert.ok(track.name && track.description && track.outcome, track.id + " tem metadados incompletos.");
  assert.ok(track.modules.length >= 3, track.id + " precisa de módulos para os três níveis.");
  const levels = new Set(track.modules.map(item => item.level));
  for (const level of ["beginner","intermediate","advanced"]) {
    assert.equal(levels.has(level), true, track.id + " não cobre o nível " + level);
  }
  for (const module of track.modules) {
    assert.ok(module.title && module.description);
    assert.ok(module.lessons.length >= 2, module.id + " precisa de lições.");
    for (const lesson of module.lessons) {
      lessonCount += 1;
      assert.ok(lesson.title && lesson.objective, lesson.id + " sem título/objectivo.");
      assert.ok(Array.isArray(lesson.steps) && lesson.steps.length >= 3, lesson.id + " não tem explicação passo a passo.");
      assert.ok(lesson.steps.every(step => typeof step === "string" && step.trim().length > 0), lesson.id + " tem passos inválidos.");
      assert.ok(lesson.exampleLanguage && lesson.exampleCode.trim().length > 0, lesson.id + " sem exemplo de código.");
      assert.ok(lesson.expectedResult.trim().length > 0, lesson.id + " sem resultado esperado.");
      assert.ok(lesson.exercise.trim().length > 0 && lesson.exerciseSteps.length >= 2, lesson.id + " sem exercício.");
      assert.ok(lesson.hint.trim().length > 0 && lesson.acceptance.length > 0, lesson.id + " sem orientação/critério.");
      exerciseCount += 1;
    }
  }
  assert.ok(track.project.title && track.project.objective);
  assert.ok(track.project.milestones.length >= 4, track.id + " precisa de marcos do projecto.");
  assert.ok(track.project.recommendedFiles.length >= 1);
}
assert.equal(findLearningTrack("html")?.name,"HTML");
assert.equal(findLearningTrack("typescript")?.name,"TypeScript");
assert.equal(findLearningLesson("react", "react-component")?.lesson.title,"O primeiro componente");
assert.equal(findLearningLesson("react","missing"),null);
assert.equal(findLearningTrack("not-a-track"),undefined);
process.stdout.write("Learning Studio — "+learningTracks.length+" tecnologias, "+lessonCount+" lições, "+exerciseCount+" exercícios e projectos finais: aprovado.\n");
