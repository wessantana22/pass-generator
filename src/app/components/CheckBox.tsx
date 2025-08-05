interface CheckboxProps{
    id:string;
    label:string;
    checkbox:boolean;
    handleOnChange:()=>void;
}

export default function(porps:CheckboxProps) {
    const id = `chekckbox-${porps.id}`
        return (
        <div className="flex text-xl gap-2">
            <input 
            type="checkbox" 
            checked={porps.checkbox} 
            onChange={porps.handleOnChange} id={id}/>
            <label htmlFor={id}>{porps.label}</label>
          </div>
    )
}