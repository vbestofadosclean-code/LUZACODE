import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  presentEditorDocument,
  syncActiveEditorDocument,
  selectEditorDocument,
  clampEditorSelection
} from "../src/features/editor/editor-document.ts";

const project={
  id:"p1",
  code:"old-code",
  files:[
    {id:"index",name:"index.html",parentId:null,content:"<h1>Old</h1>"},
    {id:"style",name:"style.css",parentId:null,content:"body{}"},
    {id:"asset",name:"logo.png",parentId:"assets",content:"YWJj",binary:true,mimeType:"image/png"}
  ],
  folders:[{id:"assets",name:"assets",parentId:null,order:0}]
};

assert.deepEqual(presentEditorDocument(null),{
  value:"",readOnly:false,ariaLabel:"Editor de código"
});
assert.deepEqual(presentEditorDocument(project.files[0]),{
  value:"<h1>Old</h1>",readOnly:false,ariaLabel:"Editor de código"
});
const binary=presentEditorDocument(project.files[2]);
assert.equal(binary.readOnly,true);
assert.match(binary.value,/Ficheiro binário importado: logo.png/);
assert.equal(binary.ariaLabel,"Ficheiro binário logo.png, apenas para leitura");

let sync=syncActiveEditorDocument(project,"index","<h1>Updated</h1>");
assert.deepEqual(sync,{updated:true,projectCode:"<h1>Updated</h1>"});
assert.equal(project.files[0].content,"<h1>Updated</h1>");
assert.equal(project.code,"<h1>Updated</h1>");
sync=syncActiveEditorDocument(project,"index","<h1>Updated</h1>");
assert.deepEqual(sync,{updated:false,projectCode:"<h1>Updated</h1>"});
sync=syncActiveEditorDocument(project,"asset","changed");
assert.equal(sync.updated,false);
assert.equal(project.files[2].content,"YWJj","Ficheiros binários nunca devem receber o texto de apresentação do editor.");
sync=syncActiveEditorDocument(null,"index","none");
assert.equal(sync.updated,false);

const selected=selectEditorDocument(project,"style",["index","index","missing"]);
assert.deepEqual(selected,{
  activeFileId:"style",selectedFolderId:null,openFileIds:["index","style"]
});
assert.equal(selectEditorDocument(project,"missing",[]),null);
const nestedProject={...project,files:[...project.files,{id:"nested-file",name:"app.js",parentId:"assets",content:""}]};
assert.deepEqual(selectEditorDocument(nestedProject,"nested-file",[]),{
  activeFileId:"nested-file",selectedFolderId:"assets",openFileIds:["nested-file"]
});

assert.deepEqual(clampEditorSelection("abcdef",2,99),{start:2,end:6});
assert.deepEqual(clampEditorSelection("abcdef",-4,3),{start:0,end:3});
assert.deepEqual(clampEditorSelection("abcdef",5,2),{start:5,end:5});
assert.deepEqual(clampEditorSelection("abc",Number.NaN,Infinity),{start:0,end:0});

const app=await readFile("app.js","utf8");
const main=await readFile("src/main.tsx","utf8");
const declarations=await readFile("src/features/editor/editor-phase6-efg.d.ts","utf8");
const codeMirror=await readFile("editor-codemirror.mjs","utf8");
assert.match(main,/installEditorDocument\(window\)/);
assert.match(app,/LuzaCodeEditorDocument\?\.syncActiveDocument/);
assert.match(app,/LuzaCodeEditorDocument\?\.presentDocument/);
assert.match(app,/LuzaCodeEditorDocument\?\.selectDocument/);
assert.match(app,/LuzaCodeEditorDocument\?\.clampSelection/);
assert.match(declarations,/LuzaCodeEditorDocument/);
assert.match(codeMirror,/engine:"CodeMirror 6"/);
assert.match(codeMirror,/textarea\.dispatchEvent\(new Event\("input"/);
process.stdout.write("Fase 6F — sincronização do documento activo e ponte CodeMirror 6: aprovado.\\n");
