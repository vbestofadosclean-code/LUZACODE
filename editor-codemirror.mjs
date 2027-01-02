/*
 * LUZACODE — CodeMirror 6 integration.
 * The existing #codeEditor textarea remains the compatibility API for app.js.
 * If the CDN is unavailable, the legacy textarea remains visible and usable.
 */
function toggleEditorDiagnosticsPanel(){
  const panel=document.getElementById("editorDiagnostics");
  const toggle=document.getElementById("editorDiagnosticsToggle");
  if(!panel){
    let fallback=document.getElementById("editorDiagnosticsFallback");
    if(!fallback){
      fallback=document.createElement("div");
      fallback.id="editorDiagnosticsFallback";
      fallback.className="editor-diagnostics-fallback";
      fallback.setAttribute("role","status");
      fallback.textContent="A análise automática de erros não está disponível porque o motor CodeMirror não foi carregado. O Editor continua em modo de compatibilidade.";
      fallback.hidden=true;
      (document.getElementById("codePanel")||document.getElementById("workspace"))?.append(fallback);
    }
    fallback.hidden=!fallback.hidden;
    toggle?.setAttribute("aria-expanded",String(!fallback.hidden));
    if(!fallback.hidden)fallback.scrollIntoView({behavior:"smooth",block:"nearest"});
    return;
  }
  const open=!panel.classList.contains("is-expanded");
  panel.classList.toggle("is-expanded",open);
  panel.closest(".editor-status-row")?.classList.toggle("diagnostics-open",open);
  toggle?.setAttribute("aria-expanded",String(open));
  if(open)panel.scrollIntoView({behavior:"smooth",block:"nearest"});
}
window.addEventListener("luzacode:editor-diagnostics-toggle",toggleEditorDiagnosticsPanel);

const textarea=document.getElementById("codeEditor");
const codePanel=document.getElementById("codePanel");
const editorWrap=codePanel?.querySelector(".editor-wrap");
let host=null;
let editorViewForCleanup=null;

