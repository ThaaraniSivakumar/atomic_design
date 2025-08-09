import { Logo } from "../atoms/Image/Logo"
import { Context } from "../atoms/text/content"

export const BonsaiFooter = () =>{
    return(
        <div>
            <div>
                <Context/>
                <Context/>
                <Context/>
            </div>
            <div>
                <Context/>
                <Context/>
            </div>
            <div>
                <Context/>
                <Logo/>
            </div>
        </div>

    )
}