// End-to-end verification using the private local provisioning result. Prints no tokens or password.
import fs from 'node:fs/promises';
const credentials=Object.fromEntries((await fs.readFile(new URL('../../backendKoraAi/.env.developer-login.local',import.meta.url),'utf8')).split(/\r?\n/).filter(x=>x&&!x.startsWith('#')).map(x=>{const i=x.indexOf('=');return[x.slice(0,i),x.slice(i+1)];}));
const base='http://localhost:3005',jar=new Map();
async function send(path,options={}){const r=await fetch(base+path,{...options,redirect:'manual',headers:{...options.headers,Cookie:[...jar].map(([k,v])=>k+'='+v).join('; ')}});for(const cookie of r.headers.getSetCookie()){const pair=cookie.split(';')[0],i=pair.indexOf('=');jar.set(pair.slice(0,i),pair.slice(i+1));}return r;}
const csrf=await(await send('/api/auth/csrf')).json();
const login=await send('/api/auth/callback/credentials',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded','X-Auth-Return-Redirect':'1'},body:new URLSearchParams({csrfToken:csrf.csrfToken,email:credentials.DEVELOPER_EMAIL,password:credentials.DEVELOPER_PASSWORD,callbackUrl:base+'/dashboard'})});
const outcome=await login.json().catch(()=>({}));
const session=await(await send('/api/auth/session')).json();
if(session?.user?.email!==credentials.DEVELOPER_EMAIL||session?.user?.role!=='developer'||!session?.accessToken)throw new Error('NextAuth credentials flow did not establish a Developer session: '+JSON.stringify({status:login.status,outcome,cookies:[...jar.keys()]}));
const page=await send('/dashboard');if(page.status!==200)throw new Error('Authenticated dashboard returned '+page.status);
console.log(JSON.stringify({nextAuthLogin:'passed',sessionRole:session.user.role,dashboard:page.status,cookieIsolation:[...jar.keys()].some(x=>x.includes('novya-developer.session-token'))}));
