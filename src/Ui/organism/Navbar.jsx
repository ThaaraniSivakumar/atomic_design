import { Logo } from "../atoms/Image/Logo"
import { ButtonForLoginAndStartFree } from "../molecules/ButtonForLoginAndStartFree"
import { PricingAndReviews } from "../molecules/PricingAndReviews"
import { ProductAndTemplateDropDown } from "../molecules/ProductAndTemplateDropDown"

export const Nabar = () =>{
return(
    <div className="flex">
       <Logo/>
       <ProductAndTemplateDropDown/>
       <PricingAndReviews/>
       <ButtonForLoginAndStartFree/>
    </div>
)
}