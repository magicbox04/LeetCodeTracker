import {LeetCodeDelete} from "./LeetCodeDelete"
import { LeetCodeReviewButton } from "./LeetCodeReviewButton"
import "./LeetCodeStatusList.css"
LeetCodeReviewButton
export function LeetCodeStatusList({ leetCodeList, setLeetCodeList }) {
    return (
        <>
            <h1 className="leetcode-header">
                Status
            </h1>
            <div className="leetcode-list-container">
                {leetCodeList.map((leetCode) => {
                    if (leetCode.is_complete === false) {
                        return (
                            <div className="leetcode-list-item" id={leetCode.id} key={leetCode.id}>
                                <div className="leetcode-list-name" >{leetCode.question_name}</div>
                                <div className="leetcode-list-type" >{leetCode.type}</div>  
                                <LeetCodeReviewButton leetCode={leetCode} leetCodeList={leetCodeList} setLeetCodeList={setLeetCodeList}/>
                                <div className="leetcode-list-nextdate">{leetCode.next_reviewed_date} </div>
                                <div className="leetcode-list-reviews" >{leetCode.review_num} / 4 Reviews  </div>
                                <div  type="text" className="leetcode-list-memo">{leetCode.memo} </div >
                                <div className="leetcode-list-question-link">{leetCode.question_link}  </div>
                                <LeetCodeDelete targetID={leetCode.id} leetCodeList={leetCodeList} setLeetCodeList={setLeetCodeList} />
                            </div>
                        )
                    }
                })}

            </div>
        </>
    )
}
