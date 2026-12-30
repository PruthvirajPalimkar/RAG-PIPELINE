RAG-Based Knowledge Assistant
Overview

An end-to-end Retrieval-Augmented Generation (RAG) application that retrieves relevant information from custom documents and generates context-aware responses using Large Language Models (LLMs).

Built using Qdrant for vector storage and semantic search, and Ollama for local LLM inference.

Tech Stack
Language: TypeScript / Node.js
Vector Database: Qdrant Cloud
LLM: Ollama (Gemma 3)
Embeddings: Ollama
Environment Management: dotenv
Workflow
Load documents from the knowledge base.
Split documents into smaller chunks.
Generate embeddings for each chunk.
Store embeddings in Qdrant.
Convert user queries into embeddings.
Retrieve relevant chunks using semantic search.
Pass retrieved context and user queries to the LLM.
Generate context-aware responses.
Setup & Installation
1. Clone the Repository
bash
git clone https://github.com/PruthvirajPalimkar/RAG-PIPELINE.git
cd RAG-PIPELINE

2. Install Dependencies
bash
npm install

3. Configure Environment Variables

Create a .env file:

env
QDRANT_API_KEY=your_api_key
QDRANT_HOST=your_cluster_url

4. Set Up Qdrant Cloud
Create a Qdrant Cloud account.
Create a cluster.
Configure your API credentials.
5. Set Up Ollama

Install Ollama and pull the required models:

bash
ollama pull gemma3:12b
ollama pull gemma3:1b

Key Learnings
Implementing Retrieval-Augmented Generation (RAG).
Working with vector embeddings and semantic search.
Integrating Qdrant with Node.js.
Document processing and text chunking.
Local LLM integration using Ollama.
Future Improvements
Support for PDF and DOCX documents.
Improve retrieval accuracy.
Develop a user-friendly interface.
Implement conversational memory.
