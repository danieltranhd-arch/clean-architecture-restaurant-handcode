export class DiningSession {
    readonly state = "ACTIVE";
    readonly leavingTime = null;

    constructor (
        readonly serviceSessionID: number,
        readonly tableIDs: readonly number[],
        readonly partySize: number,
        readonly arrivalTime: Date,
    ) {
        if(!Number.isInteger(partySize) || partySize < 1) {
            throw new Error ("Party size must be a positive integer.");
        }
    

    
        if(tableIDs.length === 0 || new Set(tableIDs).size !== tableIDs.length) {
            throw new Error ("A dining session requires one or more distinct tables.");
        }
    }
}