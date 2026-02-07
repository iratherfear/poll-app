import { VoteOption } from "./vote-option.model";

export interface Poll {
    id: number,
    question: string,
    voteOptions: VoteOption[]
}
