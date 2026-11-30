import dayjs from "dayjs"
import { calculateNextReview } from "../utils/CalculateNextReview.js"
import {LeetCodeDelete} from "./LeetCodeDelete"

export function NeedReview({ leetCodeList, setLeetCodeList }) {
    return (
        <>
            <h1 className="leetcode-header">
                Need Review
            </h1>
            <div className="leetcode-list-container">
                {leetCodeList
                    .filter((leetCode) =>
                        dayjs(leetCode.next_reviewed_date).diff(dayjs().format('YYYY-MM-DD'), 'day') <= 0 &&
                        leetCode.is_complete === false
                    )
                    .map((leetCode) => (
                        <div className="leetcode-list-item" key={leetCode.id}>
                            <div className="leetcode-list-name" >{leetCode.question_name}</div>
                            <div className="leetcode-list-type" >{leetCode.type}</div>  
                            <button className={`leetcode-reviewed-button ${leetCode.difficulty}`} onClick={() => {
                                setLeetCodeList(leetCodeList.map(thisLeetCode => thisLeetCode.id === leetCode.id ? calculateNextReview(leetCode) : thisLeetCode))
                            }}>
                                Reviewed
                            </button>

                            <div className="leetcode-list-nextdate">{leetCode.next_reviewed_date} </div>
                            <div className="leetcode-list-reviews" >{leetCode.review_num} / 4 Reviews  </div>
                            <div type="text" className="leetcode-list-memo">{leetCode.memo} </div >
                            <div className="leetcode-list-question-link">{leetCode.question_link}  </div>
                            <LeetCodeDelete targetID={leetCode.id} leetCodeList={leetCodeList} setLeetCodeList={setLeetCodeList} />
                        </div>
                    ))}
            </div>
        </>
    )
}