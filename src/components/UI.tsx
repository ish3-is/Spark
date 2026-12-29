import {labels} from '../core/format'
import {type ReactNode} from 'react'
export function Panel({title,children,action}:{title:string;children:ReactNode;action?:ReactNode}){return <section className="panel"><div className="panel-heading"><h2>{title}</h2>{action}</div>{children}</section>}
export function Badge({value,ar}:{value:string;ar:boolean}){return <span className={'badge '+value.replaceAll(' ','-')}>{ar?labels[value]||value:value}</span>}