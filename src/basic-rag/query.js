import { createEmbedding } from "./createEmbedding.js";
import { retrieveChunks } from "./retrieveChunks.js";
import { buildContext } from "./buildContext.js";
import { generateResponse } from "./generateResponse.js";
import { retrieveBM25 } from "./retrieveBM25.js";
import { rrf } from "./rrf.js";

const query = "elon mush kaun hai";

// const [embedding] = await createEmbedding([query]);

// const vectorChunks = await retrieveChunks(embedding); // Dense Retrieval (Vector Similarity Search)

// const bm25Chunks = await retrieveBM25(query);

const [bm25Chunks, vectorChunks] = await Promise.all([
    retrieveBM25(query),
    createEmbedding([query]).then(([embedding]) => retrieveChunks(embedding)),
])

// console.log("bm25Chunks: ", bm25Chunks);

const relevantChunks = await rrf([vectorChunks, bm25Chunks], 3);

// Keyword Search - retrieveBM25.js

// RRF

// console.log("Relevant Chunks: ", relevantChunks);

const context = buildContext(relevantChunks);

const response = await generateResponse(query, context);

console.log(response);