import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { Icon } from "../../shared/ui/icon";
import { AiChatExperience } from "../ai/ai-chat-page";
import {
  findLearningLesson,
  findLearningTrack,
  learningTracks,
  learningLevelLabels,
  type LearningLevel,
  type LearningTrack
} from "./learning-catalog";
import {
  emptyTrackProgress,
  getLearningOverview,
  getTrackProgress,
  normalizeLearningProgress,
  setExerciseCompleted,
  setLastLearningLesson,
  setLessonCompleted,
  setProjectMilestoneCompleted,
  type LearningProgressMap
} from "./learning-progress";

type LearningView = "explore" | "progress" | "ai";
const levelOptions: Array<{ id: "all" | LearningLevel; label: string }> = [
  { id:"all", label:"Todos os níveis" },
  { id:"beginner", label:"Iniciante" },
  { id:"intermediate", label:"Intermédio" },
  { id:"advanced", label:"Avançado" }
];

function readProgress(): LearningProgressMap {
  return normalizeLearningProgress(window.LuzaCodeReactBridge?.getLearningProgress?.() ?? {});
}
function progressLabel(percent:number):string {
  return percent >= 100 ? "Concluído" : percent > 0 ? "Em progresso" : "Por começar";
}

function TrackCard({ track, progress, onOpen }: {
  track:LearningTrack;
  progress:LearningProgressMap[string] | undefined;
  onOpen:()=>void;
}) {
  const stats = getTrackProgress(track, progress);
  return (
    <button className="learning-track-card" type="button" onClick={onOpen}>
      <div className="learning-track-card-top">
        <span className="learning-track-category">{track.category}</span>
        <span className="learning-track-levels">3 níveis</span>
      </div>
      <span className="learning-track-mark">{track.name.slice(0,2).toUpperCase()}</span>
      <strong>{track.name}</strong>
      <p>{track.description}</p>
      <div className="learning-track-meta">
        <span><Icon name="book-open" size={14}/>{track.modules.reduce((sum,item)=>sum+item.lessons.length,0)} lições</span>
        <span>{stats.percent}% concluído</span>
      </div>
      <div className="learning-progress-track"><span style={{width:stats.percent+"%"}}/></div>
      <span className="learning-track-footer">{progressLabel(stats.percent)} <Icon name="arrow-right" size={15}/></span>
    </button>
  );
}

function LessonStatus({ done }: { done:boolean }) {
  return <span className={done ? "learning-lesson-status is-done" : "learning-lesson-status"}>{done ? <Icon name="check" size={13}/> : <Icon name="circle" size={11}/>}</span>;
}

