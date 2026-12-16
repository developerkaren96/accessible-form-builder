import './style.css';
import * as core from './core.js';

const root = document.querySelector<HTMLDivElement>('#app')!;
root.innerHTML = '<header><div class="top"><span class="mark" aria-hidden="true">P</span><strong>Accessible Form Builder</strong><span class="tag">Portfolio lab</span></div></header><main class="page"><div class="intro"><div class="eyebrow">Interactive project</div><h1>Accessible Form Builder</h1><p>Design and preview validated forms with accessible controls.</p></div><div id="workspace"></div></main>';
const workspace = document.querySelector<HTMLDivElement>('#workspace')!;
const view = (html: string) => { workspace.innerHTML = html; };
const el = <T extends Element = HTMLElement>(selector: string) => workspace.querySelector<T>(selector)!;
const esc = (value: unknown) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const download = (name: string, data: BlobPart, type: string) => {
  const url = URL.createObjectURL(new Blob([data], {type}));
  const a = document.createElement('a'); a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

let fields:core.Field[]=[{id:'field-1',label:'Name',type:'text',required:true},{id:'field-2',label:'Email',type:'email',required:true}],next=3;
view('<div class="split"><section class="panel stack"><div class="row between"><h2>Form schema</h2><div class="row"><button id="text">Add text</button><button id="email">Add email</button></div></div><div id="fields" class="stack"></div><button id="export">Export schema</button></section><section class="panel stack"><h2>Live preview</h2><form id="preview" class="stack" novalidate></form><p id="result" class="status" role="status"></p></section></div>');
function render(){
  el('#fields').innerHTML=fields.map(f=>'<div class="item stack"><label class="field">Label<input data-label="'+f.id+'" value="'+esc(f.label)+'"></label><div class="row"><label class="row"><input type="checkbox" data-required="'+f.id+'" '+(f.required?'checked':'')+'> Required</label><span class="pill">'+f.type+'</span><button data-remove="'+f.id+'">Remove</button></div></div>').join('');
  el('#preview').innerHTML=fields.map(f=>'<label class="field" for="'+f.id+'">'+esc(f.label)+(f.required?' *':'')+'<input id="'+f.id+'" name="'+f.id+'" type="'+f.type+'" '+(f.required?'required':'')+' aria-describedby="err-'+f.id+'"><span class="danger" id="err-'+f.id+'"></span></label>').join('')+'<button class="primary" type="submit">Validate form</button>';
  workspace.querySelectorAll<HTMLInputElement>('[data-label]').forEach(b=>b.onchange=()=>{fields.find(f=>f.id===b.dataset.label)!.label=b.value;render();});
  workspace.querySelectorAll<HTMLInputElement>('[data-required]').forEach(b=>b.onchange=()=>{fields.find(f=>f.id===b.dataset.required)!.required=b.checked;render();});
  workspace.querySelectorAll<HTMLButtonElement>('[data-remove]').forEach(b=>b.onclick=()=>{fields=fields.filter(f=>f.id!==b.dataset.remove);render();});
  el<HTMLFormElement>('#preview').onsubmit=e=>{e.preventDefault();const values=Object.fromEntries(new FormData(el<HTMLFormElement>('#preview'))) as Record<string,string>;const errors=core.validate(fields,values);
    fields.forEach(f=>{el('#err-'+f.id).textContent=errors[f.id]??'';el('#'+f.id).setAttribute('aria-invalid',String(Boolean(errors[f.id])));});
    el('#result').textContent=Object.keys(errors).length?'Please fix the highlighted fields.':'Form is valid.';};
}
el('#text').onclick=()=>{fields.push(core.createField(next++,'text'));render();};
el('#email').onclick=()=>{fields.push(core.createField(next++,'email'));render();};
el('#export').onclick=()=>download('form-schema.json',JSON.stringify(fields,null,2),'application/json');
render();

