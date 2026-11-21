"use client";
import { Badge, Button, Card, DataState, Empty } from "@/components/novya/ui";
import { useDeveloper, type Deployment, type Environment, type Service, type Task } from "@/lib/developer";
import { asArray } from "@/lib/utils";
import { date, time } from "@/lib/support";
import Link from "next/link";
import { base, FilteredTable, KeyValues, ListCard, RequestHint } from "./developer-ui";
type Access={_id:string;request_code:string;scope:string;status:string;expiresAt:string;service_id?:{_id:string;name:string};environment_id?:{_id:string;name:string};requested_by?:{name:string}};
export function EnvironmentPanels({environment:d,tab}:{environment:Environment;tab:string}){
 const services=useDeveloper<Service[]>('/services',tab==='Services'),deployments=useDeveloper<{items:Deployment[]}>('/deployments',tab==='Change log'),access=useDeveloper<Access[]>('/access-requests',tab==='Access');
 if(tab==='Services')return <DataState pending={services.isPending} error={services.error} retry={()=>services.refetch()}><Card title="Assigned service components"><FilteredTable items={asArray<Service>(services.data).filter(s=>d.service_ids?.includes(s._id))} searchText={x=>x.name} columns={[{title:'Service',render:x=><Link href={base+'/systems/'+x._id}><b>{x.name}</b></Link>},{title:'Version',render:x=>x.version||'—'},{title:'Signal',render:x=><Badge>{x.lastCheckAt?x.status:'unknown'}</Badge>},{title:'Region',render:x=>x.region}]}/></Card></DataState>;
 if(tab==='Change log')return <DataState pending={deployments.isPending} error={deployments.error} retry={()=>deployments.refetch()}><ListCard title="Recent environment changes" items={asArray<Deployment>(deployments.data?.items).filter(x=>x.environment_id?._id===d._id)} name={x=>x.deploy_code} detail={x=>x.version+' · '+date(x.updatedAt)} status={x=>x.status} href={x=>base+'/deployments/'+x._id}/></DataState>;
 if(tab==='Access')return <DataState pending={access.isPending} error={access.error} retry={()=>access.refetch()}><Card title="Your temporary access requests"><FilteredTable items={asArray<Access>(access.data).filter(x=>x.environment_id?._id===d._id)} searchText={x=>x.scope} columns={[{title:'Request',render:x=><b>{x.request_code}<small>{x.scope}</small></b>},{title:'State',render:x=><Badge>{x.status}</Badge>},{title:'Expiry',render:x=>date(x.expiresAt)+' '+time(x.expiresAt)}]}/><RequestHint/></Card></DataState>;
 return null;
}
export function OwnershipPanels({serviceId,tab,primary,secondary}:{serviceId:string;tab:string;primary?:{name:string};secondary:{_id:string;name:string}[]}){
 const tasks=useDeveloper<{items:Task[]}>('/tasks?team=true',tab==='Assignments'),access=useDeveloper<{items:Access[]}>('/team/access',tab==='Access');
 if(tab==='Developers')return <Card title="Assigned developers"><KeyValues rows={[["Primary developer",primary?.name],["Secondary coverage",secondary.map(x=>x.name).join(', ')]]}/><Button href="/team/developers">View direct engineering team</Button></Card>;
 if(tab==='Assignments')return <DataState pending={tasks.isPending} error={tasks.error} retry={()=>tasks.refetch()}><ListCard title="Linked engineering tasks" items={asArray<Task>(tasks.data?.items).filter(x=>x.links?.some(l=>l.ref===serviceId))} name={x=>x.title} status={x=>x.status} href={x=>'/tasks/'+x._id}/></DataState>;
 if(tab==='Access')return <DataState pending={access.isPending} error={access.error} retry={()=>access.refetch()}><Card title="Service access requests"><FilteredTable items={asArray<Access>(access.data?.items).filter(x=>x.service_id?._id===serviceId)} searchText={x=>x.scope} columns={[{title:'Developer',render:x=>x.requested_by?.name},{title:'Scope',render:x=>x.scope},{title:'State',render:x=><Badge>{x.status}</Badge>},{title:'Expiry',render:x=>date(x.expiresAt)}]}/><RequestHint/></Card></DataState>;
 if(tab==='Quality')return <Card title="Quality signals"><Empty title="No verified quality series connected" description="Quality and readiness must come from the canonical review and observability systems for this service."/><Button href={base+'/systems/'+serviceId}>Open service evidence</Button></Card>;
 return null;
}
