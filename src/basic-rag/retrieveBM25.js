import { DOCUMENT_PATHS } from "./config.js";
import { loadDocument } from "./loadDocument.js";
import { chunkDocument } from "./chunkDocument.js";
import { tokenize } from "./tokenizeText.js";

export async function retrieveBM25(query) {
    // Load Document
    // Chunks
    // Tokenization

    const chunks = [];

    for(const filePath of DOCUMENT_PATHS){
         const paragraphs = chunkDocument(await loadDocument(filePath));

        //  console.log(paragraphs);

         for(const [index, text] of paragraphs.entries()) {
            chunks.push({
                payload: {
                    text,
                    filePath,
                    paragraphIndex: index + 1,
                },
                tokens: tokenize(text)
            })
         }
    }
    // console.log("chunks: ", chunks);


    //For each query term - Query = "Refund recorded courses"

    const queryTerms = [...new Set(tokenize(query))]; //Duplicates avoid karne ke liye
    const N = chunks.length; // chunks matlab number of paragraphs 

    const termWeights = queryTerms.map((term) => {
        const df = chunks.filter(({ tokens }) => tokens.includes(term)).length;
        const idf = Math.log(1+(N - df + 0.5) / (df + 0.5)); // (inverse Document frequency) the unique the word is the more idf will be 
        return {term, idf};
    });

    // For each chunk - Length normalization + BM25 score

    const totalTokens = chunks.reduce((sum, chunk) => chunk.tokens.length + sum, 0); //10894


    const avgdl = totalTokens / chunks.length; //65.23353293413173
    const kl = 1.2;
    const b = 0.75;

    const scoredChunks = 
    chunks.map(({ payload, tokens }) => {
        let score = 0;
        for(const {term, idf} of termWeights){ 
            const tf = tokens.filter((token) => token === term).length;
            const d = tokens.length;

            const lengthNorm = 1 - b + b * (d / avgdl);
            score += (idf * (tf * (kl + 1))) / (tf + kl * lengthNorm);
        }

        return { payload, score};
    })

    // console.log(scoredChunks
    //     .filter(({ score }) =>  score > 0)
    //     .sort((a, b) => b.score - a.score)
    //     .slice(0,5));
    return scoredChunks
        .filter(({ score }) =>  score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0,3);

}

retrieveBM25("epstein");