// import OpenAI from "openai";
// import "dotenv/config";

// const openai = new OpenAI({
//     apiKey: process.env.OPENAI_API_KEY,
// })

// export async function createEmbedding(chunks){
//     const embeddings = await openai.embeddings.create({
//         model: "text-embedding-3-small",
//         input: chunks,
//         dimensions : 1536,
//         encoding_format: "float",
//     })

//     console.log(embeddings);
//     return embeddings;
// }

import { EMBEDDING_MODEL_NAME } from "./config.js"
import ollama from "ollama";

export async function createEmbedding(chunks) {
    const response = await ollama.embed({
        model: EMBEDDING_MODEL_NAME,
        input: chunks,
    });

    // console.log("res: ", response);
    return response.embeddings;
}
