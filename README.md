# RAG Knowledge Agent

A Retrieval-Augmented Generation (RAG) agent that answers questions using only data retrieved from a Pinecone vector database. Built with Zapier Agents + OpenAI, with a fully automated ingestion pipeline.

## How It Works

```
Google Drive (new file)
  → File type detection (JS)
  → Text extraction
  → GPT-4o chunking (150-200 word segments + metadata)
  → Pinecone upsert

User question (Zapier Agent)
  → Pinecone search (semantic retrieval)
  → GPT-4o grounded response with citations
```

## Key Design Decisions

- **Grounded responses only** — agent uses ONLY retrieved chunks, no prior knowledge or hallucination
- **Inline citations** — every factual claim includes `(source: chunk_id)` for traceability
- **Conflict handling** — if sources conflict, agent states the conflict and cites all chunk_ids without resolving
- **Confidence levels** — each response tagged High / Medium / Low based on evidence quality
- **Multi-format ingestion** — supports PDF, CSV, DOCX, XLSX, PPT, TXT via automated file type detection

## Repo Structure

```
├── agents/
│   └── knowledge-agent/
│       └── instructions.md       ← Full agent prompt with grounding + citation rules
├── zaps/
│   └── rag-pipeline/
│       ├── chunking-prompt.md    ← GPT-4o chunking prompt (metadata extraction)
│       └── file-type-normalizer.js  ← File type detection logic
├── .gitignore
└── README.md
```

## Ingestion Pipeline

**Trigger:** New file added to Google Drive folder

1. **File Type Normalizer** (JS) — detects PDF/CSV/DOCX/XLSX/PPT/TXT
2. **Text Extraction** — Files by Zapier extracts raw text
3. **Chunking** (GPT-4o) — splits into 150-200 word segments with metadata (file_type, file_name, key_tag)
4. **Upsert** — each chunk stored in Pinecone with metadata for filtered retrieval

## Agent Response Format

1. **Answer Summary** — short, factual
2. **Supporting Evidence** — bullet points with inline citations
3. **Anomalies / Risks** — only if supported by data
4. **Confidence Level** — High / Medium / Low

## Built With

- [Zapier Agents](https://zapier.com/agents) — agent orchestration
- OpenAI GPT-4o — chunking + grounded Q&A
- [Pinecone](https://www.pinecone.io/) — vector database for semantic retrieval
- Google Drive — document source
