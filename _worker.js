const api='https://flyembed-panel.pages.dev/flyembed/matches';
const headers={'Cache-Control':'no-store','Content-Type':'application/json'};
export default {
 async fetch(request,env,ctx){
  const url=new URL(request.url);
  if(url.pathname!=='/api/schedule')return env.ASSETS.fetch(request);
  if(request.method!=='GET')return new Response(null,{status:405,headers:{Allow:'GET'}});
  const key=new Request(url.origin+'/__flyembed_backup_v1');
  const cache=caches.default;
  try{
   const upstream=await fetch(api+'?t='+Date.now(),{headers:{Accept:'application/json'},signal:AbortSignal.timeout(12000),cf:{cacheTtl:0,cacheEverything:false}});
   if(!upstream.ok)throw Error();
   const feed=await upstream.json();
   if(!Array.isArray(feed.matches))throw Error('Invalid FlyEmbed feed');
   const leagues=new Map();
   for(const match of feed.matches){
    if(match?.id==null)continue;
    const label=String(match.league||'Other');
    if(!leagues.has(label))leagues.set(label,{label,category:label.toLowerCase(),events:[]});
    leagues.get(label).events.push({
     id:String(match.id),title:[match.teamOne,match.teamTwo].filter(Boolean).join(' vs ')||label,
     home:match.teamOne,away:match.teamTwo,homeBadge:match.teamOneLogo,awayBadge:match.teamTwoLogo,
     date:match.date,time:match.time,iframeUrl:match.iframeUrl
    });
   }
   const body=JSON.stringify({groups:[...leagues.values()],updatedAt:new Date().toISOString()});
   ctx.waitUntil(cache.put(key,new Response(body,{headers:{'Cache-Control':'public,max-age=21600','Content-Type':'application/json'}})).catch(()=>{}));
   return new Response(body,{headers});
  }catch{
   const saved=await cache.match(key);
   if(saved)return new Response(saved.body,{headers:{...headers,'X-Schedule-State':'saved'}});
   return Response.json({error:'Upstream schedule unavailable'},{status:503,headers});
  }
 }
};
