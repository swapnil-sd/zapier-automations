# GPT-4o Chunking Prompt

Used in the AI step to chunk extracted text for Pinecone ingestion.

## Prompt

Analyze the provided data file meticulously and create meaningful textual chunks while adhering to the following principles:

**Chunking Strategy:**
- **Chunk Size:** Each chunk should contain between 150 to 200 words.
- **Overlap:** Ensure an overlap of 20 words between consecutive chunks.
- **Structure-aware:** Maintain the integrity of tables, headings, and sections from the original data.
- **One Concept:** Focus each chunk on a singular idea or metric to ensure clarity.

For each chunk generated, you MUST extract the following metadata:
- **doc_type:** Specify the document type as one of the following (ppt, pdf, xlsx, doc).
- **key_tag:** Identify and include relevant key points or key subject.
- **source_link:** Provide a reference link to the document from which the data was sourced.

Return the results in a JSON array format that includes the following fields for each chunk:
- **chunk_id**
- **chunk_size**
- **chunk_text**
- **file_name**
- **doc_type**
- **key_tag**
- **has_overlap**

## Output Schema

| Field | Type | Description |
|-------|------|-------------|
| Chunk ID | text | Unique identifier for each chunk |
| Chunk Size | number | Word count (150-200) |
| Chunk Text | text | The actual chunk content |
| File Name | text | Source file name |
| Document Type | category | ppt, pdf, xlsx, doc |
| Key Tag | text | Key subject/topic |
| Has Overlap | boolean | Whether chunk overlaps with previous |
