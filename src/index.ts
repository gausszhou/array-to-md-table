import * as prettier from 'prettier';

export interface TableOptions {
  headers?: string[];
  maxWidth?: number;
  ellipsis?: string;
  prettify?: boolean;
}

export async function arrayToMarkdownTable(
  data: any[][],
  options: TableOptions = {}
): Promise<string> {
  const {
    headers = [],
    maxWidth = 50,
    ellipsis = '...',
    prettify = true
  } = options;

  if (!Array.isArray(data) || data.length === 0) {
    return '';
  }

  const rows = data.map(row => 
    Array.isArray(row) ? row : [row]
  );

  const columnCount = Math.max(
    ...rows.map(row => row.length),
    headers.length
  );

  const normalizedRows = rows.map(row => {
    const normalized = [...row];
    while (normalized.length < columnCount) {
      normalized.push('');
    }
    return normalized;
  });

  const normalizedHeaders = [...headers];
  while (normalizedHeaders.length < columnCount) {
    normalizedHeaders.push('');
  }

  const columnWidths = Array(columnCount).fill(0);
  
  [normalizedHeaders, ...normalizedRows].forEach(row => {
    row.forEach((cell, colIndex) => {
      const cellStr = String(cell);
      const width = Math.min(cellStr.length, maxWidth);
      if (width > columnWidths[colIndex]) {
        columnWidths[colIndex] = width;
      }
    });
  });

  const formatCell = (cell: any, colIndex: number): string => {
    let cellStr = String(cell);
    if (cellStr.length > maxWidth) {
      cellStr = cellStr.substring(0, maxWidth - ellipsis.length) + ellipsis;
    }
    return cellStr.padEnd(columnWidths[colIndex], ' ');
  };

  const formatHeader = (header: string, colIndex: number): string => {
    return formatCell(header, colIndex);
  };

  const hasHeaders = normalizedHeaders.some(header => header !== '');
  
  const headerRow = hasHeaders 
    ? normalizedHeaders.map((header, i) => formatHeader(header, i)).join(' | ')
    : '';
    
  const separatorRow = hasHeaders 
    ? columnWidths.map(width => '-'.repeat(Math.max(3, width))).join('|')
    : '';

  const dataRows = normalizedRows.map(row =>
    row.map((cell, i) => formatCell(cell, i)).join(' | ')
  );

  const tableRows = hasHeaders 
    ? [headerRow, separatorRow, ...dataRows]
    : dataRows;
    
  const table = tableRows.join('\n');
  
  if (prettify) {
    try {
      return await prettier.format(table, { parser: 'markdown' });
    } catch (error) {
      return table;
    }
  }
  
  return table;
}

export async function objectsToMarkdownTable(
  objects: Record<string, any>[],
  options: TableOptions = {}
): Promise<string> {
  if (!Array.isArray(objects) || objects.length === 0) {
    return '';
  }

  const headers = options.headers || Object.keys(objects[0]);
  const data = objects.map(obj => 
    headers.map(header => obj[header] ?? '')
  );

  return await arrayToMarkdownTable(data, { ...options, headers });
}