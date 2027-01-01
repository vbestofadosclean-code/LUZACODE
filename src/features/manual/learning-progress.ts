import type { LearningTrack, LearningLevel } from "./learning-types.ts";

export interface LearningTrackProgress {
  completedLessons: string[];
  completedExercises: string[];
  projectMilestones: Record<string, boolean>;
  lastLessonId: string | null;
  updatedAt: string;
}
export type LearningProgressMap = Record<string, LearningTrackProgress>;

function uniqueStrings(value: unknown): string[] {
  return Array.isArray(value)
    ? [...new Set(value.filter((item): item is string => typeof item === "string" && item.length > 0 && item.length <= 160))]
    : [];
}
export function normalizeLearningProgress(value: unknown): LearningProgressMap {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const result: LearningProgressMap = {};
  for (const [trackId, raw] of Object.entries(value as Record<string, unknown>)) {
    if (!trackId || trackId.length > 100 || !raw || typeof raw !== "object" || Array.isArray(raw)) continue;
    const item = raw as Record<string, unknown>;
    const rawMilestones = item.projectMilestones;
    const milestones: Record<string, boolean> = {};
    if (rawMilestones && typeof rawMilestones === "object" && !Array.isArray(rawMilestones)) {
      for (const [id, done] of Object.entries(rawMilestones as Record<string, unknown>)) {
        if (id.length <= 160 && typeof done === "boolean") milestones[id] = done;
      }
    }
    result[trackId] = {
      completedLessons: uniqueStrings(item.completedLessons),
      completedExercises: uniqueStrings(item.completedExercises),
      projectMilestones: milestones,
      lastLessonId: typeof item.lastLessonId === "string" ? item.lastLessonId.slice(0,160) : null,
      updatedAt: typeof item.updatedAt === "string" ? item.updatedAt.slice(0,40) : ""
    };
  }
  return result;
}
export function emptyTrackProgress(): LearningTrackProgress {
  return { completedLessons:[], completedExercises:[], projectMilestones:{}, lastLessonId:null, updatedAt:"" };
}
function updateTrack(
  map: LearningProgressMap,
  trackId: string,
  transform: (current: LearningTrackProgress) => LearningTrackProgress,
  now = new Date().toISOString()
): LearningProgressMap {
  if (!trackId || trackId.length > 100) return map;
  const current = map[trackId] || emptyTrackProgress();
  return { ...map, [trackId]: { ...transform(current), updatedAt:now } };
}
function setInList(list: string[], id: string, completed: boolean): string[] {
  const next = list.filter((item) => item !== id);
  return completed ? [...next, id] : next;
}
export function setLessonCompleted(map: LearningProgressMap, trackId: string, lessonId: string, completed: boolean): LearningProgressMap {
  return updateTrack(map, trackId, (current) => ({
    ...current,
    completedLessons:setInList(current.completedLessons, lessonId, completed),
    lastLessonId:lessonId
  }));
}
export function setExerciseCompleted(map: LearningProgressMap, trackId: string, lessonId: string, completed: boolean): LearningProgressMap {
  return updateTrack(map, trackId, (current) => ({
    ...current,
    completedExercises:setInList(current.completedExercises, lessonId, completed),
    lastLessonId:lessonId
  }));
}
export function setProjectMilestoneCompleted(map: LearningProgressMap, trackId: string, milestoneId: string, completed: boolean): LearningProgressMap {
  return updateTrack(map, trackId, (current) => ({
    ...current,
    projectMilestones:{ ...current.projectMilestones, [milestoneId]:completed }
  }));
}
export function setLastLearningLesson(map: LearningProgressMap, trackId: string, lessonId: string, now = new Date().toISOString()): LearningProgressMap {
  return updateTrack(map, trackId, (current) => ({ ...current, lastLessonId:lessonId }), now);
}
export function getTrackProgress(track: LearningTrack, progress?: LearningTrackProgress | null) {
  const current = progress || emptyTrackProgress();
  const lessons = track.modules.flatMap((item) => item.lessons);
  const completedLessons = lessons.filter((item) => current.completedLessons.includes(item.id)).length;
  const completedExercises = lessons.filter((item) => current.completedExercises.includes(item.id)).length;
  const completedMilestones = track.project.milestones.filter((_, index) => current.projectMilestones[String(index)] === true).length;
  const total = lessons.length * 2 + track.project.milestones.length;
  const completed = completedLessons + completedExercises + completedMilestones;
  return {
    completedLessons,
    totalLessons:lessons.length,
    completedExercises,
    totalExercises:lessons.length,
    completedMilestones,
    totalMilestones:track.project.milestones.length,
    completed,
    total,
    percent:total ? Math.round(completed / total * 100) : 0
  };
}
export function getLearningOverview(tracks: LearningTrack[], progress: LearningProgressMap) {
  const stats = tracks.map((track) => ({ trackId:track.id, ...getTrackProgress(track, progress[track.id]) }));
  const completed = stats.reduce((sum, item) => sum + item.completed, 0);
  const total = stats.reduce((sum, item) => sum + item.total, 0);
  return {
    completed,
    total,
    percent:total ? Math.round(completed / total * 100) : 0,
    completedLessons:stats.reduce((sum,item)=>sum+item.completedLessons,0),
    totalLessons:stats.reduce((sum,item)=>sum+item.totalLessons,0),
    completedTracks:stats.filter((item)=>item.percent===100).length,
    tracks:stats
  };
}
export const learningLevelOrder: LearningLevel[] = ["beginner","intermediate","advanced"];
