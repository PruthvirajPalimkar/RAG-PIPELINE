import { loadDocument } from './loadDocument.js';
import { chunkDocument } from './chunkDocument.js';
import { createEmbedding } from './createEmbedding.js';
import { storeEmbeddings } from './storeEmbeddings.js';
import { DOCUMENT_PATHS } from "./config.js";

for(const filePath of DOCUMENT_PATHS){
    await indexDocument(filePath);
}

async function indexDocuments(filePath){
    const data = await loadDocument(filePath);
    
    const chunks = chunkDocument(data);
    
    const embeddings = await createEmbedding(chunks);
    
    const storeEmbedding = storeEmbeddings(filePath, chunks, embeddings)
}




