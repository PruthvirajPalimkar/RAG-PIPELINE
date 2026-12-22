export async function rrf(resultList, k){
    const c = 60;
    const fused = new Map();
    
    for(const results of resultList){
        let rank = 0;
        for(const { payload } of results) {
            const key = payload.filePath +"#" + payload.paragraphIndex;
            rank++;

            if(!fused.has(key)) fused.set(key, {payload, score: 0});
            // console.log("Key: ", key, " rank: ", rank, " score: ", 1/(c+rank));

            fused.get(key).score += 1/(c + rank);
        }
    }

    // console.log(
    //     [...fused.values()].map(
    //         (val) => 
    //             "paraIndex = "+ val.payload.paragraphIndex  +"score = "+val.score,
    //     ),
    // )
   
    return [...fused.values()].sort((a,b) => b.score - a.score).slice(0, k);
}