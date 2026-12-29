import Papa from 'papaparse'
import {safeCell} from './model'
export function download(name:string,text:string,type='application/json'){const a=document.createElement('a'),url=URL.createObjectURL(new Blob([text],{type}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
export function csv(rows:object[]){return '\ufeff'+Papa.unparse(rows.map(r=>Object.fromEntries(Object.entries(r).map(([k,v])=>[k,safeCell(Array.isArray(v)?v.join('; '):v)]))))}
export async function xlsx(rows:object[],name='readiness.xlsx'){const {default:write}=await import('write-excel-file/browser');const keys=Array.from(new Set(rows.flatMap(r=>Object.keys(r))));await write([keys.map(value=>({value,type:String,fontWeight:'bold' as const})),...rows.map(r=>keys.map(k=>({value:safeCell((r as Record<string,unknown>)[k]),type:String})))]).toFile(name)}
export async function readFile(file:File):Promise<unknown>{if(file.size>20*1024*1024)throw Error('Maximum file size 20 MB');if(file.name.endsWith('.json'))return JSON.parse(await file.text());if(file.name.endsWith('.xlsx')){const {default:read}=await import('read-excel-file/browser');const sheets=await read(file);const values=sheets[0].data;const headers=values[0].map(String);return values.slice(1).map(row=>Object.fromEntries(headers.map((h,j)=>[h,row[j]??''])))}const result=Papa.parse(await file.text(),{header:true,skipEmptyLines:true});if(result.errors.length)throw Error(result.errors[0].message);return result.data}


