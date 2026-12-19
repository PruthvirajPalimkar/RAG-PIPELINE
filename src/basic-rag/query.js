import { createEmbedding } from "./createEmbedding.js";
import { retrieveChunks } from "./retrieveChunks.js";
import { buildContext } from "./buildContext.js";
import { generateResponse } from "./generateResponse.js";

const query = "hi how are you doing";

const [embedding] = await createEmbedding([query]);

const relevantChunks = await retrieveChunks(embedding); // Dense Retrieval (Vector Similarity Search)

// Keyword Search - retrieveBM25.js

// RRF

// console.log("Relevant Chunks: ", relevantChunks);

const context = buildContext(relevantChunks, embedding);

const response = await generateResponse(query, context);

console.log(response);