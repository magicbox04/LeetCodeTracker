import dayjs from "dayjs";
import { addDays } from "./ChangeDates";

export function calculateNextReview(leetCode) {
    const newLeetCode = { ...leetCode }

    switch (leetCode.review_num) {
        case 0:
            newLeetCode.review_num++;
            newLeetCode.completed_date = dayjs().format('YYYY-MM-DD')
            newLeetCode.next_reviewed_date = addDays(newLeetCode.completed_date, 4)
            break;
        case 1:
            newLeetCode.review_num++;
            newLeetCode.completed_date = dayjs().format('YYYY-MM-DD')
            newLeetCode.next_reviewed_date = addDays(newLeetCode.completed_date, 7)
            break;
        case 2:
            newLeetCode.review_num++;
            newLeetCode.completed_date = dayjs().format('YYYY-MM-DD')
            newLeetCode.next_reviewed_date = addDays(newLeetCode.completed_date, 16)
            break;
        case 3:
            newLeetCode.review_num++;
            newLeetCode.completed_date = dayjs().format('YYYY-MM-DD')
            newLeetCode.next_reviewed_date = null;
            newLeetCode.is_complete = true
            break;
    }

    return newLeetCode;

}