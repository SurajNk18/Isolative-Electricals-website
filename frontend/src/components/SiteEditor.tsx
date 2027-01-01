import { useState } from 'react';
import { Modal } from './Modal';
import { apiFetch, buildApiUrl } from '../services/apiClient';
import { applyPublication, defaults, refreshSite, usePublication, type Publication, type Site } from '../data/site';

const groups: Record<keyof Site,string> = {
  SITE_CONFIG:'Company & contact', CAREER_OPENINGS:'Job openings', SERVICES_LIST:'Services',
  PAGE_IMAGES:'Page images', PAGE_TEXT:'Page text & buttons', ABOUT_CONTENT:'About the company',
  WHY_CHOOSE_US_DATA:'Why choose us', CLIENTS_LIST:'Clients', INDUSTRIES_LIST:'Industries',
  EQUIPMENT_LIST:'Equipment', PROJECTS_LIST:'Projects', PROJECTS_SECTION_CONFIG:'Projects overview',
  CATEGORY_INTRO_CONFIG:'Project introductions', NAV_ITEMS:'Navigation', QUICK_LINKS:'Footer links',
  FOOTER_SERVICES:'Footer services', FILTER_TABS:'Service filters', categories:'Equipment filters',
  SEO:'Page titles & descriptions',
};
const input = 'ie-input mt-1 font-normal';
const btn = 'rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2A56] hover:bg-[#FFF7ED] hover:border-[#F7931E]/60 disabled:opacity-50 transition-colors cursor-pointer';
type Field = string | number | boolean | Field[] | {[key:string]:Field};
type Path = (string|number)[];
function label(key:string) {
  const spaced = key.replace(/_/g,' ').replace(/([a-z])([A-Z])/g,'$1 $2').trim();
  return spaced.charAt(0).toUpperCase()+spaced.slice(1);
}
function title(value:Field, index:number) {
  if (typeof value === 'object' && !Array.isArray(value)) {
    return String(value.position || value.title || value.projectName || value.name || value.label || value.heading || 'New entry');
  }
  return 'Line '+(index+1);
}
function blank(model:Field, count:number):Field {
  if (Array.isArray(model)) return [];
  if (typeof model === 'object') {
    return Object.fromEntries(Object.entries(model).map(([key,v]) => {
      if (key === 'id') return [key,crypto.randomUUID()];
      if (key === 'number' || key === 'index') return [key,String(count+1).padStart(2,'0')];
      if (['group','category','categoryLabel','icon','iconName','sector','diagramType','path','filterCategories'].includes(key)) return [key,v];
      return [key,blank(v,count)];
    }));
  }
  return typeof model === 'number' ? 0 : typeof model === 'boolean' ? false : '';
}
const options: Record<string,string[]> = {
  'SERVICES_LIST.category':defaults.FILTER_TABS.slice(1).map(i=>i.id),
  'SERVICES_LIST.iconName':[...new Set(defaults.SERVICES_LIST.map(i=>i.iconName))],
  'EQUIPMENT_LIST.group': defaults.categories.map(i=>i.id),
  'PROJECTS_LIST.category':Object.keys(defaults.CATEGORY_INTRO_CONFIG).filter(k=>k!=='all'),
  'PROJECTS_LIST.filterCategories':Object.keys(defaults.CATEGORY_INTRO_CONFIG),
  'CLIENTS_LIST.sector':[...new Set(defaults.CLIENTS_LIST.map(i=>i.sector))],
};
const errorText = (error:unknown) => error instanceof Error ? error.message : 'Unable to save changes.';

