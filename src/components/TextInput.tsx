import { Input } from './ui/input'
interface gelen {
    ref?: any,
    placeholder?: string,
    disabled?: boolean,
    value?: string
    field?: any
    onChange:Function
    kisitlama?:any
}
function TextInput({ ref, placeholder, disabled, value ,onChange,kisitlama}: gelen) {

    return (
        <Input
            ref={ref}
            placeholder={placeholder}
            disabled={disabled}
            value={value}
            onChange={(e)=>{
                let val=e.target.value
                if(kisitlama) 
                    val=val.replace(kisitlama,"")
                onChange(val)
            }}
        />
    )
}

export default TextInput