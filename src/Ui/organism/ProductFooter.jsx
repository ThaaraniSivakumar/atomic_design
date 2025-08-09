import { Context } from "../atoms/text/content"

export const ProductFooter = () =>{
    return(
        <div>
            <Context value={product}/>
            <div>
                <Context/>
                <Context/>
                <Context/>
                <Context/>
                <Context/>
                <Context/>
            </div>
        </div>
    )
}