import { Logo } from "../atoms/Image/Logo"
import { Context } from "../atoms/text/content"

export const TemplateFooter = () =>{
    return(
        <div>
            <div>
                <Context/>
                <Logo/>
            </div>
            <div>
                <Context/>
                <Logo/>
            </div>
            <div>
                <Context/>
                <Logo/>
            </div>
        </div>
    )
}