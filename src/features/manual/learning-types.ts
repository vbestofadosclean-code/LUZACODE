export type LearningLevel = "beginner" | "intermediate" | "advanced";
export interface LearningLesson {
  id: string;
  title: string;
  objective: string;
  steps: string[];
  exampleLanguage: string;
  exampleCode: string;
  expectedResult: string;
  exercise: string;
  exerciseSteps: string[];
  hint: string;
  acceptance: string[];
}
export interface LearningModule {
  id: string;
  title: string;
  level: LearningLevel;
  description: string;
  lessons: LearningLesson[];
}
export interface LearningProject {
  id: string;
  title: string;
  description: string;
  objective: string;
  milestones: string[];
  recommendedFiles: string[];
}
export interface LearningTrack {
  id: string;
  name: string;
  category: string;
  description: string;
  prerequisite: string;
  outcome: string;
  modules: LearningModule[];
  project: LearningProject;
}
export const learningLevelLabels: Record<LearningLevel,string> = {
  beginner:"Iniciante", intermediate:"Intermédio", advanced:"Avançado"
};
export function lesson(id:string,title:string,objective:string,steps:string[],exampleLanguage:string,exampleCode:string,expectedResult:string,exercise:string,exerciseSteps:string[],hint:string,acceptance:string|string[]):LearningLesson {
  return {id,title,objective,steps,exampleLanguage,exampleCode,expectedResult,exercise,exerciseSteps,hint,acceptance:Array.isArray(acceptance)?acceptance:[acceptance]};
}
export function module(id:string,title:string,level:LearningLevel,description:string,lessons:LearningLesson[]):LearningModule {
  return {id,title,level,description,lessons};
}
