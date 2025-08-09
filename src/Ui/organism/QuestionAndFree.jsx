import { FreeSubscription } from "../molecules/FreeSubscription"
import { QuestionSection } from "../molecules/QuestionSection"

export const QuestionAndFree = () =>{
    return(
        <div>
            <FreeSubscription/>
            <QuestionSection/>
        </div>
    )
}