let voteA = 0;
let voteB = 0;

function vote(candidate) {
    if(candidate === 'A') {
        voteA++;
    } else {
        voteB++;
    }

    document.getElementById("result").innerHTML =
        `Candidate A: ${voteA} votes | Candidate B: ${voteB} votes`;
}

