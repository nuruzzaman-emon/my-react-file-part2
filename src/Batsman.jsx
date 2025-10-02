import { useState } from "react"


export default function Batsman(){ 

    const [score,setScore] = useState(0);
    const [sixes,setsixes] = useState(0);
    const [fours,setFour] = useState(0);
    const [singles,setSingle] = useState(0);

    const singleHandler = () => { 
        const newScore = score + 1;
        setScore(newScore);
        const newSingles = singles + 1
        setSingle(newSingles)
    }
    const fourHandler = () => { 
        const newScore = score + 4;
        setScore(newScore)
        const newFours = fours + 1
        setFour(newFours)
    }
    const sixHandler = () => { 
        const newScore = score + 6;
        setScore(newScore);
        const newSixes = sixes + 1;
        setsixes(newSixes)
    }



    return(
        <div>
            <p><small>six:{sixes}</small></p>
            <p><small>four:{fours}</small></p>
            <p><small>single:{singles}</small></p>
            <h2>Bangladeshi Player</h2>
            {
                score >= 50 && <p>You have scored 50</p>
            }

            <h2>Score : {score} </h2>
            <button onClick={singleHandler}>Single</button>
            <button onClick={fourHandler}>Four</button>
            <button onClick={sixHandler}>Six</button>
        </div>
    )
}