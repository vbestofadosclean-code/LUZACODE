import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  createEditorFileNode,
  createEditorFolderNode,
  renameEditorFileSystemNode,
  duplicateEditorFileNode,
  removeEditorFileNode,
  removeEditorFolderTree,
  moveEditorFileNode,
  moveEditorFolderNode,
  copyEditorFileNode,
  getEditorFileSystemPath,
  isEditorFileSystemNameTaken
} from "../src/features/editor/editor-files.ts";

const folders=[
  {id:"src",name:"src",parentId:null,order:0},
  {id:"nested",name:"nested",parentId:"src",order:0},
  {id:"assets",name:"assets",parentId:null,order:1}
];
const files=[
  {id:"index",name:"index.html",parentId:null,content:"<h1>Home</h1>",order:0},
  {id:"app",name:"app.js",parentId:"src",content:"console.log(1)",order:1},
  {id:"logo",name:"logo.svg",parentId:"assets",content:"<svg/>",order:2}
];
const base={files,folders};

let result=createEditorFolderNode({...base,id:"docs",name:"docs",parentId:null,order:3});
assert.equal(result.ok,true);
assert.equal(result.item.name,"docs");
assert.equal(result.folders.length,4);
assert.equal(folders.length,3,"A operação deve preservar o array de entrada.");

result=createEditorFolderNode({...base,id:"bad",name:"src",parentId:null,order:4});
assert.deepEqual(result,{ok:false,reason:"name-taken"});
result=createEditorFolderNode({...base,id:"orphan",name:"orphan",parentId:"missing",order:4});
assert.deepEqual(result,{ok:false,reason:"missing-destination"});

result=createEditorFileNode({...base,id:"readme",name:"README.md",parentId:"src",content:"# docs",order:3});
assert.equal(result.ok,true);
assert.equal(result.item.content,"# docs");
result=createEditorFileNode({...base,id:"dup",name:"INDEX.HTML",parentId:null,content:"",order:4});
assert.deepEqual(result,{ok:false,reason:"name-taken"});
result=createEditorFileNode({...base,id:"bad-file",name:"   ",parentId:null,content:"",order:4});
assert.deepEqual(result,{ok:false,reason:"invalid-name"});

result=renameEditorFileSystemNode({...base,id:"app",kind:"file",name:"main.ts"});
assert.equal(result.ok,true);
assert.equal(result.item.name,"main.ts");
assert.equal(result.files.find(file=>file.id==="app").content,"console.log(1)");
const conflictState={...base,files:[...files,{id:"other-app",name:"existing.js",parentId:"src",content:"",order:3}]};
result=renameEditorFileSystemNode({...conflictState,id:"app",kind:"file",name:"existing.js"});
assert.deepEqual(result,{ok:false,reason:"name-taken"});
result=renameEditorFileSystemNode({...base,id:"app",kind:"file",name:"index.html"});
assert.equal(result.ok,true,"Nomes iguais em pastas diferentes são permitidos.");
result=renameEditorFileSystemNode({...base,id:"missing",kind:"file",name:"ghost.js"});
assert.deepEqual(result,{ok:false,reason:"missing-source"});

result=duplicateEditorFileNode({...base,sourceId:"app",newId:"app-copy",order:4});
assert.equal(result.ok,true);
assert.equal(result.item.name,"app copy.js");
assert.equal(result.item.content,"console.log(1)");
assert.equal(result.files.length,4);

result=removeEditorFileNode({...base,fileId:"logo"});
assert.equal(result.ok,true);
assert.equal(result.files.some(file=>file.id==="logo"),false);
assert.deepEqual(removeEditorFileNode({...base,fileId:"absent"}),{ok:false,reason:"missing-source"});

result=removeEditorFolderTree({...base,folderId:"src"});
assert.equal(result.ok,true);
assert.deepEqual(new Set(result.removedFolderIds),new Set(["src","nested"]));
assert.deepEqual(result.removedFileIds,["app"]);
assert.equal(result.files.some(file=>file.id==="index"),true);
assert.equal(result.files.some(file=>file.id==="app"),false);
assert.deepEqual(removeEditorFolderTree({...base,folderId:"missing"}),{ok:false,reason:"missing-source"});

result=moveEditorFileNode({...base,fileId:"app",destinationFolderId:"assets"});
assert.equal(result.ok,true);
assert.equal(result.item.parentId,"assets");
assert.equal(result.item.name,"app.js");
result=moveEditorFileNode({...base,fileId:"app",destinationFolderId:"missing"});
assert.deepEqual(result,{ok:false,reason:"missing-destination"});
result=moveEditorFileNode({...base,fileId:"app",destinationFolderId:"src"});
assert.deepEqual(result,{ok:false,reason:"same-parent"});

result=moveEditorFolderNode({...base,folderId:"src",destinationFolderId:"assets"});
assert.equal(result.ok,true);
assert.equal(result.item.parentId,"assets");
result=moveEditorFolderNode({...base,folderId:"src",destinationFolderId:"nested"});
assert.deepEqual(result,{ok:false,reason:"descendant"});
result=moveEditorFolderNode({...base,folderId:"src",destinationFolderId:"src"});
assert.deepEqual(result,{ok:false,reason:"self"});

result=copyEditorFileNode({...base,fileId:"app",newId:"app-2",destinationFolderId:"assets",order:6});
assert.equal(result.ok,true);
assert.equal(result.item.parentId,"assets");
assert.equal(result.item.name,"app.js");
assert.equal(result.item.content,"console.log(1)");
result=copyEditorFileNode({...base,fileId:"app",newId:"app-3",destinationFolderId:"missing",order:7});
assert.deepEqual(result,{ok:false,reason:"missing-destination"});

assert.equal(getEditorFileSystemPath(base,files[1]),"src/app.js");
assert.equal(getEditorFileSystemPath(base,null),"");
assert.equal(isEditorFileSystemNameTaken(files,folders,"APP.JS","src","file"),true);
assert.equal(isEditorFileSystemNameTaken(files,folders,"app.js","src","file","app"),false);

const app=await readFile("app.js","utf8");
const main=await readFile("src/main.tsx","utf8");
const declarations=await readFile("src/features/editor/editor-phase6-efg.d.ts","utf8");
assert.match(main,/installEditorFiles\(window\)/);
assert.match(app,/LuzaCodeEditorFiles\?\.createFile/);
assert.match(app,/LuzaCodeEditorFiles\?\.moveFolder/);
assert.match(app,/LuzaCodeEditorFiles\?\.removeFolderTree/);
assert.match(declarations,/LuzaCodeEditorFiles/);
process.stdout.write("Fase 6E — domínio tipado de ficheiros e pastas: aprovado.\\n");
