import { useState } from "react"
import { addDays } from "../utils/ChangeDates"
import { supabase } from "../lib/supabaseClient"
import  dayjs  from "dayjs"
import './LeetCodeAdd.css'
export function LeetCodeAdd({ leetCodeList, setLeetCodeList }) {
    const [questionName, setQuestionName] = useState("")
    const [completedDate, setCompletedDate] = useState(dayjs().format('YYYY-MM-DD'))
    const [difficulty, setDifficulty] = useState("")
    const [questionLink, setQuestionLink] = useState("")
    const [memo, setMemo] = useState("")
    const [type, setType] = useState("")

    function changeName(e) {
        setQuestionName(e.target.value);
    }

    function changeDate(e) {
        setCompletedDate(e.target.value);
    }

    function changeDifficulty(e) {
        setDifficulty(e.target.value);
    }

    function changeQuestionLink(e) {
        setQuestionLink(e.target.value);
    }

    function changeMemo(e) {
        setMemo(e.target.value)
    }

    function changeType(e) {
        setType(e.target.value)
    }

    async function saveChange() {
        if (questionName !== "" && questionLink !== "") {

            const newLeetCode = {
                id: crypto.randomUUID(),
                question_name: questionName,
                completed_date: completedDate === null ? dayjs().format('YYYY-MM-DD') : completedDate,
                type: type,
                difficulty: difficulty === null ? "" : difficulty,
                question_link: questionLink,
                next_reviewed_date: addDays(completedDate, 3),
                memo: memo,
                review_num: 0,
                is_complete: false
            }

            const { data, error } = await supabase
                .from("leetcode_problems")
                .insert(newLeetCode)
                .select()

            if (error) {
                console.error(error)
                alert("Save failed")
                return
            }

            setLeetCodeList((prev) => [...prev, data[0]])
            setQuestionName("")
            setCompletedDate(dayjs().format('YYYY-MM-DD'))
            setDifficulty("")
            setQuestionLink("")
            setMemo("")
            setType("")
        }

    }
    return (
        <>
            <h1 className="leetcode-header">Add Leetcode</h1>
            <div className="leetcode-add-container" id="add">
                <div className="add-container-main-text">
                    <input type="text" className="main-text-name" value={questionName} onChange={changeName} placeholder="Question Name" />
                    <input type="date" className="main-text-date" value={completedDate} onChange={changeDate} label="Finished Date" />
                    <input type="text" className="main-text-link" value={questionLink} onChange={changeQuestionLink} placeholder="Question Link" />
                    <input type="text" className="main-text-type" value={type} onChange={changeType} placeholder="Type" />

                </div>
                <textarea className="memo-input" placeholder="put any memo" onChange={(e) => {
                    changeMemo(e);
                    e.target.style.height = "auto";
                    e.target.style.height = e.target.scrollHeight + "px";
                }}
                    rows={1} value={memo} />
                <fieldset className="difficulty-group">
                    <input type="radio" id="easy" name="difficulty" value="easy" checked={difficulty === 'easy'} onChange={changeDifficulty} />
                    <label htmlFor="easy" className="difficulty easy">easy</label>
                    <input type="radio" id="medium" name="difficulty" value="medium" checked={difficulty === 'medium'} onChange={changeDifficulty} />
                    <label htmlFor="medium" className="difficulty medium">medium</label>
                    <input type="radio" id="hard" name="difficulty" value="hard" checked={difficulty === 'hard'} onChange={changeDifficulty} />
                    <label htmlFor="hard" className="difficulty hard">hard</label>
                </fieldset>
                <div className="save-button">
                    <button onClick={saveChange} className="save">Save</button>
                </div>

            </div>
        </>
    )
}