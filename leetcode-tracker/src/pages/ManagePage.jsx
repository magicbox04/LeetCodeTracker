import { ManagePageRow } from "../components/ManagePageRow"
import { Link } from "react-router-dom"
import { supabase } from "../lib/supabaseClient"

export function ManagePage({ leetCodeList, setLeetCodeList }) {
    async function handleSave(newLeetCode) {

        const { error } = await supabase
            .from("leetcode_problems")
            .update(newLeetCode)
            .eq("id", newLeetCode.id)

        if (error) {
            console.error(error)
            alert("Save failed")
            return
        }
        setLeetCodeList((prev) => prev.map((leetcode) => leetcode.id === newLeetCode.id ? newLeetCode : leetcode))
    }

    return (
        <>
            {leetCodeList.map((leetcode) => (
                <ManagePageRow key={`manageRow${leetcode.id}`} leetcode={leetcode} onSave={handleSave} />
            ))}
            <Link to="/">To Homepage</Link>
        </>
    )
}