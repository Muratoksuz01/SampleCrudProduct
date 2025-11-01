import { Input } from "./ui/input";
interface Gelen {
    placeholder?: string;
    disabled?: boolean;
    value?: string;
    field?: any;
    ref?: any
    onChange:Function
    kisitlama?:any

}

const NumberInput = ({ placeholder, disabled, value, ref,onChange ,kisitlama}: Gelen) => {
    return (
        <Input
      //  type={"number"}
        ref={ref}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(e)=>{
            let val=e.target.value
          //  val=val.replace(myRegexs.notStartWithZero,"")

            if(kisitlama) {
                val=val.replace(kisitlama,"")
            }
            onChange(Number(val))
            
            
            // regexler gurada 
            // onchange prou esitle  buda aslında field.onchange 
        }}
      
        />
    );
};

export default NumberInput;
