import assert from "node:assert/strict";
import {
  normalizeLearningProgress,
  emptyTrackProgress,
  setLessonCompleted,
  setExerciseCompleted,
  setProjectMilestoneCompleted,
  setLastLearningLesson,
  getTrackProgress,
  getLearningOverview
} from "../src/features/manual/learning-progress.ts";
import { learningTracks } from "../src/features/manual/learning-catalog.ts";

const html=learningTracks.find(track=>track.id==="html");
assert.ok(html);
let map=normalizeLearningProgress({legacy:null,bad:[],html:{
  completedLessons:["html-document","html-document",null,7],
  completedExercises:["html-document"],
  projectMilestones:{"0":true,"1":"yes","2":false},
  lastLessonId:"html-document",
  updatedAt:"2026-12-31T12:00:00.000Z"
}});
assert.deepEqual(map.html.completedLessons,["html-document"]);
assert.deepEqual(map.html.projectMilestones,{"0":true,"2":false});
assert.equal(map.html.completedExercises.length,1);
assert.equal(map.bad,undefined);
assert.deepEqual(emptyTrackProgress(),{
  completedLessons:[],completedExercises:[],projectMilestones:{},lastLessonId:null,updatedAt:""
});

map=setLessonCompleted(map,"html","html-headings",true,"2026-12-31T12:01:00.000Z");
map=setLessonCompleted(map,"html","html-headings",true,"2026-12-31T12:02:00.000Z");
assert.equal(map.html.completedLessons.filter(id=>id==="html-headings").length,1);
map=setLessonCompleted(map,"html","html-document",false,"2026-12-31T12:03:00.000Z");
assert.equal(map.html.completedLessons.includes("html-document"),false);
map=setExerciseCompleted(map,"html","html-headings",true,"2026-12-31T12:04:00.000Z");
assert.equal(map.html.completedExercises.includes("html-headings"),true);
map=setProjectMilestoneCompleted(map,"html","0",true,"2026-12-31T12:05:00.000Z");
assert.equal(map.html.projectMilestones["0"],true);
map=setProjectMilestoneCompleted(map,"html","0",false,"2026-12-31T12:06:00.000Z");
assert.equal(map.html.projectMilestones["0"],false);
map=setLastLearningLesson(map,"html","html-forms","2026-12-31T12:07:00.000Z");
assert.equal(map.html.lastLessonId,"html-forms");
assert.equal(map.html.updatedAt,"2026-12-31T12:07:00.000Z");

const stats=getTrackProgress(html,map.html);
assert.equal(stats.totalLessons,6);
assert.equal(stats.totalExercises,6);
assert.equal(stats.totalMilestones,html.project.milestones.length);
assert.ok(stats.percent>=0&&stats.percent<=100);
assert.equal(stats.completedLessons,0);
assert.equal(stats.completedExercises,1);
const overview=getLearningOverview(learningTracks,{html:map.html});
assert.equal(overview.totalLessons,learningTracks.reduce((sum,track)=>sum+track.modules.reduce((n,item)=>n+item.lessons.length,0),0));
assert.equal(overview.completedLessons,0);
assert.equal(overview.tracks.length,learningTracks.length);
assert.ok(overview.percent>=0&&overview.percent<=100);
process.stdout.write("Learning Studio — normalização, sincronização local, conclusão de lições/exercícios/projectos e estatísticas: aprovado.\n");
