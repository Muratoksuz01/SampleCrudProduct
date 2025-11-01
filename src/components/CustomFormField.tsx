import {  type ReactNode } from 'react'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from './ui/form'
interface gelen {
    name: string,
    control: any
    title:string
    
  children: (field: any) => ReactNode; 

}
function CustomFormField({ name,title, control,children}: gelen) {
    return (
        <FormField
            name={name}
            control={control}
            render={({ field }) => (
                <FormItem>
                    <FormLabel>{title}</FormLabel>
                    <FormControl>
                        {children(field) }
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />
    )
}

export default CustomFormField



// import { Input } from './ui/input'

// function CustomFormField(
//   {  ...props}

// ) {
//     return (
//         <FormField
//             name={props.name}
//             control={props.control}
//             render={({ field }) => (
//                 <FormItem>
//                     <FormLabel>{props.name}</FormLabel>
//                     <FormControl>
//                         <Input disabled={props.disabled}  placeholder="shadcn" {...field} />
//                     </FormControl>
                   
//                     <FormMessage />
//                 </FormItem>
//             )}
//         />
//     )
// }

// export default CustomFormField