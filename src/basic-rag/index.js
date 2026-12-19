import { loadDocument } from './loadDocument.js';
import { chunkDocument } from './chunkDocument.js';
import { createEmbedding } from './createEmbedding.js';
import { storeEmbeddings } from './storeEmbeddings.js';

await indexDocuments("./src/docs/sam.txt");
await indexDocuments("./src/docs/elon.txt");
await indexDocuments("./src/docs/dario.txt");

async function indexDocuments(filePath){
    const data = await loadDocument(filePath);
    
    const chunks = chunkDocument(data);
    
    const embeddings = await createEmbedding(chunks);
    
    const storeEmbedding = storeEmbeddings(filePath, chunks, embeddings)
}


