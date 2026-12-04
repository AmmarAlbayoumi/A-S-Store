(()=>{const base=new URL('.',document.currentScript.src).href;const real=window.fetch.bind(window);
const J=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{'Content-Type':'application/json'}});
window.fetch=async(u,o)=>{let s=typeof u==='string'?u:u.url;if(!s.startsWith('/api/'))return real(u,o);const m=((o&&o.method)||'GET').toUpperCase();const url=new URL(s,'http://x');const p=url.pathname;
 if(m==='GET'){if(p==='/api/config')return real(base+'data/config.json');
  if(p==='/api/products'){const r=await real(base+'data/products.json');const d=await r.json();const q=(url.searchParams.get('q')||'').trim().toLowerCase();if(!q)return J(d);const f=x=>[x.name_ar,x.name_en,x.brand,x.desc_ar,x.desc_en].join(' ').toLowerCase().includes(q);if(Array.isArray(d))return J(d.filter(f));const k=d.rows?'rows':'products';return J({...d,[k]:(d[k]||[]).filter(f)})}
  const mm=p.match(/^\/api\/products\/(\d+)$/);if(mm){const d=await (await real(base+'data/details.json')).json();return d[mm[1]]?J(d[mm[1]]):J({error:'none'},404)}
  if(p.startsWith('/api/account'))return J({error:'auth'},401);return J({error:'preview'},404)}
 return J({error:p.startsWith('/api/account')?'auth':'demo'},p.startsWith('/api/account')?401:403)};
addEventListener('DOMContentLoaded',()=>{const b=document.createElement('div');b.textContent='معاينة للشكل فقط. مفيش طلبات ولا حسابات هنا. Preview only: no orders.';b.style.cssText='background:#c9a227;color:#111;text-align:center;font:600 12px sans-serif;padding:5px 8px';document.body.insertBefore(b,document.body.firstChild)})})();