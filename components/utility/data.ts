const ensureValidDate = (dateStr: string) => {
  if (!dateStr) return "";
  // If the string is already YYYY-MM-DD, return it
  if (dateStr.length === 10) return dateStr; 
  // If it's an ISO string (from DB), convert to YYYY-MM-DD
  try {
    return new Date(dateStr).toISOString().split("T")[0];
  } catch {
    return "";
  }
};