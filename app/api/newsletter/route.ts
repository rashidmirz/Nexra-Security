import nodemailer from "nodemailer";
import { createHash } from "node:crypto";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const mailbox = "security@nexrasecurity.com";
const consent = "I agree to receive Nexra product news and cybersecurity updates.";
// Best-effort per-instance abuse protection; no subscriber database or external processor.
const attempts = new Map<string, {count:number; until:number}>();
function reply(request:Request, message:string, status:number) {
  const headers = {"Cache-Control":"no-store", "X-Robots-Tag":"noindex"};
  if (request.headers.get("accept")?.includes("application/json"))
    return Response.json({message}, {status, headers});
  return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nexra newsletter</title><body style="font-family:system-ui;background:#f4f4f4;color:#040404;padding:10%;max-width:700px"><h1>Nexra updates</h1><p>${message}</p><a href="/">Return to Nexra Security</a></body></html>`,{status,headers:{...headers,"Content-Type":"text/html; charset=utf-8"}});
}
export async function POST(request:Request) {
  const origin = request.headers.get("origin");
  const allowed = new Set(["https://www.nexrasecurity.com","https://nexrasecurity.com"]);
  if(process.env.VERCEL_URL) allowed.add("https://"+process.env.VERCEL_URL);
  if(process.env.NODE_ENV !== "production") allowed.add(new URL(request.url).origin);
  if(!origin || !allowed.has(origin)) return reply(request,"Please submit using the form on our website.",403);
  if(!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded")) return reply(request,"Please use the website subscription form.",415);
  if(Number(request.headers.get("content-length") || 0)>2048) return reply(request,"The submission is too large.",413);
  let body = "";
  const reader=request.body?.getReader();
  if(!reader) return reply(request,"Please enter your email address.",400);
  const chunks:Uint8Array[]=[];let bytes=0;
  while(true){const chunk=await reader.read();if(chunk.done) break;bytes+=chunk.value.byteLength;if(bytes>2048){await reader.cancel();return reply(request,"The submission is too large.",413);}chunks.push(chunk.value);}
  body=Buffer.concat(chunks).toString("utf8");
  const fields=new URLSearchParams(body);
  const email=(fields.get("email") || "").trim();
  if(fields.get("_honey")) return reply(request,"Unable to accept this submission.",400);
  if(email.length>254 || !/^[A-Za-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/.test(email)) return reply(request,"Please enter a valid email address.",400);
  if(fields.get("consent")!==consent) return reply(request,"Please agree to receive Nexra updates before subscribing.",400);
  if(!process.env.SMTP_PASSWORD) return reply(request,"Subscriptions are temporarily unavailable. Please try again later.",503);
  const now=Date.now();
  attempts.forEach((value,key)=>{if(value.until<now) attempts.delete(key);});
  const key=createHash("sha256").update(request.headers.get("x-vercel-forwarded-for") || request.headers.get("x-forwarded-for") || "unknown").digest("hex");
  const entry=attempts.get(key) || {count:0,until:now+15*60*1000};
  if(entry.count>=5 || attempts.size>10000) return reply(request,"Too many requests. Please try again in 15 minutes.",429);
  entry.count++;attempts.set(key,entry);
  const transport=nodemailer.createTransport({host:"smtp.hostinger.com",port:465,secure:true,auth:{user:mailbox,pass:process.env.SMTP_PASSWORD},connectionTimeout:10000,greetingTimeout:10000,socketTimeout:15000});
  try {
    const result=await transport.sendMail({from:{name:"Nexra website",address:mailbox},to:mailbox,replyTo:email,subject:"Nexra newsletter subscriber",text:`Newsletter signup request\n\nEmail: ${email}\nReceived (UTC): ${new Date().toISOString()}\nConsent: ${consent}\nConsent version: 2026-12-09\nSource: Nexra website newsletter form\n\nThis is a signup request, not verification of email ownership. Manage updates and withdrawal requests in the security mailbox.`});
    if(!result.accepted?.length) throw new Error("not accepted");
    return reply(request,"Thank you. Your subscription request has been received.",200);
  } catch {
    return reply(request,"We could not receive your request right now. Please try again later.",502);
  } finally {transport.close();}
}
