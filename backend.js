function signature(s){
 let h=2166136261
 for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)
 return s.length+":"+h
}
const locks=new Map(),waiting=new Map(),db=spindle.userStorage
const file="library.json"
const empty=()=>({rev:0,cats:["전연령","성인"],items:[],prefs:[]})
function queue(uid,fn){
 const p=(locks.get(uid)||Promise.resolve()).catch(()=>{}).then(fn)
 locks.set(uid,p)
 return p.finally(()=>{if(locks.get(uid)===p)locks.delete(uid)})
}
function valid(ok){if(!ok)throw Error("invalid")}
function str(s,max){valid(typeof s==="string"&&s.length<=max);return s}
function key(s){valid(typeof s==="string"&&/^[a-zA-Z0-9_-]{1,100}$/.test(s));return s}
function clean(d){
 valid(Array.isArray(d.cats)&&Array.isArray(d.items)&&Array.isArray(d.prefs))
 const cats=d.cats.map(c=>str(c,22).trim()),ids=new Set(),names=new Set()
 valid(cats.length&&new Set(cats).size===cats.length&&cats.every(c=>c&&!["전체","즐겨찾기"].includes(c)))
 const items=d.items.map(x=>{
  const title=str(x.title,48).normalize("NFC"),id=key(x.id),body=str(x.body,40000)
  valid(title&&!/[\s/]/.test(title)&&body.trim()&&cats.includes(x.cat)&&!ids.has(id)&&!names.has(title.toLowerCase()))
  ids.add(id);names.add(title.toLowerCase())
  return {id,title,body,cat:x.cat,desc:str(x.desc,300),star:!!x.star,uses:Number.isSafeInteger(x.uses)&&x.uses>0?x.uses:0}
 })
 const prefs=d.prefs.filter(p=>ids.has(p.id)).map(p=>({id:p.id,room:key(p.room),swap:!!p.swap,u:str(p.u,80),c:str(p.c,80)}))
 return {cats,items,prefs}
}
const get=async(uid,f,init)=>await db.exists(f,uid)?await db.getJson(f,{userId:uid}):init
const put=(uid,f,v)=>db.setJson(f,v,{userId:uid,indent:0})
const historyFile=r=>"sent-"+key(r)+".json"
async function save(uid,d){
 d.rev++
 await put(uid,file,d)
 spindle.sendToFrontend({change:d.rev},uid)
 return d
}
spindle.onFrontendMessage(async(p,uid,sid)=>{
 if(!uid||!p?.id)return
 const reply=v=>spindle.sendToFrontend({id:p.id,...v},uid,{frontendSessionId:sid})
 try{
  const result=await queue(uid,async()=>{
   if(p.action==="cancel"){
    waiting.delete(uid+":"+key(p.room)+":"+p.ticket)
    return {ok:true}
   }
   if(p.action==="history")return {rows:await get(uid,historyFile(p.room),{})}
   const d=await get(uid,file,empty())
   if(p.action==="read")return {data:d}
   if(p.rev!==d.rev)return {error:"다른 기기에서 변경됐어요. 목록을 새로 확인해주세요.",data:d}
   if(p.action==="save")return {data:await save(uid,{...clean(p.data),rev:d.rev})}
   if(p.action==="arm"){
    valid(d.items.some(x=>x.id===p.item)&&Number.isInteger(p.at)&&p.at>=0&&Number.isInteger(p.len)&&p.len>0)
    const token=uid+":"+key(p.room)+":"+p.id
    waiting.set(token,{uid,room:p.room,item:p.item,title:d.items.find(x=>x.id===p.item).title,at:p.at,len:p.len,sig:str(p.sig,64)})
    setTimeout(()=>waiting.delete(token),60000)
    return {ok:true,ticket:p.id}
   }
   throw Error()
  })
  reply(result)
 }catch{reply({error:"저장 형식이나 서버 연결을 확인해주세요."})}
})
spindle.on("MESSAGE_SENT",({chatId,message:m},uid)=>{
 if(!uid||!m?.is_user||!waiting.size)return
 const sig=signature(m.content)
 for(const [k,p] of waiting){
  if(p.uid!==uid||p.room!==chatId||p.sig!==sig)continue
  waiting.delete(k)
  return queue(uid,async()=>{
   const d=await get(uid,file,empty()),x=d.items.find(x=>x.id===p.item)
   if(!x)return
   const f=historyFile(chatId),rows=await get(uid,f,{})
   rows[m.id]={title:p.title||x.title,at:p.at,len:p.len,sig}
   await put(uid,f,rows)
   spindle.sendToFrontend({room:chatId,row:rows[m.id],mid:m.id},uid)
   x.uses++
   await save(uid,d)
  }).catch(()=>spindle.sendToFrontend({warning:true},uid))
 }
})
