
import { Publication } from "../types";

// Function to convert an array of objects to a CSV string
function convertToCSV(data: any[]): string {
  if (!data || data.length === 0) {
    return "";
  }
  const headers = Object.keys(data[0]);
  const rows = data.map(obj => 
    headers.map(header => {
      let value = obj[header];
      if (Array.isArray(value)) {
        value = value.join('; '); // Join array elements
      }
      const stringValue = String(value ?? '').replace(/"/g, '""'); // Escape double quotes
      return `"${stringValue}"`;
    }).join(',')
  );
  return [headers.join(','), ...rows].join('\n');
}

// Function to trigger a file download
function downloadFile(content: string, fileName: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
}

// Export publications to CSV
export function exportToCsv(publications: Publication[], fileName: string) {
  const csvContent = convertToCSV(publications);
  downloadFile(csvContent, fileName, 'text/csv;charset=utf-8;');
}

// Export any data object to JSON
export function exportToJson(data: object, fileName: string) {
    const jsonContent = JSON.stringify(data, null, 2);
    downloadFile(jsonContent, fileName, 'application/json;charset=utf-8;');
}
