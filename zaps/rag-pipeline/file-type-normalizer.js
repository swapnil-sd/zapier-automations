/**
 * UNIVERSAL FILE TYPE NORMALIZER
 * Zapier Code step — detects file type from name/mime for downstream routing.
 *
 * Inputs: fileName, mimeType, fileSize
 * Outputs: file_type, file_name, mime_type, file_size, is_supported, detected_at
 */

// ---------------- INPUT ----------------
const fileName = inputData.fileName || "unknown";
const mimeType = inputData.mimeType || "";
const fileSize = Number(inputData.fileSize || 0);

// ---------------- FILE TYPE DETECTION ----------------
function getFileType(name, mime) {
  const lowerName = name.toLowerCase();

  if (mime === "application/vnd.google-apps.document") return "docx";
  if (mime.includes("pdf") || lowerName.endsWith(".pdf")) return "pdf";
  if (mime.includes("csv") || lowerName.endsWith(".csv")) return "csv";
  if (mime.includes("text") || lowerName.endsWith(".txt")) return "txt";
  if (mime.includes("word") || lowerName.endsWith(".docx")) return "docx";
  if (mime.includes("excel") || lowerName.endsWith(".xlsx")) return "xlsx";
  if (
    mime.includes("presentation") ||
    lowerName.endsWith(".ppt") ||
    lowerName.endsWith(".pptx")
  )
    return "ppt";

  return "unknown";
}

// ---------------- MAIN ----------------
const fileType = getFileType(fileName, mimeType);

// ---------------- OUTPUT ----------------
return {
  file_type: fileType,
  file_name: fileName,
  mime_type: mimeType,
  file_size: fileSize,
  is_supported: fileType !== "unknown",
  detected_at: new Date().toISOString(),
};
