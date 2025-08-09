import { Logo } from "../atoms/Image/Logo"
import { Context } from "../atoms/text/content"

export const QuestionSection = () =>{
    return(
        <div>
            <Context/>
            <div>
                <Context/>
                <Logo value={icon}/>
            </div>
        </div>
    )
}