import {type ReactNode} from 'react'
export function Panel({title,children,action}:{title:string;children:ReactNode;action?:ReactNode}){return <section className="panel"><div className="panel-heading"><h2>{title}</h2>{action}</div>{children}</section>}
export const labels:Record<string,string>={'Ready':'مطابق للشروط','Needs Attention':'تحتاج معالجة','Not Checked':'لم يتم الفحص','Unknown':'غير محسوم','Not Started':'لم يبدأ','In Progress':'قيد التنفيذ','Installed':'تم التثبيت','Open':'مفتوحة','Closed':'مغلقة','Done':'مكتملة'}
export function Badge({value,ar}:{value:string;ar:boolean}){return <span className={'badge '+value.replaceAll(' ','-')}>{ar?labels[value]||value:value}</span>}
export const date=(s:string)=>s?new Date(s).toLocaleString('en-GB',{timeZone:'Asia/Riyadh',dateStyle:'medium',timeStyle:'short'}):'—'
export const pct=(n:number|null)=>n===null?'—':`${Math.round(n*100)}%`
