import { GreenAndCornerCurved } from "../atoms/buttons/GreenAndCornerCurved"
import { Logo } from "../atoms/Image/Logo"
import { Context } from "../atoms/text/content"

export const DescriptionAndButton = () =>{
    return(
        <div>
            <Logo value={icon}/>
            <Context/>
            <GreenAndCornerCurved value={Start}/>
        </div>
    )
}