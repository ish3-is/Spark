import Dexie, {type Table} from 'dexie'
import {demo,migrate,type Workspace} from './model'
class Store extends Dexie {workspaces!:Table<Workspace & {id:string},string>;constructor(){super('readiness-monitor');this.version(1).stores({workspaces:'id'})}}
const db=new Store()
export async function readWorkspace(id:string):Promise<Workspace>{const saved=await db.workspaces.get(id);if(saved)return migrate(saved);if(id==='demo')return demo();if(import.meta.env.DEV){const response=await fetch(import.meta.env.BASE_URL+'private-reported.json');if(response.ok&&response.headers.get('content-type')?.includes('application/json')){const reported=migrate(await response.json());await writeWorkspace(id,reported);return reported}}return {version:1,rows:[],activities:[]}}
export async function writeWorkspace(id:string,data:Workspace){await db.workspaces.put({...migrate(data),id})}
