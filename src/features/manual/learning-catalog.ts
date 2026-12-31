import { coreLearningTracks } from "./learning-core.ts";
import { frameworkLearningTracks } from "./learning-frameworks.ts";
import { platformLearningTracks } from "./learning-platform.ts";
export * from "./learning-types.ts";
export const learningTracks = [
  ...coreLearningTracks,
  ...frameworkLearningTracks,
  ...platformLearningTracks
];
export function findLearningTrack(trackId: string) {
  return learningTracks.find((track) => track.id === trackId);
}
export function findLearningLesson(trackId: string, lessonId: string) {
  const track = findLearningTrack(trackId);
  if (!track) return null;
  for (const currentModule of track.modules) {
    const currentLesson = currentModule.lessons.find((item) => item.id === lessonId);
    if (currentLesson) return { track, module: currentModule, lesson: currentLesson };
  }
  return null;
}