export function SiteEditor() {
  const live = usePublication();
  const [draft, setDraft] = useState<Publication|null>(null);
  const [section, select] = useState<keyof Site>('SITE_CONFIG');
  const [dirty, mark] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, report] = useState('');
  const [index, setIndex] = useState(0);
  const [sub, setSub] = useState('');
  const [opening, setOpening] = useState(false);

  async function open() {
    setOpening(true);
    report('');
    try { await refreshSite(); }
    catch { report('Could not refresh the website. Check the backend and reopen.'); }
    finally { setOpening(false); }
  }
  function begin() {
    setDraft(structuredClone(live));
    report('');
    mark(false);
    setIndex(0);
  }
  function close() {
    if (!busy && (!dirty || window.confirm('Discard all unpublished edits?'))) {
      setDraft(null);
      report('');
    }
  }
  async function publish() {
    if (!draft || busy || !window.confirm('Publish all pending edits to the public site?')) return;
    setBusy(true);
    try {
      const saved = await apiFetch<Publication>('/api/v1/admin/site',{method:'PATCH', body:JSON.stringify(draft)});
      applyPublication(saved);
      setDraft(structuredClone(saved));
      mark(false);
      report('Published. Visitors will see changes within a few seconds.');
    } catch (error) { report(errorText(error)); }
    finally { setBusy(false); }
  }
  function update(path:Path, value:Field) {
    if (!draft) return;
    const content=structuredClone(draft.content);
    let node = content as unknown as Record<string,Field>;
    for (const key of path.slice(0,-1)) node=node[key] as Record<string,Field>;
    node[path.at(-1)!]=value;
    setDraft({...draft,content});
    mark(true);
    report('');
  }
  async function upload(file:File,path:Path) {
    if (!['image/jpeg','image/png'].includes(file.type) || file.size>3000000) {
      report('Choose a JPEG or PNG under 3 MB.'); return;
    }
    setBusy(true);
    try {
      const image=await apiFetch<{url:string}>('/api/v1/admin/site/images',{
        method:'POST', headers:{'Content-Type':file.type},body:file,
      });
      update(path,image.url);
      report('Image uploaded. Publish to display it on the site.');
    } catch(error) { report(errorText(error)); }
    finally { setBusy(false); }
  }

  function render(value:Field, model:Field, path:Path, key:string):React.ReactNode {
    const name=label(key);
    const change=(next:Field)=>update(path,next);
    if (Array.isArray(value) && Array.isArray(model)) {
      const top=path.length===1;
      const fixed=['FILTER_TABS','categories'].includes(key);
      const active=Math.min(index,value.length-1);
      return <div className="space-y-3">
        <div className="flex items-center gap-2">
          {top && value.length>0 ? <select aria-label="Choose entry" className={input} value={active}
            onChange={e=>setIndex(Number(e.target.value))}>
            {value.map((row,i)=><option key={i} value={i}>{i+1}. {title(row,i)}</option>)}
          </select> : <strong>{top ? 'No entries' : name}</strong>}
          {!fixed && <button className={btn+' shrink-0'} type="button" onClick={()=>{
            change([...value,blank(model[0],value.length)]);
            if(top) setIndex(value.length);
          }}>+ Add {section==='CAREER_OPENINGS' && top ? 'job' : section==='SERVICES_LIST' && top ? 'service' : 'entry'}</button>}
        </div>
        {value.map((row,i)=>{
          if(top && i!==active) return null;
          const move = (step:number) => {
            const items=[...value];
            items.splice(i,1);
            items.splice(i+step,0,row);
            change(items);
            if(top) setIndex(i+step);
          }
          return <div key={i} className="space-y-2 border-l-2 border-slate-200 pl-3">
            <div className="flex gap-2">
              <button className={btn} disabled={!i} type="button" onClick={()=>move(-1)}>Move up</button>
              <button className={btn} disabled={i===value.length-1} type="button" onClick={()=>move(1)}>Move down</button>
              {!fixed && <button className={btn+' text-red-800'} type="button" onClick={()=>{
                if(window.confirm('Remove '+title(row,i)+' from this draft?')) change(value.filter((_,n)=>n!==i));
              }}>Remove {top?'entry':'line'}</button>}
            </div>
            {render(row,model[0],[...path,i],key)}
          </div>;
        })}
      </div>;
    }
    if (typeof value==='object' && !Array.isArray(value)) {
      return <div className="space-y-4">{Object.entries(value).map(([k,v])=>
        k==='id' || k==='diagramType' ? null : <div key={k}>
          {render(v,(model as Record<string,Field>)[k],[...path,k],k)}
        </div>)}</div>;
    }
    if (typeof value==='boolean') return <label><input type="checkbox" checked={value} onChange={e=>change(e.target.checked)} /> {name}</label>;
    if (typeof value==='number') return <label>{name}<input className={input} type="number" value={value} onChange={e=>change(Number(e.target.value))}/></label>;
    const text=String(value);
    const choices=key==='path'?Object.keys(defaults.SEO).filter(p=>p!=='/404'):options[section+'.'+key];
    if (choices) return <label>{name}<select value={text} className={input} onChange={e=>change(e.target.value)}>
      {[...new Set([text,...choices])].map(option=><option key={option}>{option}</option>)}</select></label>;
    if (section==='PAGE_IMAGES'||['logoUrl','customLogoUrl','image','imageUrl'].includes(key)) {
      return <div className="space-y-2"><strong>{name}</strong>
        {text && <img className="h-28 max-w-full rounded-lg object-contain" alt={name} src={text.startsWith('/api/') ? buildApiUrl(text) : text}/>}
        <label className="block">Upload {name} (JPEG/PNG, 3 MB max)
          <input type="file" className={input} accept="image/jpeg,image/png" onChange={e=>{
            const file=e.target.files?.[0]; if(file) void upload(file,path); e.target.value='';
          }}/></label>
        {text && <button type="button" className={btn} onClick={()=>change('')}>Remove image</button>}
        {model && <button type="button" className={btn} onClick={()=>change(String(model))}>Restore original</button>}
      </div>;
    }
    return <label className="block font-semibold">{name}
      <textarea rows={text.length>100?4:2} className={input} value={text}
        maxLength={key==='position'?150:section==='SERVICES_LIST'&&key==='title'?200:8000}
        onChange={e=>change(e.target.value)}/>
    </label>;
  }

  if(!draft) return <div>
    <button type="button" className="rounded-lg bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0F2A56] hover:bg-[#F5F7FA] border border-[#E2E8F0] transition-colors cursor-pointer"
      disabled={opening} onClick={live.revision<0 ? open : begin}>{opening?'Loading…':'Edit website'}</button>
    {message && <p role="status">{message}</p>}
  </div>;
  const nested=['PAGE_TEXT','CATEGORY_INTRO_CONFIG','SEO'].includes(section);
  const root=draft.content[section] as unknown as Field;
  const model=defaults[section] as unknown as Field;
  const keys=Object.keys(root);
  const target=keys.includes(sub)?sub:keys[0];
  const stale=draft.revision!==live.revision;
  return <Modal label="Website editor" onClose={close}>
    <div className="flex flex-col rounded-xl bg-white w-full max-w-3xl max-h-[90dvh] border border-[#E2E8F0] shadow-xl text-[#334155] text-sm overflow-hidden">
      <div className="bg-[#0F2A56] px-4 py-3 text-white flex items-center flex-wrap gap-3 border-b border-[#1C3D75]">
        <h2 className="font-semibold text-base mr-auto">Website editor · {dirty?'Unpublished':'Live'} v{draft.revision}</h2>
        <button className="ie-btn-primary px-4 py-1.5 text-xs sm:text-sm disabled:opacity-60 cursor-pointer" disabled={!dirty||busy||stale} onClick={publish}>Publish changes</button>
        <button className="px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer" onClick={close} disabled={busy}>Close</button>
      </div>
      <div className="p-4 border-b border-[#E2E8F0] bg-[#F5F7FA] space-y-2">
        <div className="flex flex-wrap gap-2">
          <label className="grow min-w-0 text-xs font-semibold text-[#0F2A56]">Section<select className={input} disabled={busy} value={section} onChange={e=>{
            select(e.target.value as keyof Site);setIndex(0);setSub('');
          }}>{Object.entries(groups).map(([id,name])=><option key={id} value={id}>{name}</option>)}</select></label>
          {nested && <label className="grow min-w-0 text-xs font-semibold text-[#0F2A56]">Page or group<select className={input} disabled={busy} value={target}
            onChange={e=>setSub(e.target.value)}>{keys.map(k=><option key={k} value={k}>{label(k)}</option>)}</select></label>}
        </div>
        {stale && <p role="alert" className="text-xs font-medium text-amber-800">Another admin published changes. Copy your edits before closing and reopening.</p>}
        <p role="status" className="text-xs text-[#334155]">{busy?'Saving…':message || 'Edit fields or clear optional text. Changes go live together when published.'}</p>
      </div>
      <fieldset disabled={busy} key={section+sub+index} className="min-h-0 overflow-y-auto p-4 sm:p-5">
        {nested ? render((root as Record<string,Field>)[target],(model as Record<string,Field>)[target],[section,target],target)
          : render(root,model,[section],section)}
      </fieldset>
    </div>
  </Modal>;
}
