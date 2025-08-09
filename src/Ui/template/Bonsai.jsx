import { AddOns } from "../organism/AddOns"
import { BonsaiFooter } from "../organism/BonsaiFooter"
import { FreeResourceFooter } from "../organism/FreeResourceFooter"
import { Nabar } from "../organism/Navbar"
import { PlanCards } from "../organism/PlanCards"
import { PlanSwitch } from "../organism/PlanSwitch"
import { ProductFooter } from "../organism/ProductFooter"
import { QuestionAndFree } from "../organism/QuestionAndFree"
import { TemplateFooter } from "../organism/TemplateFooter"

export const Bonsai = () =>{
    return(
        <div>
            <Nabar/>
            <PlanCards/>
            <PlanSwitch/>
            <AddOns/>
            <QuestionAndFree/>
            <div>
                <div>
                <ProductFooter/>
                </div>
                <div>
                <FreeResourceFooter/>
                <TemplateFooter/>
                </div>
            <BonsaiFooter/>
            </div>
        </div>
    )
}