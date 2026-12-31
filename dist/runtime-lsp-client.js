(function(){
  "use strict";
  let socket=null,baseUrl="",socketLanguage="",current={path:"",language:"",text:"",uri:"",version:0},requestId=0,ready=false;
  const pending=new Map();
  const extLanguage={js:"javascript",jsx:"javascript",mjs:"javascript",cjs:"javascript",ts:"typescript",tsx:"typescript",html:"html",htm:"html",css:"css",json:"json",py:"python"};
  function languageFor(ext){return extLanguage[String(ext||"").toLowerCase()]||"";}
  function status(text){window.LuzaCodeEditor?.setLspStatus(text);}
  function send(payload){if(socket&&socket.readyState===WebSocket.OPEN)socket.send(JSON.stringify(payload));}
  function call(method,params,timeout=1800){
    if(!ready)return Promise.resolve(null);
    const id=++requestId;
    return new Promise(resolve=>{
      const timer=setTimeout(()=>{pending.delete(id);resolve(null);},timeout);
      pending.set(id,{resolve,timer});
      send({jsonrpc:"2.0",id,method,params});
    });
  }
  function uriFor(path){return "file:///workspace/"+String(path||"").split("/").map(part=>encodeURIComponent(part)).join("/");}
  function sendOpen(){
    if(!ready||!current.uri)return;
    send({jsonrpc:"2.0",method:"textDocument/didOpen",params:{textDocument:{uri:current.uri,languageId:current.language,version:current.version||1,text:current.text}}});
  }
  async function completionProvider(context){
    if(!ready||!current.uri)return null;
    const word=context.matchBefore(/[\w$.-]*/);
    if(!word&&!context.explicit)return null;
    const line=context.state.doc.lineAt(context.pos);
    const response=await call("textDocument/completion",{
      textDocument:{uri:current.uri},
      position:{line:line.number-1,character:context.pos-line.from},
      context:{triggerKind:1}
    });
    const items=Array.isArray(response)?response:(response?.items||[]);
    if(!items.length)return null;
    return {
      from:word?.from??context.pos,
      options:items.slice(0,60).filter(item=>item&&item.label).map(item=>({
        label:String(item.label).slice(0,160),
        detail:String(item.detail||item.kind||"").slice(0,160),
        type:"text",
        apply:(view,completion,from,to)=>view.dispatch({changes:{from,to,insert:String(item.insertText||item.label)}})
      })),
      validFor:/^[\w$.-]*$/
    };
  }
  function closeSocket(){
    ready=false;
    for(const item of pending.values()){clearTimeout(item.timer);item.resolve(null);}
    pending.clear();
    if(socket){try{socket.close();}catch{}}
    socket=null;
    window.LuzaCodeEditor?.setLspCompletionProvider(null);
    window.LuzaCodeEditor?.clearLspDiagnostics();
  }
  window.LuzaRuntimeLsp={
    connect(url){
      if(!url||typeof url!=="string")return false;
      baseUrl=url.replace(/\/+$/,"");
      if(socket&&socket.readyState<=WebSocket.OPEN)closeSocket();
      socketLanguage=current.language||"javascript";\n      try{socket=new WebSocket(baseUrl+"/"+socketLanguage);}catch(error){status("LSP não disponível");return false;}
      status("A ligar ao servidor de linguagem…");
      socket.addEventListener("open",async()=>{
        const result=await new Promise(resolve=>{
          const id=++requestId,timer=setTimeout(()=>{pending.delete(id);resolve(null);},5000);
          pending.set(id,{resolve,timer});
          send({jsonrpc:"2.0",id,method:"initialize",params:{
            processId:null,rootUri:"file:///workspace",
            capabilities:{textDocument:{completion:{completionItem:{snippetSupport:false,documentationFormat:["plaintext"]}},publishDiagnostics:{relatedInformation:true}},
              workspace:{workspaceFolders:true}}
          }});
        });
        if(!result){status("LSP ligado sem resposta de inicialização");return;}
        ready=true;
        send({jsonrpc:"2.0",method:"initialized",params:{}});
        window.LuzaCodeEditor?.setLspCompletionProvider(completionProvider);
        status("LSP ligado — "+current.language);
        sendOpen();
      });
      socket.addEventListener("message",event=>{
        let message;try{message=JSON.parse(String(event.data));}catch{return;}
        if(message.id!==undefined&&pending.has(message.id)){
          const item=pending.get(message.id);clearTimeout(item.timer);pending.delete(message.id);item.resolve(message.result||null);
        }
        if(message.method==="textDocument/publishDiagnostics"){
          window.LuzaCodeEditor?.applyLspDiagnostics(message.params?.diagnostics||[]);
        }
      });
      socket.addEventListener("close",()=>{ready=false;window.LuzaCodeEditor?.setLspCompletionProvider(null);status("LSP desligado");});
      socket.addEventListener("error",()=>status("Falha na ligação LSP"));
      return true;
    },
    openFile(path,extension,contents){
      const language=languageFor(extension);
      if(!language)return;
      const uri=uriFor(path);
      if(current.uri&&current.uri!==uri)send({jsonrpc:"2.0",method:"textDocument/didClose",params:{textDocument:{uri:current.uri}}});
      current={path,language,text:String(contents||""),uri,version:1};
      if(baseUrl&&socketLanguage&&socketLanguage!==language){
        const activeBase=baseUrl;
        closeSocket();
        this.connect(activeBase);
        return;
      }
      if(ready)sendOpen();
      else if(baseUrl&&(!socket||socket.readyState===WebSocket.CLOSED))this.connect(baseUrl);
    },
    openCurrentFile(){if(ready)sendOpen();},
    documentChanged(text){
      if(!current.uri)return;
      current.text=String(text||"");current.version++;
      if(ready)send({jsonrpc:"2.0",method:"textDocument/didChange",params:{
        textDocument:{uri:current.uri,version:current.version},
        contentChanges:[{text:current.text}]
      }});
    },
    disconnect(){baseUrl="";closeSocket();status("LSP desligado");}
  };
})();