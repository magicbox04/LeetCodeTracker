import { supabase } from "../lib/supabaseClient"

export function LeetCodeDelete({ targetID, setLeetCodeList }) {
    async function deleteLeetCode() {
        if (window.confirm("Delete Item?")) {
            const {error} = await supabase
                .from("leetcode_problems")
                .delete()
                .eq("id", targetID)

            if (error) {
                console.error(error)
                alert("Delete failed")
                return
            }
            setLeetCodeList((prev) => prev.filter((leetcode) => leetcode.id !== targetID))
        }
    }
    return (<button className="leetcode-delete-button" onClick={deleteLeetCode} >
        delete
    </button>)
}