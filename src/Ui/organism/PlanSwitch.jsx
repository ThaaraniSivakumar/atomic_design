import { Context } from "../atoms/text/content"
import { ToggleAndImage } from "../molecules/ToggleAndImage"

export const PlanSwitch = () =>{
    return(
        <div>
            <Context value={Plans_pricing}/>
            <ToggleAndImage/>
        </div>
    )
}