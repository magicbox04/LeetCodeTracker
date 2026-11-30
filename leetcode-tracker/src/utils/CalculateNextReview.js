import dayjs from "dayjs";
import { addDays } from "./ChangeDates";

export function calculateNextReview(leetCode) {
    const newLeetCode = {
        id: leetCode.id,
        questionName: leetCode.questionName,
        completedDate: leetCode.completedDate,
        type:leetCode.type,
        difficulty: leetCode.difficulty,
        questionLink: leetCode.questionLink,
        nextReviewedDate: leetCode.completedDate,
        memo: leetCode.memo,
        reviewNum: leetCode.reviewNum,
        isComplete: leetCode.isComplete
    }

    switch (leetCode.reviewNum) {
        case 0:
            newLeetCode.reviewNum++;
            newLeetCode.completedDate = dayjs().format('YYYY-MM-DD')
            newLeetCode.nextReviewedDate = addDays(newLeetCode.completedDate, 4)
            break;
        case 1:
            newLeetCode.reviewNum++;
            newLeetCode.completedDate = dayjs().format('YYYY-MM-DD')
            newLeetCode.nextReviewedDate = addDays(newLeetCode.completedDate, 7)
            break;
        case 2:
            newLeetCode.reviewNum++;
            newLeetCode.completedDate = dayjs().format('YYYY-MM-DD')
            newLeetCode.nextReviewedDate = addDays(newLeetCode.completedDate, 16)
            break;
        case 3:
            newLeetCode.reviewNum++;
            newLeetCode.completedDate = dayjs().format('YYYY-MM-DD')
            newLeetCode.nextReviewedDate = null;
            newLeetCode.isComplete = true
            break;
    }

    return newLeetCode;

}