export const labels:Record<string,string>={'Ready':'مطابق للشروط','Needs Attention':'تحتاج معالجة','Not Checked':'لم يتم الفحص','Unknown':'غير محسوم','Not Started':'لم يبدأ','In Progress':'قيد التنفيذ','Installed':'تم التثبيت','Open':'مفتوحة','Closed':'مغلقة','Done':'مكتملة'}
export const date=(s:string)=>s?new Date(s).toLocaleString('en-GB',{timeZone:'Asia/Riyadh',dateStyle:'medium',timeStyle:'short'}):'—'
export const pct=(n:number|null)=>n===null?'—':`${Math.round(n*100)}%`