if(textarea&&codePanel&&editorWrap){
  try{
    const modules=await Promise.all([
      import("https://esm.sh/@codemirror/state@6.7.6"),
      import("https://esm.sh/@codemirror/view@6.44.5"),
      import("https://esm.sh/@codemirror/language@6.13.1"),
      import("https://esm.sh/@codemirror/commands@6.11.2"),
      import("https://esm.sh/@codemirror/autocomplete@6.20.4"),
      import("https://esm.sh/@codemirror/lint@6.9.8"),
      import("https://esm.sh/@codemirror/lang-html@6.4.12"),
      import("https://esm.sh/@codemirror/lang-css@6.3.1"),
      import("https://esm.sh/@codemirror/lang-javascript@6.2.5"),
      import("https://esm.sh/@codemirror/lang-json@6.0.2"),
      import("https://esm.sh/@codemirror/lang-python@6.2.1"),
      import("https://esm.sh/@codemirror/theme-one-dark@6.1.3")
    ]);
    const stateMod=modules[0],viewMod=modules[1],languageMod=modules[2],commandMod=modules[3];
    const autocompleteMod=modules[4],lintMod=modules[5];
    const htmlMod=modules[6],cssMod=modules[7],javascriptMod=modules[8],jsonMod=modules[9],pythonMod=modules[10],themeMod=modules[11];

    const EditorState=stateMod.EditorState,Compartment=stateMod.Compartment;
    const EditorView=viewMod.EditorView,keymap=viewMod.keymap,lineNumbers=viewMod.lineNumbers;
    const highlightActiveLine=viewMod.highlightActiveLine,highlightActiveLineGutter=viewMod.highlightActiveLineGutter,drawSelection=viewMod.drawSelection;
    const syntaxTree=languageMod.syntaxTree,indentOnInput=languageMod.indentOnInput,indentUnit=languageMod.indentUnit,bracketMatching=languageMod.bracketMatching,foldGutter=languageMod.foldGutter;
    const indentWithTab=commandMod.indentWithTab,defaultKeymap=commandMod.defaultKeymap;
    const autocompletion=autocompleteMod.autocompletion,completionKeymap=autocompleteMod.completionKeymap;
    const closeBrackets=autocompleteMod.closeBrackets,closeBracketsKeymap=autocompleteMod.closeBracketsKeymap;
    const linter=lintMod.linter,lintGutter=lintMod.lintGutter,setDiagnostics=lintMod.setDiagnostics,forceLinting=lintMod.forceLinting;
    const html=htmlMod.html,cssLanguage=cssMod.css,javascript=javascriptMod.javascript,jsonLanguage=jsonMod.json,python=pythonMod.python;
    const oneDark=themeMod.oneDark;

    const nativeValue=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,"value");
    const nativeReadOnly=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,"readOnly");
    const nativeSelectionStart=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,"selectionStart");
    const nativeSelectionEnd=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,"selectionEnd");
    const nativeFocus=textarea.focus.bind(textarea);
    const nativeSetSelectionRange=textarea.setSelectionRange.bind(textarea);

    let view=null;
    let externalValueSync=false;
    let lspDiagnostics=[];
    let lspCompletionProvider=null;
    let lspStatus="LSP preparado — ligação ao servidor será activada na Fase 3.";
    let activeLanguage="html";
    const initialEditorPrefs=window.luzaSettings?.editor||{};
    let currentFontSize=Math.max(12,Math.min(20,Number(initialEditorPrefs.fontSize)||14));
    let currentTabSize=[2,4].includes(Number(initialEditorPrefs.tabSize))?Number(initialEditorPrefs.tabSize):2;
    let currentWordWrap=typeof initialEditorPrefs.wordWrap==="boolean"?initialEditorPrefs.wordWrap:true;

    const completionCatalog={
      html:["html","head","body","title","meta","main","header","footer","nav","section","article","div","span","h1","h2","h3","p","a","button","form","label","input","textarea","select","option","ul","li","img","picture","video","audio","script","style","link","table","tr","td","th","aria-label","class","id","href","src","alt","type","name","value"],
      css:["display","position","width","height","max-width","min-width","margin","padding","border","border-radius","background","background-color","color","font-size","font-family","font-weight","line-height","gap","grid-template-columns","align-items","justify-content","flex-direction","flex-wrap","overflow","box-shadow","transition","transform","opacity","z-index","@media",":hover",":focus","::before","::after"],
      javascript:["const","let","var","function","return","async","await","import","export","default","class","extends","new","this","if","else","switch","case","for","while","try","catch","finally","throw","typeof","instanceof","Promise","Array","Object","Map","Set","Date","JSON","Math","console","document","window","fetch","localStorage","sessionStorage","addEventListener","querySelector","querySelectorAll","createElement","appendChild","removeChild","setTimeout","setInterval"],
      python:["def","class","return","if","elif","else","for","while","break","continue","try","except","finally","raise","import","from","as","with","async","await","lambda","yield","True","False","None","print","len","range","enumerate","list","dict","set","tuple","str","int","float","bool","open"],
      json:["name","version","description","scripts","dependencies","devDependencies","main","type","private","author","license","repository","homepage","keywords"]
    };

    function localCompletionSource(context){
      const word=context.matchBefore(/[A-Za-z_$][\w$-]*/);
      if(!word&&!context.explicit)return null;
      const from=word?.from??context.pos;
      const query=word?.text?.toLowerCase()||"";
      const options=(completionCatalog[activeLanguage]||completionCatalog.javascript)
        .filter(label=>label.toLowerCase().startsWith(query))
        .slice(0,40)
        .map(label=>({label,type:activeLanguage==="html"?"tag":activeLanguage==="css"?"property":"keyword"}));
      return options.length?{from,options,validFor:/^[\w$-]*$/}:null;
    }
    function supportForFile(fileName,projectLanguage){
      const name=String(fileName||"");
      const ext=name.includes(".")?name.split(".").pop().toLowerCase():"";
      if(["html","htm","svelte","astro","vue"].includes(ext)||(!ext&&projectLanguage!=="javascript")){
        activeLanguage="html";return html();
      }
      if(["css","scss","sass","less"].includes(ext)){
        activeLanguage="css";return cssLanguage();
      }
      if(["js","mjs","cjs","jsx","ts","tsx"].includes(ext)||(!ext&&projectLanguage==="javascript")){
        activeLanguage="javascript";return javascript({jsx:true,typescript:true});
      }
      if(ext==="json"||ext==="webmanifest"){
        activeLanguage="json";return jsonLanguage();
      }
      if(ext==="py"){
        activeLanguage="python";return python();
      }
      activeLanguage="text";
      return null;
    }
    function positionFromLsp(position,doc){
      if(!position||!Number.isFinite(Number(position.line)))return 0;
      const lineNumber=Math.max(1,Math.min(doc.lines,Number(position.line)+1));
      const line=doc.line(lineNumber);
      return Math.max(line.from,Math.min(line.to,line.from+Math.max(0,Number(position.character)||0)));
    }
    function mapLspDiagnostics(items){
      if(!Array.isArray(items)||!view)return [];
      const doc=view.state.doc;
      const severity={1:"error",2:"warning",3:"info",4:"hint"};
      return items.slice(0,200).map(item=>{
        const range=item?.range||{};
        const from=positionFromLsp(range.start,doc);
        const to=Math.max(from,positionFromLsp(range.end,doc));
        return {
          from:from,to:to,
          severity:severity[item?.severity]||"warning",
          message:String(item?.message||"Diagnóstico do servidor de linguagem").slice(0,1000),
          source:item?.source?String(item.source).slice(0,80):"LSP"
        };
      });
    }
    function collectDiagnostics(targetView){
      if(!targetView)return [];
      const diagnostics=[];
      try{
        syntaxTree(targetView.state).iterate({
          enter(node){
            if(node.type.isError&&diagnostics.length<80){
              diagnostics.push({
                from:node.from,
                to:Math.max(node.from+1,node.to),
                severity:"error",
                message:"Erro de sintaxe ou expressão incompleta."
              });
            }
          }
        });
      }catch(error){
        console.warn("Não foi possível analisar a árvore de sintaxe:",error);
      }
      return diagnostics.concat(lspDiagnostics).slice(0,120);
    }
    function renderDiagnostics(targetView){
      const panel=document.getElementById("editorDiagnostics");
      if(!panel||!targetView)return;
      const diagnostics=collectDiagnostics(targetView);
      const errors=diagnostics.filter(item=>item.severity==="error").length;
      const warnings=diagnostics.length-errors;
      panel.replaceChildren();
      const summary=document.createElement("strong");
      summary.className="editor-diagnostics-summary";
      summary.textContent=diagnostics.length
        ?errors+" erro(s) • "+warnings+" aviso(s)"
        :"Sem erros detectados pela análise disponível";
      panel.append(summary);
      const toggle=document.getElementById("editorDiagnosticsToggle");
      const badge=toggle?.querySelector("[data-editor-error-count]");
      if(badge){
        badge.textContent=errors>99?"99+":String(errors);
        badge.hidden=errors===0;
      }
      if(toggle){
        toggle.classList.toggle("has-errors",errors>0);
        toggle.setAttribute("aria-label",errors
          ?"Ver erros no código: "+errors+" erro(s)"
          :"Ver erros e avisos no código");
        toggle.title=errors?errors+" erro(s) detectado(s) — abrir painel":"Abrir painel de erros e avisos";
      }
      diagnostics.slice(0,24).forEach(item=>{
        const position=Math.max(0,Math.min(item.from,targetView.state.doc.length));
        const line=targetView.state.doc.lineAt(position);
        const column=position-line.from+1;
        const button=document.createElement("button");
        button.type="button";
        button.className="editor-diagnostic-item "+(item.severity||"warning");
        button.textContent="Linha "+line.number+", coluna "+column+": "+item.message;
        button.title="Ir para a linha "+line.number+" e consultar o diagnóstico";
        button.setAttribute("aria-label",button.textContent);
        button.addEventListener("click",()=>{
          targetView.dispatch({selection:{anchor:item.from,head:item.to},scrollIntoView:true});
          targetView.focus();
        });
        panel.append(button);
      });
      updateCursorStatus(targetView);
    }
    function updateCursorStatus(targetView){
      const status=document.getElementById("editorCursorStatus");
      if(!status||!targetView)return;
      const line=targetView.state.doc.lineAt(targetView.state.selection.main.head);
      const column=targetView.state.selection.main.head-line.from+1;
      status.textContent="Linha "+line.number+", coluna "+column+" • "+lspStatus;
    }
    function updateLint(targetView){
      if(!targetView)return;
      const diagnostics=collectDiagnostics(targetView);
      try{setDiagnostics(targetView,diagnostics);forceLinting(targetView);}catch(error){console.warn("Não foi possível actualizar os diagnósticos:",error);}
      renderDiagnostics(targetView);
    }
    function createEditorUi(){
      const keybar=document.createElement("div");
      keybar.id="editorKeybar";
      keybar.className="editor-keybar";
      keybar.setAttribute("role","toolbar");
      keybar.setAttribute("aria-label","Teclas de programação para telemóvel");
      const pairs={"(":")","[":"]","{":"}","<":">",'"':'"',"'":"'"}; 
      ["{","}","(",")","[","]","<",">","=",";","\"","'",":",".",",","/","Tab"].forEach(key=>{
        const button=document.createElement("button");
        button.type="button";button.textContent=key;button.setAttribute("aria-label",key==="Tab"?"Indentação":key);
        button.addEventListener("click",()=>{
          if(!view)return;
          const selection=view.state.selection.main;
          if(key==="Tab"){
            view.dispatch({changes:{from:selection.from,to:selection.to,insert:"  "},selection:{anchor:selection.from+2}});
          }else if(Object.prototype.hasOwnProperty.call(pairs,key)){
            const selected=view.state.sliceDoc(selection.from,selection.to);
            view.dispatch({changes:{from:selection.from,to:selection.to,insert:key+selected+pairs[key]},selection:{anchor:selection.from+1,head:selection.from+1+selected.length}});
          }else{
            view.dispatch({changes:{from:selection.from,to:selection.to,insert:key},selection:{anchor:selection.from+key.length}});
          }
          view.focus();
        });
        keybar.append(button);
      });
      const status=document.createElement("div");
      status.className="editor-status-row";
      const diagnostics=document.createElement("div");
      diagnostics.id="editorDiagnostics";
      diagnostics.className="editor-diagnostics";
      diagnostics.setAttribute("role","status");
      diagnostics.setAttribute("aria-live","polite");
      const cursor=document.createElement("div");
      cursor.id="editorCursorStatus";
      cursor.className="editor-cursor-status";
      status.append(diagnostics,cursor);
      codePanel.append(keybar,status);
    }

    host=document.createElement("div");
    host.id="codeMirrorHost";
    host.className="luzacode-cm-host";
    host.setAttribute("aria-label","Área de edição de código");
    editorWrap.insertBefore(host,textarea);
    createEditorUi();

    const initialFile=document.getElementById("activeFilePath")?.textContent||"index.html";
    const initialLanguage=document.getElementById("language")?.value||"html";
    const initialSupport=supportForFile(initialFile,initialLanguage);
    const showLines=typeof initialEditorPrefs.lineNumbers==="boolean"?initialEditorPrefs.lineNumbers:!!document.getElementById("lineNumbers")?.checked;
    const theme=EditorView.theme({
      "&":{height:"100%",minHeight:"0",backgroundColor:"#0f1420",color:"#e7ebf4",fontSize:currentFontSize+"px"},
      ".cm-scroller":{overflow:"auto",fontFamily:"Consolas,Monaco,monospace",lineHeight:"1.55",overscrollBehavior:"contain"},
      ".cm-content":{padding:"13px 0",caretColor:"#f8fafc",minHeight:"100%"},
      ".cm-line":{padding:"0 14px"},
      ".cm-gutters":{background:"#111621",color:"#748197",borderRight:"1px solid #252e3e"},
      ".cm-activeLineGutter":{background:"#1b2535",color:"#e0e8f5"},
      ".cm-activeLine":{background:"rgba(255,255,255,.035)"},
      ".cm-selectionBackground":{background:"#334969!important"},
      "&.cm-focused .cm-selectionBackground":{background:"#3a5278!important"},
      ".cm-cursor":{borderLeftColor:"#f8fafc"},
      ".cm-tooltip":{background:"#182131",color:"#e7ebf4",border:"1px solid #3a465b"},
      ".cm-tooltip-autocomplete ul li[aria-selected]":{background:"#2b3d59"},
      ".cm-diagnostic-error":{borderLeft:"3px solid #ef4444"},
      ".cm-diagnostic-warning":{borderLeft:"3px solid #eab308"}
    },{dark:true});
    const languageCompartment=new Compartment();
    const editableCompartment=new Compartment();
    const lineNumbersCompartment=new Compartment();
    const completionCompartment=new Compartment();
    const indentCompartment=new Compartment();
    const wrapCompartment=new Compartment();
    const completionExtension=()=>{
      const sources=[];
      if(typeof lspCompletionProvider==="function")sources.push(lspCompletionProvider);
      sources.push(localCompletionSource);
      return autocompletion({override:sources,activateOnTyping:true,maxRenderedOptions:14,closeOnBlur:false});
    };
    const extensions=[
      editableCompartment.of(EditorView.editable.of(!textarea.readOnly)),
      languageCompartment.of(initialSupport||[]),
      lineNumbersCompartment.of(showLines?[lineNumbers(),highlightActiveLineGutter()]:[]),
      completionCompartment.of(completionExtension()),
      indentCompartment.of(indentUnit.of(" ".repeat(currentTabSize))),
      wrapCompartment.of(currentWordWrap?EditorView.lineWrapping:[]),
      oneDark,theme,drawSelection(),highlightActiveLine(),bracketMatching(),closeBrackets(),
      indentOnInput(),foldGutter(),lintGutter(),
      linter(targetView=>collectDiagnostics(targetView),{delay:250}),
      keymap.of([indentWithTab,...defaultKeymap,...completionKeymap,...closeBracketsKeymap]),
      EditorView.contentAttributes.of({"aria-label":"Editor de código","spellcheck":"false","autocapitalize":"off"}),
      EditorView.updateListener.of(update=>{
        if(update.docChanged){
          if(!externalValueSync){
            nativeValue.set.call(textarea,update.state.doc.toString());
            textarea.dispatchEvent(new Event("input",{bubbles:true}));
            lspDiagnostics=[];
            window.LuzaRuntimeLsp?.documentChanged(update.state.doc.toString());
          }
          queueMicrotask(()=>{if(view)updateLint(view);});
        }
        if(update.selectionSet)updateCursorStatus(view);
      })
    ];
    const state=EditorState.create({doc:nativeValue.get.call(textarea),extensions});
    view=new EditorView({state:state,parent:host});
    editorViewForCleanup=view;
    view.dom.classList.add("luzacode-cm-editor");

    Object.defineProperty(textarea,"value",{
      configurable:true,enumerable:true,
      get(){return view?view.state.doc.toString():nativeValue.get.call(this);},
      set(value){
        const next=String(value??"");
        nativeValue.set.call(this,next);
        if(view&&view.state.doc.toString()!==next){
          externalValueSync=true;
          try{view.dispatch({changes:{from:0,to:view.state.doc.length,insert:next}});}
          finally{externalValueSync=false;}
        }
      }
    });
    Object.defineProperty(textarea,"readOnly",{
      configurable:true,enumerable:true,
      get(){return nativeReadOnly.get.call(this);},
      set(value){
        nativeReadOnly.set.call(this,!!value);
        if(view)view.dispatch({effects:editableCompartment.reconfigure(EditorView.editable.of(!value))});
      }
    });
    Object.defineProperty(textarea,"selectionStart",{
      configurable:true,enumerable:true,
      get(){return view?view.state.selection.main.from:nativeSelectionStart.get.call(this);}
    });
    Object.defineProperty(textarea,"selectionEnd",{
      configurable:true,enumerable:true,
      get(){return view?view.state.selection.main.to:nativeSelectionEnd.get.call(this);}
    });
    textarea.setSelectionRange=(start,end)=>{
      if(!view){nativeSetSelectionRange(start,end);return;}
      const length=view.state.doc.length;
      const anchor=Math.max(0,Math.min(Number(start)||0,length));
      const head=Math.max(anchor,Math.min(Number(end)||0,length));
      view.dispatch({selection:{anchor,head}});
    };
    textarea.focus=options=>{if(view)view.focus();else nativeFocus(options);};
    host.addEventListener("pointerdown",()=>textarea.dispatchEvent(new Event("pointerdown")));
    host.addEventListener("focusin",()=>textarea.dispatchEvent(new Event("focus")));

    codePanel.classList.add("cm-ready");
    document.getElementById("lineNums")?.setAttribute("aria-hidden","true");
    function setLineNumbers(enabled){
      view.dispatch({effects:lineNumbersCompartment.reconfigure(enabled?[lineNumbers(),highlightActiveLineGutter()]:[])});
      const control=document.getElementById("lineNumbers");if(control)control.checked=!!enabled;
    }
    document.getElementById("lineNumbers")?.addEventListener("change",event=>setLineNumbers(!!event.target.checked));

    function setLanguageForFile(fileName,projectLanguage){
      const support=supportForFile(fileName,projectLanguage||document.getElementById("language")?.value||"html");
      view.dispatch({effects:languageCompartment.reconfigure(support||[])});
      view.contentDOM.setAttribute("aria-label","Editor de código — "+(fileName||activeLanguage));
      updateLint(view);
    }
    function setFontSize(size){
      currentFontSize=Math.max(12,Math.min(20,Number(size)||14));
      host.style.setProperty("--luza-editor-font-size",currentFontSize+"px");
      view.dom.style.fontSize=currentFontSize+"px";
    }
    function setTabSize(size){
      currentTabSize=[2,4].includes(Number(size))?Number(size):2;
      view.dispatch({effects:indentCompartment.reconfigure(indentUnit.of(" ".repeat(currentTabSize)))});
      view.contentDOM.style.tabSize=String(currentTabSize);
    }
    function setWordWrap(enabled){
      currentWordWrap=!!enabled;
      view.dispatch({effects:wrapCompartment.reconfigure(currentWordWrap?EditorView.lineWrapping:[])});
    }
    function applyLspDiagnostics(items){lspDiagnostics=mapLspDiagnostics(items);updateLint(view);}
    function setLspStatus(status){lspStatus=String(status||"LSP preparado").slice(0,120);updateCursorStatus(view);}
    function setLspCompletionProvider(provider){
      lspCompletionProvider=typeof provider==="function"?provider:null;
      view.dispatch({effects:completionCompartment.reconfigure(completionExtension())});
    }

    window.LuzaCodeEditor={
      ready:true,engine:"CodeMirror 6",getView:()=>view,focus:()=>view.focus(),
      setLanguageForFile,setFontSize,setTabSize,setWordWrap,setLineNumbers,applyLspDiagnostics,setLspStatus,setLspCompletionProvider,
      clearLspDiagnostics:()=>{lspDiagnostics=[];updateLint(view);}
    };
    setLanguageForFile(initialFile,initialLanguage);
    document.getElementById("language")?.addEventListener("change",event=>{
      setLanguageForFile(document.getElementById("activeFilePath")?.textContent||"",event.target.value);
    });
    setFontSize(currentFontSize);
    setTabSize(currentTabSize);
    setWordWrap(currentWordWrap);
    setLineNumbers(showLines);
    renderDiagnostics(view);
    textarea.setAttribute("data-editor-engine","codemirror6");
    console.info("LUZACODE: CodeMirror 6 iniciado no editor existente.");
  }catch(error){
    console.error("LUZACODE: não foi possível carregar CodeMirror 6; o editor compatível permanece disponível.",error);
    try{editorViewForCleanup?.destroy();}catch{}
    codePanel.classList.remove("cm-ready");
    host?.remove();
    codePanel.querySelector(".editor-keybar")?.remove();
    codePanel.querySelector(".editor-status-row")?.remove();
    window.LuzaCodeEditor=undefined;
    // Remove any partial compatibility overrides so the original textarea works normally.
    for(const property of ["value","readOnly","selectionStart","selectionEnd","focus","setSelectionRange"]){
      try{Reflect.deleteProperty(textarea,property);}catch{}
    }
    let status=document.getElementById("editorEngineFallback");
    if(!status){
      status=document.createElement("div");
      status.id="editorEngineFallback";
      status.className="editor-engine-fallback";
      status.textContent="Modo de compatibilidade activo. O editor avançado não foi carregado.";
      codePanel.append(status);
    }
  }
}
