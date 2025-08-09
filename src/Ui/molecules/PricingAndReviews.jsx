import { ButtonWithoutChangingBackgroundOnHover } from "../atoms/buttons/ButtonWithoutChangingBackgroungOnHover"

export const PricingAndReviews = () =>{
    return(
        <div>
            <ButtonWithoutChangingBackgroundOnHover value={pricing}/>
            <ButtonWithoutChangingBackgroundOnHover value={review}/>
        </div>
    )
}