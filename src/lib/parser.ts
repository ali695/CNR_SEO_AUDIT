import { createReadStream } from 'node:fs';
import { parse } from 'csv-parse';

export interface ParsedPage {
  url: string;
  statusCode?: number;
  contentType?: string;
  indexability?: string;
  title?: string;
  metaDescription?: string;
  h1?: string;
  canonical?: string;
  wordCount?: number;
  crawlDepth?: number;
  inlinks?: number;
  responseTimeMs?: number;
}

function numberOrUndefined(value: unknown): number | undefined {
  if (value === undefined || value === null || value === '') return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

export async function parseInternalCsv(filePath: string): Promise<ParsedPage[]> {
  const rows: ParsedPage[] = [];
  const parser = createReadStream(filePath).pipe(parse({ columns: true, bom: true, skip_empty_lines: true, relax_column_count: true }));

  for await (const record of parser) {
    rows.push({
      url: record.Address || record.URL,
      statusCode: numberOrUndefined(record['Status Code']),
      contentType: record['Content Type'],
      indexability: record.Indexability,
      title: record['Title 1'] || record.Title,
      metaDescription: record['Meta Description 1'],
      h1: record['H1-1'],
      canonical: record['Canonical Link Element 1'],
      wordCount: numberOrUndefined(record['Word Count']),
      crawlDepth: numberOrUndefined(record['Crawl Depth']),
      inlinks: numberOrUndefined(record.Inlinks),
      responseTimeMs: numberOrUndefined(record['Response Time'])
    });
  }

  return rows.filter((row) => Boolean(row.url));
}
