import { supabase } from "../lib/supabaseClient"
import { calculateNextReview } from "../utils/CalculateNextReview"

export function LeetCodeReviewButton({leetCode, setLeetCodeList}) {
    async function reviewLeetCode(){
        const newLeetCode = calculateNextReview(leetCode);
        const {error} = await supabase
            .from("leetcode_problems")
            .update(newLeetCode)
            .eq("id", leetCode.id)
            

        if (error) {
            console.error(error)
            alert("Review failed")
            return
        }
        setLeetCodeList((prev) => prev.map(thisLeetCode => thisLeetCode.id === leetCode.id ? newLeetCode : thisLeetCode))
                
    }



    return (
        <button className={`leetcode-reviewed-button ${leetCode.difficulty}`} onClick={
            reviewLeetCode
        }>
            Reviewed
        </button>
    )
}