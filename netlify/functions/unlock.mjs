export const config = {path:'/api/unlock',rateLimit:{windowLimit:5,windowSize:180,aggregateBy:['ip','domain']}}
export default async request=>{
 const reply=(status,body={})=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store'}})
 if(request.method!=='POST')return reply(405)
 if(request.headers.get('content-type')!=='application/json')return reply(400)
 const data=JSON.parse(process.env.WRAPPED_PRIVATE||'{}')
 if(!data.pin||!data.items)return reply(503)
 const body=await request.json().catch(()=>null)
 if(typeof body?.pin!=='string'||body.pin!==data.pin)return reply(401)
 return reply(200,data.items)
}