export function ManualPage() {
  const [view,setView] = useState<LearningView>("explore");
  const [search,setSearch] = useState("");
  const [category,setCategory] = useState("all");
  const [level,setLevel] = useState<"all"|LearningLevel>("all");
  const [selectedTrackId,setSelectedTrackId] = useState("");
  const [selectedLessonId,setSelectedLessonId] = useState<string|null>(null);
  const [progress,setProgress] = useState<LearningProgressMap>(readProgress);
  const [notice,setNotice] = useState("");

  useEffect(() => {
    const refresh = () => setProgress(readProgress());
    window.addEventListener("luzacode:learning-progress-updated",refresh);
    window.addEventListener("luzacode:manual-updated",refresh);
    return () => {
      window.removeEventListener("luzacode:learning-progress-updated",refresh);
      window.removeEventListener("luzacode:manual-updated",refresh);
    };
  },[]);

  const categories = useMemo(() => ["all",...new Set(learningTracks.map(track=>track.category))],[ ]);
  const visibleTracks = useMemo(() => {
    const query=search.trim().toLocaleLowerCase("pt");
    return learningTracks.filter(track => {
      if(category!=="all"&&track.category!==category)return false;
      if(level!=="all"&&!track.modules.some(item=>item.level===level))return false;
      if(!query)return true;
      const content = [
        track.name,track.description,track.category,track.prerequisite,track.outcome,
        ...track.modules.flatMap(item=>[item.title,item.description,...item.lessons.flatMap(lesson=>[lesson.title,lesson.objective,lesson.exercise])])
      ].join(" ").toLocaleLowerCase("pt");
      return content.includes(query);
    });
  },[search,category,level]);

  const track = findLearningTrack(selectedTrackId);
  const lessonInfo = selectedLessonId ? findLearningLesson(selectedTrackId,selectedLessonId) : null;
  const currentProgress = progress[selectedTrackId] || emptyTrackProgress();
  const overview = getLearningOverview(learningTracks,progress);
  const allLessons = track?.modules.flatMap(item=>item.lessons) || [];
  const currentLesson = lessonInfo?.lesson || null;
  const currentModule = lessonInfo?.module || null;
  const isLessonDone = currentLesson ? currentProgress.completedLessons.includes(currentLesson.id) : false;
  const isExerciseDone = currentLesson ? currentProgress.completedExercises.includes(currentLesson.id) : false;

  const persist = (next:LearningProgressMap, trackId:string) => {
    setProgress(next);
    window.LuzaCodeReactBridge?.saveLearningProgress?.(trackId,next[trackId] || emptyTrackProgress());
  };
  const selectTrack = (id:string) => {
    setSelectedTrackId(id);
    setSelectedLessonId(null);
    setView("explore");
    setNotice("");
    const item=findLearningTrack(id);
    const last=progress[id]?.lastLessonId;
    if(item&&last&&!findLearningLesson(id,last))setSelectedLessonId(null);
  };
  const selectLesson = (trackId:string, lessonId:string) => {
    setSelectedTrackId(trackId);
    setSelectedLessonId(lessonId);
    const next=setLastLearningLesson(progress,trackId,lessonId);
    persist(next,trackId);
  };
  const updateLesson = (completed:boolean) => {
    if(!currentLesson)return;
    persist(setLessonCompleted(progress,selectedTrackId,currentLesson.id,completed),selectedTrackId);
  };
  const updateExercise = (completed:boolean) => {
    if(!currentLesson)return;
    persist(setExerciseCompleted(progress,selectedTrackId,currentLesson.id,completed),selectedTrackId);
  };
  const updateMilestone = (index:number,completed:boolean) => {
    if(!track)return;
    persist(setProjectMilestoneCompleted(progress,selectedTrackId,String(index),completed),selectedTrackId);
  };
  const openLearningAI = (preferredTrack?:LearningTrack) => {
    const learningTrack = preferredTrack || track;
    if(!learningTrack)return;
    const context = currentLesson && currentModule ? {
      technology:learningTrack.name,
      level:learningLevelLabels[currentModule.level],
      module:currentModule.title,
      lesson:currentLesson.title,
      objective:currentLesson.objective,
      steps:currentLesson.steps,
      exampleLanguage:currentLesson.exampleLanguage,
      exampleCode:currentLesson.exampleCode,
      exercise:currentLesson.exercise,
      exerciseSteps:currentLesson.exerciseSteps,
      hint:currentLesson.hint,
      acceptance:currentLesson.acceptance
    } : {
      technology:learningTrack.name,
      level:"Percurso de aprendizagem",
      module:"Percurso completo",
      lesson:"Orientação geral",
      objective:learningTrack.outcome,
      steps:[learningTrack.description,learningTrack.prerequisite],
      exampleLanguage:"",
      exampleCode:"",
      exercise:learningTrack.project.description,
      exerciseSteps:learningTrack.project.milestones,
      hint:"Ajuda a escolher a próxima lição e explica os conceitos necessários.",
      acceptance:["O plano está dividido em etapas curtas e verificáveis."]
    };
    window.LuzaCodeReactBridge?.setLearningAIContext?.(context);
    setView("ai");
    window.setTimeout(() => window.dispatchEvent(new CustomEvent("luzacode:learning-ai-open")),0);
  };
  const openEditor = () => {
    if(!currentLesson)return;
    window.LuzaCodeReactBridge?.useLearningExample?.(currentLesson.exampleCode,currentLesson.exampleLanguage);
    setNotice("Exemplo aberto no Editor. Cria uma cópia do projecto antes de fazer alterações maiores.");
  };
  const copyExample = async () => {
    if(!currentLesson)return;
    try {
      await navigator.clipboard.writeText(currentLesson.exampleCode);
      setNotice("Exemplo copiado.");
    } catch {
      setNotice("A cópia automática não está disponível neste navegador.");
    }
  };

  return (
    <div className="learning-studio">
      <header className="learning-studio-header">
        <div>
          <span className="eyebrow">CENTRO DE APRENDIZAGEM</span>
          <h1>Manual de programação</h1>
          <p>Aprende por tecnologia, nível e lição. Pratica no Editor e acompanha o teu progresso.</p>
        </div>
        <div className="learning-studio-header-stat">
          <span><Icon name="graduation-cap" size={19}/></span>
          <strong>{overview.percent}%</strong>
          <small>progresso total</small>
        </div>
      </header>

      <nav className="learning-main-tabs" aria-label="Áreas de aprendizagem">
        <button type="button" className={view==="explore"?"is-active":""} onClick={()=>setView("explore")}><Icon name="compass" size={17}/> Explorar</button>
        <button type="button" className={view==="progress"?"is-active":""} onClick={()=>setView("progress")}><Icon name="chart-no-axes-column-increasing" size={17}/> O meu progresso</button>
        <button type="button" className={view==="ai"?"is-active":""} onClick={()=>openLearningAI()}><Icon name="bot" size={17}/> Professor IA</button>
      </nav>

      <section className="learning-ai-embedded" hidden={view!=="ai"}>
        <div className="learning-ai-explainer">
          <span><Icon name="shield-check" size={17}/></span>
          <p><strong>Professor IA de Aprendizagem</strong> — explica passo a passo, dá pistas progressivas e ajuda a rever o teu código. Esta IA não recebe os teus ficheiros nem acede aos teus projectos.</p>
        </div>
        <AiChatExperience scope="learning"/>
      </section>

      {view==="explore" && (
        <>
          {selectedLessonId && track && currentLesson && currentModule ? (
            <div className="learning-lesson-page">
              <button className="learning-back-link" type="button" onClick={()=>setSelectedLessonId(null)}><Icon name="chevron-left" size={16}/> Voltar a {track.name}</button>
              <div className="learning-lesson-heading">
                <span className="learning-track-category">{track.name} · {learningLevelLabels[currentModule.level]}</span>
                <h2>{currentLesson.title}</h2>
                <p>{currentLesson.objective}</p>
                <div className="learning-lesson-heading-actions">
                  <button type="button" className="secondary" onClick={openLearningAI}><Icon name="bot" size={16}/> Perguntar ao Professor IA</button>
                  <button type="button" className="primary" onClick={openEditor}><Icon name="code" size={16}/> Abrir no Editor</button>
                </div>
              </div>
              <div className="learning-lesson-layout">
                <aside className="learning-lesson-toc">
                  <strong>Conteúdo do percurso</strong>
                  {track.modules.map(item=>(
                    <div className="learning-toc-module" key={item.id}>
                      <span>{learningLevelLabels[item.level]}</span>
                      {item.lessons.map(one=>(
                        <button type="button" key={one.id} className={one.id===currentLesson.id?"is-active":""} onClick={()=>selectLesson(track.id,one.id)}>
                          <LessonStatus done={currentProgress.completedLessons.includes(one.id)}/>
                          {one.title}
                        </button>
                      ))}
                    </div>
                  ))}
                </aside>
                <main className="learning-lesson-content">
                  <article className="learning-content-card">
                    <h3><Icon name="list-ordered" size={18}/> Explicação passo a passo</h3>
                    <ol className="learning-step-list">
                      {currentLesson.steps.map((step,index)=><li key={index}><span>{index+1}</span><p>{step}</p></li>)}
                    </ol>
                  </article>
                  <article className="learning-content-card">
                    <div className="learning-content-title-row"><h3><Icon name="code" size={18}/> Exemplo de código</h3><span>{currentLesson.exampleLanguage.toUpperCase()}</span></div>
                    <pre className="learning-code-block"><code>{currentLesson.exampleCode}</code></pre>
                    <p className="learning-result"><strong>O que deves observar:</strong> {currentLesson.expectedResult}</p>
                    <div className="learning-code-actions">
                      <button type="button" className="secondary" onClick={()=>void copyExample()}><Icon name="copy" size={15}/> Copiar código</button>
                      <button type="button" className="secondary" onClick={openEditor}><Icon name="code" size={15}/> Abrir no Editor</button>
                    </div>
                  </article>
                  <article className="learning-content-card learning-exercise-card">
                    <span className="learning-card-eyebrow">AGORA É A TUA VEZ</span>
                    <h3><Icon name="target" size={18}/> Exercício prático</h3>
                    <p>{currentLesson.exercise}</p>
                    <ol>{currentLesson.exerciseSteps.map((step,index)=><li key={index}>{step}</li>)}</ol>
                    <details className="learning-hint">
                      <summary><Icon name="lightbulb" size={16}/> Preciso de uma pista</summary>
                      <p>{currentLesson.hint}</p>
                    </details>
                    <div className="learning-acceptance">
                      <strong>Confirma antes de concluir</strong>
                      {currentLesson.acceptance.map((item,index)=><p key={index}><Icon name="check-circle" size={15}/>{item}</p>)}
                    </div>
                    <div className="learning-completion-actions">
                      <button type="button" className={isExerciseDone?"secondary":"primary"} onClick={()=>updateExercise(!isExerciseDone)}>
                        <Icon name={isExerciseDone?"check":"check-circle"} size={16}/>{isExerciseDone?"Exercício concluído":"Marcar exercício concluído"}
                      </button>
                      <button type="button" className={isLessonDone?"secondary":"primary"} onClick={()=>updateLesson(!isLessonDone)}>
                        <Icon name={isLessonDone?"check":"book-check"} size={16}/>{isLessonDone?"Lição concluída":"Concluir lição"}
                      </button>
                    </div>
                  </article>
                  <div className="learning-next-actions">
                    <button type="button" className="secondary" onClick={openLearningAI}><Icon name="bot" size={16}/> Pedir explicação ao Professor IA</button>
                    <button type="button" className="primary" onClick={()=>{
                      const index=allLessons.findIndex(item=>item.id===currentLesson.id);
                      const next=allLessons[index+1];
                      if(next)selectLesson(track.id,next.id);
                      else {setSelectedLessonId(null);setNotice("Chegaste ao fim deste percurso. Continua com o projecto de aprendizagem.");}
                    }}>Próxima lição <Icon name="arrow-right" size={15}/></button>
                  </div>
                </main>
              </div>
              {notice && <p className="learning-inline-notice" role="status">{notice}</p>}
            </div>
          ) : track ? (
            <div className="learning-track-detail">
              <button type="button" className="learning-back-link" onClick={()=>{setSelectedTrackId("");setSelectedLessonId(null);}}><Icon name="chevron-left" size={16}/> Todos os percursos</button>
              <header className="learning-track-detail-head">
                <div className="learning-track-detail-mark">{track.name.slice(0,2).toUpperCase()}</div>
                <div><span className="learning-track-category">{track.category}</span><h2>{track.name}</h2><p>{track.description}</p></div>
              </header>
              <div className="learning-track-outcomes">
                <div><span>Pré-requisitos</span><strong>{track.prerequisite}</strong></div>
                <div><span>O que vais aprender</span><strong>{track.outcome}</strong></div>
                <div><span>Progresso</span><strong>{getTrackProgress(track,progress[track.id]).percent}%</strong></div>
              </div>
              {track.modules.map(item=>(
                <section className="learning-module" key={item.id}>
                  <header><div><span className={"learning-level-chip level-"+item.level}>{learningLevelLabels[item.level]}</span><h3>{item.title}</h3><p>{item.description}</p></div><span>{item.lessons.length} lições</span></header>
                  <div className="learning-module-lessons">
                    {item.lessons.map(one=>(
                      <button type="button" className="learning-module-lesson" key={one.id} onClick={()=>selectLesson(track.id,one.id)}>
                        <LessonStatus done={(progress[track.id]?.completedLessons||[]).includes(one.id)}/>
                        <span><strong>{one.title}</strong><small>{one.objective}</small></span>
                        <Icon name="chevron-right" size={16}/>
                      </button>
                    ))}
                  </div>
                </section>
              ))}
              <section className="learning-project-card">
                <div className="learning-project-heading"><span><Icon name="folder-kanban" size={20}/></span><div><span className="learning-card-eyebrow">PROJECTO DE APRENDIZAGEM</span><h3>{track.project.title}</h3><p>{track.project.description}</p></div></div>
                <p className="learning-project-objective">{track.project.objective}</p>
                <div className="learning-project-milestones">
                  {track.project.milestones.map((item,index)=>(
                    <label key={index} className="learning-milestone">
                      <input type="checkbox" checked={!!progress[track.id]?.projectMilestones?.[String(index)]} onChange={event=>updateMilestone(index,event.target.checked)}/>
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
                <div className="learning-project-files"><strong>Ficheiros sugeridos</strong><div>{track.project.recommendedFiles.map(file=><code key={file}>{file}</code>)}</div></div>
                <button type="button" className="secondary" onClick={openLearningAI}><Icon name="bot" size={16}/> Planear este projecto com o Professor IA</button>
              </section>
              {notice && <p className="learning-inline-notice" role="status">{notice}</p>}
            </div>
          ) : (
            <div className="learning-explorer">
              <div className="learning-overview-strip">
                <div><strong>{learningTracks.length}</strong><span>tecnologias</span></div>
                <div><strong>{learningTracks.reduce((sum,item)=>sum+item.modules.reduce((v,m)=>v+m.lessons.length,0),0)}</strong><span>lições guiadas</span></div>
                <div><strong>{overview.completedLessons}/{overview.totalLessons}</strong><span>lições concluídas</span></div>
              </div>
              <div className="learning-explorer-heading">
                <div><span className="eyebrow">BIBLIOTECA</span><h2>Escolhe o que queres aprender</h2><p>Segue uma sequência desde os fundamentos até à construção de projectos.</p></div>
                <button type="button" className="learning-ai-cta" onClick={()=>openLearningAI(findLearningTrack("html"))}><Icon name="bot" size={17}/> Ajuda do Professor IA</button>
              </div>
              <div className="learning-search-filters">
                <label className="learning-search"><Icon name="search" size={17}/><input type="search" value={search} onChange={event=>setSearch(event.target.value)} placeholder="Pesquisar tecnologia, módulo ou lição..." aria-label="Pesquisar conteúdos"/></label>
                <select value={category} onChange={event=>setCategory(event.target.value)} aria-label="Filtrar por categoria">
                  <option value="all">Todas as categorias</option>
                  {categories.filter(item=>item!=="all").map(item=><option key={item} value={item}>{item}</option>)}
                </select>
                <select value={level} onChange={event=>setLevel(event.target.value as "all"|LearningLevel)} aria-label="Filtrar por nível">
                  {levelOptions.map(item=><option key={item.id} value={item.id}>{item.label}</option>)}
                </select>
              </div>
              <div className="learning-track-grid">
                {visibleTracks.map(item=><TrackCard key={item.id} track={item} progress={progress[item.id]} onOpen={()=>selectTrack(item.id)}/>)}
              </div>
              {visibleTracks.length===0 && <div className="learning-empty"><Icon name="search-x" size={24}/><strong>Nenhum conteúdo encontrado</strong><p>Experimenta outra pesquisa ou remove um filtro.</p></div>}
            </div>
          )}
        </>
      )}

      {view==="progress" && (
        <section className="learning-progress-page">
          <header className="learning-progress-heading"><span className="eyebrow">O TEU PERCURSO</span><h2>O meu progresso</h2><p>O progresso fica associado à tua conta e é sincronizado quando estás autenticado.</p></header>
          <div className="learning-progress-summary">
            <div className="learning-progress-ring" style={{"--learning-progress":overview.percent+"%"} as CSSProperties}><strong>{overview.percent}%</strong><small>concluído</small></div>
            <div><strong>{overview.completedLessons} de {overview.totalLessons} lições</strong><p>{overview.completedTracks} percursos concluídos em {learningTracks.length} tecnologias disponíveis.</p><span>{overview.completed} de {overview.total} etapas concluídas, incluindo exercícios e projectos.</span></div>
          </div>
          <div className="learning-progress-list">
            {learningTracks.map(item=>{
              const stats=getTrackProgress(item,progress[item.id]);
              return <button type="button" key={item.id} className="learning-progress-row" onClick={()=>selectTrack(item.id)}>
                <span className="learning-track-mark">{item.name.slice(0,2).toUpperCase()}</span>
                <span className="learning-progress-row-copy"><strong>{item.name}</strong><small>{stats.completedLessons}/{stats.totalLessons} lições · {stats.completedExercises}/{stats.totalExercises} exercícios</small><span className="learning-progress-track"><span style={{width:stats.percent+"%"}}/></span></span>
                <strong>{stats.percent}%</strong><Icon name="chevron-right" size={16}/>
              </button>;
            })}
          </div>
        </section>
      )}
    </div>
  );
}
