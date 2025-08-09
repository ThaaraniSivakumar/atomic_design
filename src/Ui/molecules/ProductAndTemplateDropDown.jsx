import { DropDowns } from "../atoms/buttons/DropDowns"

export const ProductAndTemplateDropDown = () =>{
    return(
        <div>
            <DropDowns value={product}/>
            <DropDowns value={Templates}/>
        </div>
    )
}