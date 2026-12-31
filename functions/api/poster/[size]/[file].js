// Passes TMDB's official posters, stills and cast photos through our own address, so they can be drawn into shared cards and videos.
export const onRequestGet=async({params,env})=>{if(!/^(w185|w300|w342|w780|w1280|h632|original)$/.test(params.size)||!/^[A-Za-z0-9_-]{5,60}\.(jpg|png)$/.test(params.file))return new Response('Not found',{status:404});
  const r=await fetch(`${env.TMDB_IMG||'https://image.tmdb.org'}/t/p/${params.size}/${params.file}`,{cf:{cacheTtl:604800,cacheEverything:true}}).catch(()=>null);
  if(!r?.ok||!/^image\//.test(r.headers.get('content-type')||''))return new Response('Not found',{status:404});
  return new Response(r.body,{headers:{'content-type':r.headers.get('content-type'),'cache-control':'public, max-age=604800'}})};
