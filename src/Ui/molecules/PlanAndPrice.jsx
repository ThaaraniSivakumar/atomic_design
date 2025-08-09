import { Context } from "../atoms/text/content"

export const PlanAndPrice = () =>{
    return(
        <div>
            <Context value={workflow}/>
            <Context value={price}/>
            <hr></hr>
        </div>
    )
}