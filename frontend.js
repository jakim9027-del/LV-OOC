const STYLE=`
.oc,.oc *{box-sizing:border-box}
.oc{--ac:var(--lumiverse-primary,#7254ad);--soft:color-mix(in srgb,var(--ac) 9%,white);font:14px/1.55 system-ui,sans-serif;color:#23252b;background:white;border:1px solid #e6e6e8;box-shadow:0 12px 55px #1112;text-align:left;color-scheme:light}
.oc-modal{position:fixed;inset:0;margin:auto;width:min(570px,94vw);max-width:94vw;max-height:90dvh;padding:20px;border-radius:17px;overflow:auto;overscroll-behavior:contain}
.oc-modal[open],.oc-names,.oc-body{display:flex;flex-direction:column;gap:12px}
.oc-modal>*{flex:none}
.oc-modal::backdrop{background:#15151b63}
.oc :is(input,textarea,select,button){font:inherit;letter-spacing:normal;line-height:1.4;background:white;color:inherit;border:1px solid #dedfe3;border-radius:9px;min-width:0;padding:9px 11px;box-shadow:none}
.oc :is(input,textarea){width:100%;font-size:14px}
.oc textarea{height:clamp(120px,24dvh,320px);resize:vertical;line-height:1.65}
.oc input[type=checkbox]{width:17px;height:17px;accent-color:var(--ac)}
.oc :is(input,textarea,select):focus{outline:1px solid var(--ac)}
.oc select{max-width:36%;font-size:13px;padding:8px}
.oc button{cursor:pointer;flex:none;background:transparent;border:0;min-height:34px;font-size:13px;font-weight:550;white-space:nowrap}
.oc button:disabled{opacity:.35;cursor:default}
.oc button:active,.oc .current,.oc .active{background:var(--soft);color:var(--ac)}
.oc button.primary{background:var(--ac);color:var(--lumiverse-primary-contrast,white);padding:10px 19px}
.oc .oc-icon{font:21px/1 system-ui;width:34px;padding:0;display:grid;place-items:center}
.oc-line,.oc-pages,.oc-foot,.oc-add,.oc-tabs{display:flex;align-items:center;gap:8px}
.oc .grow{min-width:0;flex:1}
.oc-head{padding-bottom:10px;border-bottom:1px solid #eee;gap:3px}
.oc-heading{font-size:18px;font-weight:700;overflow-wrap:anywhere}
.oc-pages{justify-content:center;font-size:12px;color:#666}
.oc-foot,.oc-add{justify-content:flex-end;border-top:1px solid #eee;padding-top:10px}
.oc .faint,.oc small{color:#777b85;font-size:12px;font-weight:400}
.oc-tabs{gap:4px;overflow:auto;scrollbar-width:none}
.oc-entries{display:grid;gap:6px}
.oc-entry{border:1px solid #e9e9ec;border-radius:11px;padding:2px 6px}
.oc .oc-name{text-align:left;padding:7px 9px;display:block}
.oc-name>*{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.oc-name strong{font-size:14px}
.oc-warn{font-size:12px;color:#c23636}
.oc-count{text-align:right}
.oc-names span{min-width:102px;font-size:13px}
.oc-names>button{border:1px solid #eee}
.oc-preview{white-space:pre-wrap;overflow-wrap:anywhere;max-height:24dvh;overflow:auto;background:#f7f7f8;padding:12px;border-radius:9px}
.oc-empty{padding:32px 6px;text-align:center;color:#81818a;font-size:13px}
.oc-pop:not([hidden]){display:flex;flex-direction:column}
.oc-pop{position:fixed;transform:translateY(-100%);z-index:10050;border-radius:14px;padding:5px 0;overflow:hidden;box-shadow:0 2px 18px #0001}
.oc-pop .oc-tabs{padding:0 9px 4px;border-bottom:1px solid #eee;flex:none}
.oc-options{overflow:auto;max-height:250px;overscroll-behavior:contain;padding:0 5px}
.oc-option{height:50px;border-radius:7px}
.oc-add{padding:2px 6px 0;color:var(--ac)}
.oc-add button{min-height:30px;padding:5px 8px}
.oc-book{border:0;padding:0;background:none;display:grid;place-items:center;color:#575b63;width:28px;flex:none;cursor:pointer;height:36px}
.oc-book svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linejoin:round}
.wa-tools .oc-slash{margin-left:6px}
.oc-ink{position:fixed;pointer-events:none;overflow:hidden;color:transparent;z-index:1000}
.oc-accent{color:var(--lumiverse-primary,#7254ad)!important}
.oc-original{display:none!important}
.oc-short{white-space:pre-wrap;overflow-wrap:anywhere}
@media(max-width:680px){
.oc-modal{padding:14px;border-radius:14px;max-height:90dvh}
.oc-options{max-height:200px}
.oc-pop .oc-option .oc-name strong{font-weight:500}
.oc-line,.oc-foot{gap:4px}
.oc button{padding:7px 9px}
.oc .oc-name{padding-inline:6px}
.oc .oc-icon{width:32px}
.oc .oc-heading{font-size:17px}
.oc-names span{min-width:92px}
.oc-modal[open]{gap:10px}
.oc .oc-tabs button{font-size:12px}
[data-wave-chat] .wa-tools:has(.oc-slash) button:not(:last-child){flex-basis:23px;width:23px}
}
@media(max-width:375px){
[data-wave-chat] .wa-tools:has(.oc-slash) button:not(:last-child){flex-basis:20px;width:20px}
.wa-tools .oc-slash{margin-left:4px}
.oc-foot button.primary{padding-inline:12px}
}
.oc-modal input:not([type=checkbox]){flex:1 1 auto;min-height:39px}
.oc .oc-tabs button{max-width:100%;overflow:hidden;text-overflow:ellipsis}
.oc .oc-head .oc-icon{font-family:system-ui,sans-serif}
.oc-modal .oc-foot{position:sticky;bottom:-1px;background:white;z-index:1}
.oc-pop{transform:translateY(-100%);max-width:calc(100vw - 12px)}
@media(hover:hover){.oc button:not(.primary):hover,.oc-entry:hover,.oc-option:hover{background:#f4f5f7}}

[data-component=InputArea] textarea.oc-sending{opacity:.08!important;pointer-events:none}

.oc .oc-head .oc-icon svg{width:16px;height:16px;stroke-width:1.7}
.oc-tabs{overflow-x:auto;overflow-y:hidden;touch-action:pan-x;overscroll-behavior-x:contain;user-select:none;cursor:grab}
.oc-tabs.dragging,.oc-tabs.dragging button{cursor:grabbing}
.oc-backup{border-top:1px solid #eee;padding-top:10px;white-space:nowrap}
.oc .oc-import{color:var(--ac)}
@media(max-width:375px){.oc .oc-backup button{padding-inline:5px;font-size:12px}}
/* WAVE may replace the search row after inserting the other buttons. */
.wave-library .wa-top .oc-book{order:1;display:grid;place-items:center;box-sizing:border-box;height:36px;width:36px;min-width:36px;padding:0;margin:0;line-height:1;align-self:center;border:1px solid var(--lumiverse-border,#dedfe3);border-radius:7px;background:white;color:#50545e}
.wave-library .wa-top .wa-log{order:2}
.wave-library .wa-top .oc-book svg{display:block;width:20px;height:20px;margin:0}
.oc .oc-icon svg,.oc-slash svg,.oc-name strong svg{display:block;width:18px;height:18px;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.8;fill:none}
[data-wave-chat] .wa-tools button.oc-slash svg,.oc-slash svg{width:11px;height:11px;stroke-width:2.2}
.oc-modal>.oc-tabs{border-bottom:1px solid #e6e6e8;padding-bottom:11px}
.oc-modal select{width:42%;max-width:46%;flex:0 0 42%;text-overflow:ellipsis}
.oc-modal .oc-foot select{flex:1 1 auto;width:auto}
.oc .oc-sort::before{content:"⇅";margin-right:5px}
.oc .oc-more svg{stroke-width:3}
.oc .oc-star svg{width:16px;height:16px}
.oc .oc-star[aria-pressed=true] svg,.oc-name strong svg{fill:currentColor}
.oc-name strong svg{display:inline-block;margin-left:6px;vertical-align:-1px;width:13px;height:13px}
.oc-menu:popover-open{position:fixed;inset:auto;margin:0;display:grid;gap:2px;padding:5px;border-radius:12px;box-shadow:0 4px 20px #1616221a;min-width:126px}
.oc-menu button{text-align:left;padding:9px 13px}
.oc-pop .oc-menu:popover-open{width:100px;min-width:0}
.oc-pop .oc-menu button{text-align:center;justify-content:center;padding-inline:6px}
.oc-menu .oc-danger{color:#bf3737}
.oc-entry .oc-star+.oc-more{margin-left:-5px}
`
function signature(s){
 let h=2166136261
 for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)
 return s.length+":"+h
}
export function setup(ctx){
 const C=ctx.composer, uuid=()=>ctx.uuid.v4(), $=(s,n=document)=>n.querySelector(s)
 const field=()=>$('[data-component="InputArea"] textarea[class*="_textarea_"]')||$('[data-component="InputArea"] textarea')
 const room=()=>C.getState().chatId
 const mobile=()=>matchMedia("(max-width:680px)").matches
 const off=[],pending=new Map()
 let revisionPending=0,data,dead=false,activeRoom,rows={},picked,filter="전체",tab="전체",page=1,q="",sort="이름순",batch=null,saving=false,busy=false,editingRev
 function on(n,type,fn,cap=false){n.addEventListener(type,fn,cap);off.push(()=>n.removeEventListener(type,fn,cap))}
 function el(tag,cl="",txt){
  const a=document.createElement(tag);a.className=cl
  if(txt!=null)a.textContent=txt
  return a
 }
 const box=(cl,...nodes)=>{const a=el("div",cl);a.append(...nodes);return a}
 const line=(...ns)=>box("oc-line",...ns)
 const label=(s,cl="")=>el("span",cl,s)
 function btn(s,fn,cl="",title=s){
  const b=el("button",cl,s);b.type="button";b.title=title;b.setAttribute("aria-label",title)
  b.onclick=e=>{e.stopPropagation();fn(e)}
  return b
 }
 function inp(h,v="",max=100){
  const a=el("input");a.placeholder=h;a.setAttribute("aria-label",h);a.value=v;a.maxLength=max
  return a
 }
 const select=(opts,v,fn)=>{const s=el("select");for(const val of opts)s.add(new Option(val,val));s.value=v;s.onchange=()=>fn(s.value);return s}
 const modal=el("dialog","oc oc-modal"),pop=box("oc oc-pop"),ink=box("oc-ink")
 pop.hidden=ink.hidden=true;ink.setAttribute("aria-hidden","true")
 document.body.append(modal,pop,ink)
 const remove=ctx.dom.addStyle(STYLE)
 const warn=s=>{if(modal.open){let n=$(".oc-warn",modal);if(!n){n=box("oc-warn");modal.prepend(n)}n.textContent="！⃝ "+s}else ctx.toast.error(s)}
 function ask(action,opts={}){
  return new Promise((resolve,reject)=>{
   const id=uuid(),timer=setTimeout(()=>{pending.delete(id);reject(Error("서버 응답이 늦어요. 다시 시도해주세요."))},12000)
   pending.set(id,p=>{clearTimeout(timer);pending.delete(id)
    if(p.data&&(!data||data.rev<=p.data.rev))data=p.data
    if(p.error)reject(Error(p.error));else resolve(p)
   })
   ctx.sendToBackend({id,action,rev:data?.rev,...opts})
  })
 }
 async function load(){
  try{await ask("read");if(dead)return
   if(modal.open&&modal.dataset.mode==="list"&&!saving&&!modal.contains(document.activeElement?.closest("input")))list()
   sync()
  }catch(e){if(!dead)warn(e.message)}
 }
 off.push(ctx.onBackendMessage(p=>{
  if(p?.id)return pending.get(p.id)?.(p)
  if(p?.mid&&p.room===activeRoom){rows[p.mid]=p.row;paint()}
  if(p?.change>data?.rev){if(saving)revisionPending=p.change;else load()}
  if(p?.warning)warn("전송 기록 표시를 저장하지 못했어요.")
 }))
 async function save(update,next=list,rev=data.rev){
  if(saving)return
  saving=true
  try{
   if(rev!==data.rev)throw Error("목록이 변경됐어요. 다시 열어주세요.")
   const d=structuredClone(data);update(d)
   await ask("save",{data:d});if(!dead)next()
  }catch(e){warn(e.message)}finally{saving=false;if(revisionPending>data.rev)load()}
 }
 function close(){modal.close();modal.replaceChildren();batch=null}
 function screen(title,mode,back,...tools){
  hide();modal.dataset.mode=mode
  const head=line(...(back?[btn("‹",back,"oc-icon","뒤로")]:[]),label(title,"oc-heading grow"),...tools,iconBtn("닫기","M5 5L19 19M19 5L5 19",close))
  head.classList.add("oc-head");modal.replaceChildren(head)
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
 }
 function confirmBox(title,text,action,back,go){
  screen(title,"confirm",back)
  modal.append(box("oc-warn","！⃝ "+text),box("oc-foot",btn("취소",back),btn(action,go,"primary")))
 }
 const cats=()=>["전체","즐겨찾기",...data.cats]
 function tabs(v,fn){
  const a=box("oc-tabs")
  let drag=null,moved=false
  a.addEventListener("pointerdown",e=>{
   moved=false
   if(e.pointerType==="touch"||e.button!==0||a.scrollWidth<=a.clientWidth)return
   drag={id:e.pointerId,x:e.clientX,left:a.scrollLeft}
  })
  a.onpointermove=e=>{
   if(e.pointerId!==drag?.id||!(e.buttons&1))return
   const dx=e.clientX-drag.x
   if(!moved&&Math.abs(dx)<5)return
   if(!moved){moved=true;a.setPointerCapture(e.pointerId);a.classList.add("dragging")}
   a.scrollLeft=drag.left-dx
  }
  a.onpointerup=a.onpointercancel=a.onlostpointercapture=()=>{drag=null;a.classList.remove("dragging")}
  a.addEventListener("click",e=>{if(moved&&e.detail){e.preventDefault();e.stopImmediatePropagation()}},true)
  for(const c of cats())a.append(btn(c,()=>fn(c),c===v?"current":""))
  requestAnimationFrame(()=>{const b=$(".current",a);if(b)a.scrollLeft=Math.max(0,b.offsetLeft-a.offsetLeft-20)})
  return a
 }
 const norm=s=>s.normalize("NFC").toLowerCase()
 function matches(c,s,short=false){
  return data.items.filter(x=>(c==="전체"||(c==="즐겨찾기"?x.star:x.cat===c))&&norm(short?x.title:x.title+" "+x.desc+" "+x.body).includes(norm(s)))
   .sort((a,b)=>Number(b.star)-Number(a.star)||((short||sort==="빈도순")?b.uses-a.uses:0)||a.title.localeCompare(b.title,"ko"))
 }
 function glyph(path){
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg")
  const p=document.createElementNS(svg.namespaceURI,"path")
  svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("aria-hidden","true")
  p.setAttribute("d",path);svg.append(p);return svg
 }
 function iconBtn(title,path,fn,cl=""){
  const b=btn("",fn,"oc-icon "+cl,title)
  b.append(glyph(path));return b
 }
 const starPath="M11.1 3.2Q12 1.4 12.9 3.2L15.3 8L20.6 8.8Q22.6 9.1 21.2 10.5L17.3 14.3L18.2 19.6Q18.5 21.6 16.8 20.7L12 18.2L7.2 20.7Q5.5 21.6 5.8 19.6L6.7 14.3L2.8 10.5Q1.4 9.1 3.4 8.8L8.7 8Z"
 function star(x){
  const b=iconBtn("즐겨찾기",starPath,()=>save(d=>d.items.find(i=>i.id===x.id).star=!x.star),"oc-star")
  b.setAttribute("aria-pressed",String(x.star));return b
 }
 function more(x,cur){
  let opened=null,closeOnClick=false
  const b=iconBtn("단축어 메뉴","M5 12h.01M12 12h.01M19 12h.01",()=>{
   if(cur&&(closeOnClick||opened?.matches(":popover-open"))){
    closeOnClick=false
    if(opened?.matches(":popover-open"))opened.hidePopover()
    return
   }
   const host=cur?pop:modal
   const rev=data.rev, menu=box("oc oc-menu")
   const back=cur?()=>resume(cur):list
   menu.setAttribute("popover","auto")
   const option=(s,fn,cl)=>btn(s,()=>{menu.hidePopover();fn()},cl)
   if(cur)menu.append(option("수정하기",()=>edit(x,false,cur)))
   else menu.append(option("복제",()=>edit(x,true)))
   menu.append(option(cur?"삭제하기":"삭제",()=>confirmBox("단축어 삭제","/"+x.title+" 단축어를 삭제하면 복구할 수 없어요.","삭제",back,()=>save(d=>d.items=d.items.filter(i=>i.id!==x.id),back,rev)),"oc-danger"))
   if(cur)opened=menu
   menu.ontoggle=e=>{if(e.newState==="closed"){if(opened===menu)opened=null;menu.remove()}}
   host.append(menu);menu.showPopover()
   const r=b.getBoundingClientRect(),v=window.visualViewport
   const bottom=(v?.offsetTop||0)+(v?.height||innerHeight)
   menu.style.left=Math.max(6,r.right-menu.offsetWidth)+"px"
   menu.style.top=Math.max((v?.offsetTop||0)+5,r.bottom+menu.offsetHeight+6>bottom?r.top-menu.offsetHeight-4:r.bottom+4)+"px"
  },"oc-more")
  // Native light dismissal can close the popover before click fires.
  if(cur)b.onpointerdown=()=>{closeOnClick=!!opened?.matches(":popover-open")}
  return b
 }
 function itemButton(x,fn,short=false){
  const b=btn("",fn,"oc-name grow",x.title)
  b.append(el("strong","",(short?"/":"")+x.title),el("small","",x.desc||(!short?x.cat:"")))
  if(short&&x.star)b.firstChild.append(glyph(starPath))
  return b
 }
 function list(){
  if(!data){warn("목록을 불러오는 중이에요.");load();return}
  if(!cats().includes(tab))tab="전체"
  screen("OOC 보관함","list",null,iconBtn("설정","M3 7H8M12 7H21M3 17H13M17 17H21M8 7a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M13 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",()=>settings()))
  const search=inp("제목 또는 내용 검색",q),body=box("oc-body");search.autofocus=false
  const render=()=>{
   const a=matches(tab,q),size=mobile()?7:10,last=Math.max(1,Math.ceil(a.length/size))
   page=Math.max(1,Math.min(last,page))
   const strip=line(label("총 "+a.length+"개 · "+page+"/"+last+"페이지","grow faint"),btn(sort,()=>{sort=sort==="이름순"?"빈도순":"이름순";page=1;render()},"oc-sort","정렬 전환"),btn(batch?"취소":"선택",()=>{batch=batch?null:new Set();render()}))
   body.replaceChildren(strip)
   const entries=box("oc-entries")
   if(!a.length)entries.append(box("oc-empty",q?"검색 결과가 없어요.":"등록된 단축어가 없어요."))
   for(const x of a.slice((page-1)*size,page*size)){
    const toggle=()=>{if(!batch)return edit(x);if(batch.has(x.id))batch.delete(x.id);else batch.add(x.id);render()}
    const r=line(itemButton(x,toggle),batch?btn(batch.has(x.id)?"☑":"☐",toggle,"oc-icon","선택"):star(x))
    if(!batch)r.append(more(x))
    r.classList.add("oc-entry");entries.append(r)
   }
   body.append(entries)
   const prev=btn("‹",()=>{page--;render()},"oc-icon","이전 페이지"),next=btn("›",()=>{page++;render()},"oc-icon","다음 페이지")
   prev.disabled=page===1;next.disabled=page===last
   body.append(box("oc-pages",prev,label(page+" / "+last),next))
   if(batch){
    const dest=select(data.cats,data.cats[0],()=>{})
    const done=()=>{batch=null;list()}
    body.append(box("oc-foot",label(batch.size+"개"),dest,btn("이동",()=>batch.size&&save(d=>d.items.forEach(x=>{if(batch.has(x.id))x.cat=dest.value}),done)),btn("삭제",()=>batch.size&&confirmBox("단축어 삭제",batch.size+"개를 삭제하면 복구할 수 없어요.","삭제",list,()=>save(d=>d.items=d.items.filter(x=>!batch.has(x.id)),done)),"primary")))
   }else body.append(box("oc-foot",btn("＋ 단축어 추가",()=>edit(),"primary")))
  }
  search.oninput=()=>{q=search.value;page=1;render()}
  modal.append(search,tabs(tab,c=>{tab=c;page=1;list()}),body);render()
 }
 function settings(index=0){
  const total=Math.ceil(data.cats.length/5)
  index=Math.max(0,Math.min(Number.isInteger(index)?index:0,total-1))
  const reload=()=>settings(index)
  let pendingRename=Promise.resolve(),flush=()=>{}
  const after=fn=>()=>{flush();pendingRename.then(()=>{if(modal.open&&modal.dataset.mode==="settings")fn()})}
  screen("보관함 설정","settings",after(list))
  modal.append(el("strong","","분류 관리"))
  const set=data.cats.slice(index*5,index*5+5)
  for(let c of set){
   const name=inp("분류명",c,22)
   let timer,last=c
   const change=()=>{
    clearTimeout(timer)
    const n=name.value.trim()
    if(n===last)return
    last=n
    pendingRename=pendingRename.then(async()=>{
     if(n===c)return
     if(!n||cats().includes(n)){
      if(name.value.trim()===n){warn("비어 있거나 중복된 분류명은 저장할 수 없어요.");last=c}
      return
     }
     await save(d=>{
      const pos=d.cats.indexOf(c)
      if(pos<0)throw Error("다른 기기에서 분류가 바뀌었어요. 다시 열어주세요.")
      d.cats[pos]=n
      d.items.forEach(x=>{if(x.cat===c)x.cat=n})
     },()=>{
      if(tab===c)tab=n
      if(filter===c)filter=n
      c=n
      if(name.isConnected)$(".oc-warn",modal)?.remove()
     })
     if(c!==n&&last===n)last=c
    })
   }
   name.oninput=e=>{clearTimeout(timer);if(!e.isComposing)timer=setTimeout(change,450)}
   name.oncompositionend=()=>{clearTimeout(timer);timer=setTimeout(change,450)}
   name.onblur=change
   name.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing)name.blur()}
   const prev=flush
   flush=()=>{prev();change()}
   modal.append(line(name,btn("삭제",after(()=>{
    if(data.cats.length<2)return warn("분류는 하나 이상 필요해요.")
    const dest=data.cats.find(t=>t!==c)
    confirmBox("분류 삭제","이 분류의 단축어는 ‘"+dest+"’(으)로 옮겨요.","삭제",reload,()=>save(d=>{d.cats=d.cats.filter(t=>t!==c);d.items.forEach(x=>{if(x.cat===c)x.cat=dest})},reload))
   }))))
  }
  if(total>1){
   const prev=btn("‹",after(()=>settings(index-1)),"oc-icon","이전 분류"),next=btn("›",after(()=>settings(index+1)),"oc-icon","다음 분류")
   prev.disabled=index===0;next.disabled=index===total-1
   modal.append(box("oc-pages",prev,label((index+1)+" / "+total),next))
  }
  const name=inp("새 분류", "",22)
  const add=after(()=>save(d=>{
   const n=name.value.trim();if(!n||cats().includes(n))throw Error("다른 분류명을 입력해주세요.");d.cats.push(n)
  },()=>settings(Math.floor((data.cats.length-1)/5))))
  name.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing)add()}
  modal.append(line(name,btn("추가",add,"primary")))
  const file=el("input");file.type="file";file.accept=".json";file.hidden=true
  file.oncancel=e=>e.stopPropagation()
  file.onchange=async()=>{
   if(!file.files?.length)return
   try{
    const b=JSON.parse(await file.files[0].text())
    if(b.format!=="wave-ooc-1"||!Array.isArray(b.items)||!b.cats?.length)throw Error()
    confirmBox("백업 불러오기","현재 목록을 백업으로 교체합니다. 먼저 내보내기를 권장해요.","불러오기",reload,()=>save(d=>{d.items=b.items;d.cats=b.cats;d.prefs=b.prefs||[]},()=>{q="";tab="전체";list()}))
   }catch{warn("올바른 OOC 백업 파일을 선택해주세요.")}
  }
  modal.append(file,box("oc-line oc-backup",el("strong","grow","백업"),btn("JSON 내보내기",after(()=>{
   const a=el("a");a.download="OOC-"+new Date().toISOString().slice(0,10)+".json"
   a.href=URL.createObjectURL(new Blob([JSON.stringify({format:"wave-ooc-1",...data},null,2)],{type:"application/json"}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
  })),btn("불러오기",()=>file.click(),"oc-import")))
 }
 const expand=(s,o={})=>s.replace(/\{\{(user|char)\}\}|\b(PC|NPC)\b/g,(v,m)=>{
  const u=(m==="user"||v==="PC")!==!!o.swap
  return (u?o.u:o.c)||(m?(u?"{{user}}":"{{char}}"):(u?"PC":"NPC"))
 })
 function names(o,change){
  const u=inp("바꿀 이름 (비우면 그대로)",o.u||"",80),c=inp("바꿀 이름 (비우면 그대로)",o.c||"",80)
  const swap=btn("{{user}} ⇄ {{char}}",()=>{o.swap=!o.swap;swap.classList.toggle("current",o.swap);change()},o.swap?"current":"")
  u.oninput=c.oninput=()=>{o.u=u.value.trim();o.c=c.value.trim();change()}
  return box("oc-names",swap,line(label("{{user}} / PC"),u),line(label("{{char}} / NPC"),c))
 }
 function edit(x,copy=false,fromChat=false){
  editingRev=data.rev
  const back=fromChat?()=>resume(fromChat):list
  const title=inp("제목 · 공백 없이",copy?"":x?.title||"",48),desc=inp("간단 설명 (선택)",x?.desc||"",300)
  const cat=select(data.cats,x?.cat||(data.cats.includes(tab)?tab:data.cats[0]),()=>{})
  const body=el("textarea"),count=label("","faint oc-count"),o={}
  body.value=x?.body||"";body.placeholder="OOC 또는 일반 문장을 입력하세요";body.maxLength=40000
  let timer
  function stats(){
   const s=body.value;count.textContent=Array.from(s).length+"자 · 공백 제외 "+Array.from(s.replace(/\s/g,"")).length+"자"
   clearTimeout(timer);timer=setTimeout(async()=>{
    if(!count.isConnected||!s)return
    let n=Math.ceil(s.length/2)
    try{n=(await ctx.tokens.countText(s)).total_tokens??n}catch{}
    if(body.value===s)count.textContent+=" · 약 "+n+"토큰"
   },380)
  }
  // Keep the untouched placeholders when editing text around a live substitution.
  let source=body.value,shown=source,spans=[]
  function preview(){
   const top=body.scrollTop
   spans=[]
   let delta=0
   shown=source.replace(/\{\{(user|char)\}\}|\b(PC|NPC)\b/g,(raw,m,k,pos)=>{
    const value=expand(raw,o),start=pos+delta
    spans.push({start,end:start+value.length,raw})
    delta+=value.length-raw.length
    return value
   })
   body.value=shown;body.scrollTop=top;stats()
  }
  body.oninput=()=>{
   const s=body.value
   let a=0,b=0
   while(a<Math.min(shown.length,s.length)&&shown[a]===s[a])a++
   while(b<Math.min(shown.length,s.length)-a&&shown.at(-1-b)===s.at(-1-b))b++
   source=s
   spans=spans.filter(t=>{
    if(t.end<=a)return true
    if(t.start<shown.length-b)return false
    t.start+=s.length-shown.length;t.end+=s.length-shown.length;return true
   })
   for(const t of [...spans].reverse())source=source.slice(0,t.start)+t.raw+source.slice(t.end)
   shown=s;stats()
  }
  stats()
  const apply=()=>save(d=>{
   const t=title.value.normalize("NFC"),id=copy||!x?uuid():x.id
   if(!t||/[\s/]/.test(t))throw Error("제목에 공백이나 /를 넣을 수 없어요.")
   if(d.items.some(i=>i.id!==id&&norm(i.title)===norm(t)))throw Error("이미 사용 중인 제목이에요.")
   if(body.value.length>40000)throw Error("본문은 4만 자까지 저장할 수 있어요.")
   if(!body.value.trim())throw Error("본문을 입력해주세요.")
   const a={id,title:t,desc:desc.value,cat:cat.value,body:body.value,uses:copy?0:x?.uses||0,star:copy?false:!!x?.star}
   if(x&&!copy)d.items[d.items.findIndex(i=>i.id===id)]=a;else d.items.push(a)
  },back,editingRev)
  screen(x&&!copy?"단축어 수정":"단축어 추가","edit",back)
  modal.append(line(title,cat),desc,body,count,names(o,preview))
  modal.append(box("oc-foot",btn("취소",back),btn("저장",apply,"primary")))
 }

 let refreshHistory=false,current,focusIndex=0,choices=[],anchor="",frame=0
 function tokens(s){
  if(!data)return []
  return [...s.matchAll(/(?<!\S)\/(\S+)/gu)].map(m=>({at:m.index,token:m[0],x:data.items.find(i=>i.title===m[1])})).filter(t=>t.x)
 }
 function hide(){$(".oc-menu",pop)?.remove();pop.hidden=true;choices=[];current=null}
 function position(){
  const ta=field();if(!ta||pop.hidden)return
  const r=(ta.closest('[data-component="InputArea"]')||ta).getBoundingClientRect()
  const vw=window.visualViewport,top=vw?.offsetTop||0
  Object.assign(pop.style,{left:Math.max(6,r.left)+"px",width:Math.min(r.width,innerWidth-12)+"px",top:(r.top-6)+"px",maxHeight:Math.max(90,r.top-top-12)+"px"})
 }
 function suggest(reset=false){
  const a=field();if(!a||!data||modal.open||busy||a.closest(".wa-extra"))return hide()
  const end=a.selectionStart,s=a.value
  const m=s.slice(0,end).match(/(?<!\S)\/([^\s/]*)$/u)
  if(!m||end!==a.selectionEnd||s[end]&&!/\s/.test(s[end])||picked&&m[0]==="/"+picked.title&&m.index===picked.at)return hide()
  if(tokens(s).some(t=>t.at!==m.index))return hide()
  const k=s+"|"+end
  if(reset||anchor!==k){filter="전체";anchor=k}
  if(!cats().includes(filter))filter="전체"
  const cur=current={at:m.index,end,s,room:room()}
  choices=matches(filter,m[1],true);focusIndex=0
  const options=box("oc-options")
  for(const [i,x] of choices.entries()){
   const r=line(itemButton(x,()=>choose(cur,x),true),more(x,cur))
   r.classList.add("oc-option");if(!i)r.classList.add("active")
   options.append(r)
  }
  if(!choices.length)options.append(box("oc-empty","일치하는 단축어가 없어요."))
  pop.replaceChildren(tabs(filter,c=>{filter=c;suggest()}),options,box("oc-add",btn("＋ 단축어 추가",()=>edit(null,false,cur))))
  pop.hidden=false;position()
 }
 pop.onmousedown=e=>e.preventDefault()
 function choose(cur,x){
  if(room()!==cur.room||C.getState().text!==cur.s)return warn("입력 내용이 바뀌었어요. 다시 선택해주세요.")
  const tag="/"+x.title
  picked={...cur,id:x.id,title:x.title}
  hide();C.setText(cur.s.slice(0,cur.at)+tag+cur.s.slice(cur.end));C.focus()
  const end=cur.at+tag.length;field()?.setSelectionRange(end,end);mirror()
 }
 function resume(cur){
  close()
  if(room()!==cur.room||C.getState().text!==cur.s)return
  C.focus();field()?.setSelectionRange(cur.end,cur.end);suggest()
 }
 function mirror(){
  ink.hidden=true
  const a=field()
  if(!a||!picked||!a.value.includes("/"+picked.title)||busy)return
  const t=tokens(a.value).find(t=>t.x.id===picked.id)
  if(!t)return
  picked.at=t.at
  const r=a.getBoundingClientRect(),cs=getComputedStyle(a)
  const inner=box("",a.value.slice(0,t.at),label(t.token,"oc-accent"),a.value.slice(t.at+t.token.length))
  for(const prop of ["font","lineHeight","letterSpacing","wordSpacing","textAlign","whiteSpace","overflowWrap","wordBreak","padding","tabSize","textIndent"])inner.style[prop]=cs[prop]
  Object.assign(inner.style,{boxSizing:"border-box",width:a.clientWidth+"px",transform:"translateY("+(-a.scrollTop)+"px)"})
  Object.assign(ink.style,{left:r.left+a.clientLeft+"px",top:r.top+a.clientTop+"px",width:a.clientWidth+"px",height:a.clientHeight+"px"})
  ink.replaceChildren(inner);ink.hidden=false
 }
 const stop=e=>{e.preventDefault();e.stopImmediatePropagation()}
 async function send(e){
  const {text:s,chatId:r}=C.getState(),ts=tokens(s)
  if(busy){stop(e);return}
  if(!ts.length&&!picked)return
  stop(e);hide()
  if(ts.length!==1||picked&&picked.id!==ts[0].x.id)return warn("단축어 한 개를 다시 선택해주세요.")
  const {x,at,token}=ts[0],body=x.body
  const prefix=s.slice(0,at),suffix=s.slice(at+token.length),full=prefix+body+suffix
  busy=true;ink.hidden=true
  let ticket,locked
  try{
   const armed=await ask("arm",{item:x.id,room:r,at:prefix.trimStart().length,len:body.trim().length+(prefix.trim()?body.length-body.trimStart().length:0)+(suffix.trim()?body.length-body.trimEnd().length:0),sig:signature(full.trim())})
   ticket=armed.ticket
   if(dead||room()!==r||C.getState().text!==s)return
   locked=field()
   if(locked?.readOnly)locked=null
   if(locked){locked.classList.add("oc-sending");locked.readOnly=true}
   C.setText(full)
   if(C.getState().text!==full)throw Error("본문을 입력할 수 없어요.")
   await C.send()
  }catch(err){warn(err.message||"전송할 수 없어요. 다시 시도해주세요.")}
  finally{
   if(locked){locked.classList.remove("oc-sending");locked.readOnly=false}
   busy=false
   if(!dead&&room()===r){
    if(C.getState().text===full)C.setText(s)
    if(!C.getState().text)picked=null
    else if(ticket&&C.getState().text===s)ask("cancel",{room:r,ticket}).catch(()=>{})
    mirror()
   }
  }
 }
 const sendButton=e=>e.target.closest?.('[data-component="InputArea"] button[class*="_sendBtn_"]')
 on(document,"pointerdown",e=>{
  if(!pop.contains(e.target)&&e.target!==field())hide()
  if(e.pointerType==="touch"&&sendButton(e)&&(busy||picked||tokens(C.getState().text).length))e.stopImmediatePropagation()
 },true)
 on(document,"click",e=>{
  if(sendButton(e))send(e)
  else if(e.target===field())suggest()
 },true)
 on(document,"keydown",e=>{
  if(e.target!==field()||e.isComposing||e.keyCode===229)return
  if(!pop.hidden){
   if(e.key==="Escape"){stop(e);hide();return}
   if(choices.length&&["ArrowDown","ArrowUp"].includes(e.key)){
    stop(e);focusIndex=(focusIndex+(e.key==="ArrowUp"?-1:1)+choices.length)%choices.length
    pop.querySelectorAll(".oc-option").forEach((n,i)=>{n.classList.toggle("active",i===focusIndex);if(i===focusIndex)n.scrollIntoView({block:"nearest"})});return
   }
   if(choices.length&&!e.shiftKey&&["Enter","Tab"].includes(e.key)){stop(e);choose(current,choices[focusIndex]);return}
  }
  if(e.key==="Enter"&&!e.shiftKey){
   if(mobile()&&!e.ctrlKey&&!e.metaKey&&(picked||tokens(e.target.value).length)){e.stopImmediatePropagation();return}
   send(e)
  }
 },true)
 on(document,"input",e=>{
  if(e.target!==field())return
  if(picked&&!tokens(e.target.value).some(t=>t.x.id===picked.id))picked=null
  suggest(true);mirror()
 },true)
 function attach(){
  const top=$(".wave-library .wa-top")||$('[data-component="LandingPageHeader"]'),tools=$(".wa-tools")
  if(top?.classList.contains("wa-top"))document.querySelectorAll('[data-component="LandingPageHeader"] .oc-book').forEach(n=>n.remove())
  if(top&&!$(".oc-book",top)){
   const b=btn("",list,"oc-book","OOC 보관함")
   b.append(glyph("M7 5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v15l-6-5-6 5Z"));top.insertBefore(b,$(".wa-log",top))
  }
  if(tools)document.querySelectorAll('[data-spindle-mount="chat_input_tools_left"] .oc-slash').forEach(n=>n.remove())
  const host=tools||$('[data-spindle-mount="chat_input_tools_left"]')
  if(host&&!$(".oc-slash",host)){
   const b=btn("/",()=>{
    const a=field();if(!a)return
    if(tokens(a.value).length)return warn("한 메시지에는 단축어 하나만 넣을 수 있어요.")
    const at=a.selectionStart,lead=a.value.slice(0,at),tail=a.value.slice(a.selectionEnd)
    const pre=lead+(/\S$/.test(lead)?" /":"/")
    C.setText(pre+(/^\S/.test(tail)?" ":"")+tail);C.focus();a.setSelectionRange(pre.length,pre.length);suggest(true)
   },"oc-slash","단축어")
   b.replaceChildren(glyph("M16.5 3L7.5 21"))
   b.onmousedown=e=>e.preventDefault()
   host.insertBefore(b,tools?$(".wl-money",tools)||tools.lastElementChild:null)
  }
  paint()
 }
 function restore(){
  document.querySelectorAll("[data-oc-seen]").forEach(n=>delete n.dataset.ocSeen)
  document.querySelectorAll(".oc-original").forEach(n=>n.classList.remove("oc-original"))
  document.querySelectorAll(".oc-short").forEach(n=>n.remove())
 }
 function paint(){
  if(!activeRoom||!Object.keys(rows).length)return
  const r=activeRoom
  for(const card of document.querySelectorAll("[data-message-id]")){
   const id=card.dataset.messageId,m=rows[id]
   if(!m)continue
   const n=$("[data-component=MessageContent]",card)
   if(!n||n.dataset.ocSeen===id)continue
   n.dataset.ocSeen=id
   fetch("/api/v1/chats/"+encodeURIComponent(r)+"/messages/"+encodeURIComponent(id),{cache:"no-store",credentials:"same-origin"}).then(res=>res.ok?res.json():null).then(msg=>{
    if(dead||!n.isConnected||r!==activeRoom||msg?.id!==id||!msg.is_user||signature(msg.content)!==m.sig||card.dataset.messageId!==id)return
    const short=box("oc-short",msg.content.slice(0,m.at),label("/"+m.title,"oc-accent"),msg.content.slice(m.at+m.len))
    n.classList.add("oc-original");n.after(short)
   }).catch(()=>{delete n.dataset.ocSeen})
  }
 }
 function sync(){
  const r=room()
  if(r!==activeRoom||refreshHistory){
   refreshHistory=false
   if(r!==activeRoom){picked=null;hide()}
   activeRoom=r;rows={};restore()
   if(r)ask("history",{room:r}).then(p=>{if(!dead&&activeRoom===r){rows={...p.rows,...rows};paint()}}).catch(()=>{})
  }
  if(!busy&&picked&&!C.getState().text.includes("/"+picked.title))picked=null
  attach();mirror()
 }
 off.push(C.onChange(sync))
 const observer=new MutationObserver(records=>{
  for(const r of records){
   if(r.target.closest?.(".oc-original")){
    const n=r.target.closest(".oc-original")
    if(n.nextSibling?.classList?.contains("oc-short")){
     n.nextSibling.remove();n.classList.remove("oc-original");delete n.dataset.ocSeen
     if(!frame)frame=requestAnimationFrame(()=>{frame=0;paint()})
    }
   }
   for(const node of r.removedNodes)if(node.classList?.contains("oc-original")&&r.nextSibling?.classList?.contains("oc-short"))r.nextSibling.remove()
  }
  if(!frame&&records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches("[data-component=LandingPageHeader],.wa-top,.wa-tools,[data-message-id],[data-component=MessageContent],[data-component=InputArea]")||n.querySelector("[data-component=LandingPageHeader],.wa-top,.wa-tools,[data-message-id],[data-component=MessageContent],[data-component=InputArea]")))))frame=requestAnimationFrame(()=>{frame=0;sync()})
 })
 observer.observe(document.body,{subtree:true,childList:true})
 const resize=()=>{mirror();position()}
 on(window,"resize",resize);on(document,"scroll",e=>{if(e.target===field())mirror()},true)
 if(window.visualViewport){on(visualViewport,"resize",resize);on(visualViewport,"scroll",resize)}
 on(document,"visibilitychange",()=>{if(!document.hidden){refreshHistory=true;load()}})
 modal.oncancel=e=>{if(e.target!==modal)return;e.preventDefault();close()}
 modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}}
 load()
 return ()=>{
  dead=true;observer.disconnect();cancelAnimationFrame(frame);off.forEach(f=>f?.())
  restore();document.querySelectorAll("[data-oc-seen]").forEach(n=>delete n.dataset.ocSeen)
  document.querySelectorAll(".oc-slash,.oc-book").forEach(n=>n.remove())
  modal.remove();pop.remove();ink.remove();remove?.()
 }
}
