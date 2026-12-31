import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  resolveEditorPreviewPlan,
  resolveEditorRuntimeServiceGate
} from "../src/features/editor/editor-runtime.ts";

const html={id:"html",name:"index.html",parentId:null,content:"<h1>Hello</h1>"};
const js={id:"js",name:"app.js",parentId:null,content:"console.log(1)"};
const css={id:"css",name:"style.css",parentId:null,content:"body{}"};
const project={runtimeTarget:"browser",runtimeReady:true,files:[html,js,css]};
const base={
  project,activeFile:html,primaryHtmlFile:html,browserRuntimeSupported:false,
  activeLanguage:"html",projectLanguage:"html",markdownFile:false,plainTextFile:false
};

assert.deepEqual(resolveEditorPreviewPlan({...base}),{kind:"html-project",file:html});
assert.deepEqual(resolveEditorPreviewPlan({...base,activeFile:js,primaryHtmlFile:null,activeLanguage:"javascript"}),{kind:"javascript-file",file:js});
assert.deepEqual(resolveEditorPreviewPlan({...base,activeFile:css,primaryHtmlFile:null,activeLanguage:"css"}),{kind:"css-file",file:css});
assert.deepEqual(resolveEditorPreviewPlan({...base,activeFile:css,activeLanguage:"css",primaryHtmlFile:html}),{kind:"html-project",file:html});

assert.equal(resolveEditorPreviewPlan({...base,project:{...project,files:[]},activeFile:null,primaryHtmlFile:null}).kind,"empty-project");
assert.equal(resolveEditorPreviewPlan({...base,activeFile:{id:"bin",name:"image.png",binary:true}}).kind,"binary-file");
assert.equal(resolveEditorPreviewPlan({...base,activeFile:{id:"sw",name:"service-worker.js"}}).kind,"service-worker");
assert.equal(resolveEditorPreviewPlan({...base,activeFile:{id:"tsx",name:"app.tsx"}}).kind,"unsupported-source");
assert.equal(resolveEditorPreviewPlan({...base,activeFile:{id:"md",name:"README.md"},markdownFile:true}).kind,"text-file");
assert.equal(resolveEditorPreviewPlan({...base,activeFile:{id:"txt",name:"notes.txt"},plainTextFile:true}).kind,"text-file");
assert.equal(resolveEditorPreviewPlan({...base,activeFile:{id:"svg",name:"logo.svg"}}).kind,"svg-file");
assert.equal(resolveEditorPreviewPlan({...base,project:{...project,runtimeReady:false}}).kind,"runtime-unconfigured");
assert.equal(resolveEditorPreviewPlan({...base,project:{...project,runtimeTarget:"node-build"},browserRuntimeSupported:true}).kind,"browser-runtime");
assert.equal(resolveEditorPreviewPlan({...base,project:{...project,runtimeTarget:"node-build"},browserRuntimeSupported:false}).kind,"browser-runtime-unavailable");

assert.deepEqual(resolveEditorRuntimeServiceGate({
  action:"start",localOnly:true,authenticated:false,configured:false,hasSavedProject:false
}),{status:"authentication-required"});
assert.deepEqual(resolveEditorRuntimeServiceGate({
  action:"build",localOnly:false,authenticated:true,configured:false,hasSavedProject:true
}),{status:"not-configured"});
assert.deepEqual(resolveEditorRuntimeServiceGate({
  action:"start",localOnly:false,authenticated:true,configured:true,hasSavedProject:false
}),{status:"save-required"});
assert.deepEqual(resolveEditorRuntimeServiceGate({
  action:"stop",localOnly:false,authenticated:true,configured:true,hasSavedProject:true
}),{status:"ready"});

const app=await readFile("app.js","utf8");
const main=await readFile("src/main.tsx","utf8");
const declarations=await readFile("src/features/editor/editor-phase6-efg.d.ts","utf8");
assert.match(main,/installEditorRuntime\(window\)/);
assert.match(app,/LuzaCodeEditorRuntime\?\.resolvePreviewPlan/);
assert.match(app,/LuzaCodeEditorRuntime\?\.resolveServiceGate/);
assert.match(app,/composeProjectHtml\(editorProject,htmlFile/);
assert.match(app,/trackPreviewPage\(htmlFile/);
assert.match(declarations,/LuzaCodeEditorRuntime/);
process.stdout.write("Fase 6G — classificação do runtime e decisões da pré-visualização: aprovado.\\n");
