import { GreenAndCornerCurved } from "../atoms/buttons/GreenAndCornerCurved"

export const ButtonForLoginAndStartFree = () =>{
    return(
        <div className="flex p-3">
            <GreenAndCornerCurved value={Login}/>
            <GreenAndCornerCurved value={START}/>
        </div>
    )
}