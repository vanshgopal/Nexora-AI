import { put } from '@vercel/blob';
import { randomUUID, createHash } from 'node:crypto';
export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed.'});
 const origin=req.headers.origin;
 if(origin){try{if(new URL(origin).host!==req.headers.host)return res.status(403).json({error:'Origin not allowed.'});}catch{return res.status(403).json({error:'Invalid origin.'});}}
 let d=req.body;if(typeof d==='string'){try{d=JSON.parse(d)}catch{return res.status(400).json({error:'Invalid submission.'})}}
 if(!d||typeof d!=='object'||Array.isArray(d))return res.status(400).json({error:'Invalid submission.'});
 if(typeof d.website==='string'&&d.website.trim())return res.status(200).json({ok:true});
 const clean=(v,n)=>typeof v==='string'?v.trim().replace(/[\u0000-\u001f\u007f]/g,'').slice(0,n):'';
 const name=clean(d.name,80),email=clean(d.email,254).toLowerCase(),company=clean(d.company,120),service=clean(d.service,80),message=clean(d.message,3000);
 if(name.length<2||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!service||message.length<10)return res.status(400).json({error:'Please check the required fields.'});
 if(d.consent!=='on'&&d.consent!==true)return res.status(400).json({error:'Please confirm consent.'});
 if(Buffer.byteLength(JSON.stringify(d),'utf8')>12000)return res.status(413).json({error:'Submission too large.'});
 const token=process.env.BLOB_READ_WRITE_TOKEN;if(!token)return res.status(503).json({error:'Secure enquiry storage is not configured. Please email vgsingh09@gmail.com.'});
 const forwarded=String(req.headers['x-forwarded-for']||'').split(',')[0].trim();
 const record={id:randomUUID(),receivedAt:new Date().toISOString(),name,email,company,service,message,consent:true,source:'website',ipDigest:forwarded?createHash('sha256').update(forwarded+token.slice(0,12)).digest('hex'):null};
 try{await put('private-leads/'+record.receivedAt.slice(0,10)+'/'+record.id+'.json',JSON.stringify(record),{access:'private',addRandomSuffix:false,contentType:'application/json',token});return res.status(201).json({ok:true,id:record.id});}
 catch{return res.status(500).json({error:'We could not securely save this enquiry. Please retry or email vgsingh09@gmail.com.'});}
}