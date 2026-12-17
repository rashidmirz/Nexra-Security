import nodemailer from "nodemailer";
import {createHash,randomUUID} from "node:crypto";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const mailbox="sales@nexrasecurity.com";
const attempts=new Map<string,{count:number;until:number}>();
function reply(request:Request,message:string,status:number){const headers={"Cache-Control":"no-store","X-Robots-Tag":"noindex"};if(request.headers.get("accept")?.includes("application/json"))return Response.json({message},{status,headers});return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nexra enquiry</title><link rel="stylesheet" href="/site/assets/reference.css"><link rel="stylesheet" href="/site/assets/audit.css"></head><body><main class="off-wrap audit-hero"><h1>${status===200?"Enquiry received":"Enquiry not submitted"}</h1><p class="audit-lead">${message}</p><a href="/site/demo/">Back to the demo page</a> <a href="mailto:sales@nexrasecurity.com">Email sales</a></main></body></html>`,{status,headers:{...headers,"Content-Type":"text/html; charset=utf-8"}})}
export function GET(){
 return Response.json({available:Boolean(process.env.SALES_SMTP_PASSWORD?.trim())},
  {headers:{"Cache-Control":"no-store","X-Robots-Tag":"noindex"}});
}
export async function POST(request:Request){
 const origin=request.headers.get("origin"),allowed=new Set(["https://www.nexrasecurity.com","https://nexrasecurity.com"]);
 if(process.env.VERCEL_URL)allowed.add("https://"+process.env.VERCEL_URL);
 if(process.env.NODE_ENV!=="production")allowed.add(new URL(request.url).origin);
 if(!origin||!allowed.has(origin))return reply(request,"Please use the enquiry form on the Nexra website.",403);
 if(!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded"))return reply(request,"Please use the website enquiry form.",415);
 if(Number(request.headers.get("content-length")||0)>16000)return reply(request,"Your request is too large. Please shorten the message.",413);
 const reader=request.body?.getReader();if(!reader)return reply(request,"Please complete the required fields.",400);
 const chunks:Uint8Array[]=[];let bytes=0;
 while(true){const next=await reader.read();if(next.done)break;bytes+=next.value.byteLength;if(bytes>16000){await reader.cancel();return reply(request,"Your request is too large. Please shorten the message.",413)}chunks.push(next.value)}
 const fields=new URLSearchParams(Buffer.concat(chunks).toString("utf8"));
 const name=(fields.get("name")||"").trim(),email=(fields.get("email")||"").trim(),company=(fields.get("company")||"").trim(),role=(fields.get("role")||"").trim(),message=(fields.get("message")||"").trim(),kind=fields.get("kind");
 if(fields.get("website"))return reply(request,"Unable to accept this submission.",400);
 if(!name||name.length>100||!company||company.length>150||role.length>100||!message||message.length>3000||!["demo","partner"].includes(kind||""))return reply(request,"Please check your name, company and enquiry details.",400);
 if(/[\r\n]/.test(name+company+role)||email.length>254||!/^[A-Za-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/.test(email))return reply(request,"Please enter a valid work email and contact details.",400);
 if(fields.get("consent")!=="yes")return reply(request,"Please agree to the use of your details for this enquiry.",400);
 const now=Date.now();attempts.forEach((v,k)=>{if(v.until<now)attempts.delete(k)});
 const key=createHash("sha256").update(request.headers.get("x-vercel-forwarded-for")||request.headers.get("x-forwarded-for")||"unknown").digest("hex"),entry=attempts.get(key)||{count:0,until:now+900000};
 if(entry.count>=5||attempts.size>10000)return reply(request,"Too many requests. Please try again in 15 minutes or email sales@nexrasecurity.com.",429);
 entry.count++;attempts.set(key,entry);
 if(!process.env.SALES_SMTP_PASSWORD)return reply(request,"Online enquiries are temporarily unavailable. Please email sales@nexrasecurity.com; your request has not been submitted.",503);
 const id=randomUUID();const transport=nodemailer.createTransport({host:"smtp.hostinger.com",port:465,secure:true,auth:{user:mailbox,pass:process.env.SALES_SMTP_PASSWORD},connectionTimeout:10000,greetingTimeout:10000,socketTimeout:15000});
 try{const result=await transport.sendMail({from:{name:"Nexra website",address:mailbox},to:mailbox,replyTo:email,subject:kind==="partner"?"Nexra partnership enquiry":"Nexra demo enquiry",text:`Reference: ${id}\nName: ${name}\nEmail: ${email}\nCompany: ${company}\nRole: ${role||"Not supplied"}\nRequest: ${kind}\nReceived UTC: ${new Date().toISOString()}\n\n${message}\n\nConsent: respond to this enquiry under website privacy notice, version 2026-12-14. No marketing subscription. Sender identity is not verified.`});if(!result.accepted?.length)throw Error("not accepted");return reply(request,`Thank you. Your enquiry has been received. Our team will contact you to discuss next steps. Reference: ${id}.`,200)}catch{return reply(request,"We could not confirm delivery. Please retry or email sales@nexrasecurity.com directly.",502)}finally{transport.close()}
}
