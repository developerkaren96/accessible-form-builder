export type Field = { id: string; label: string; type: 'text'|'email'; required: boolean };
export function validate(fields: Field[], values: Record<string,string>): Record<string,string> {
  const errors:Record<string,string>={};
  for(const f of fields){const value=(values[f.id]??'').trim();if(f.required&&!value)errors[f.id]='This field is required.';
    else if(value&&f.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))errors[f.id]='Enter a valid email address.';}
  return errors;
}
export function createField(id:number,type:Field['type']):Field {
  return {id:'field-'+id,label:type==='email'?'Email address':'Text field',type,required:false};
}

