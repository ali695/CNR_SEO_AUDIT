import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { z } from 'zod';

const urlSchema = z.string().url().refine((value) => ['http:', 'https:'].includes(new URL(value).protocol), 'Only HTTP and HTTPS URLs are allowed');
const projectIdSchema = z.string().regex(/^[a-z0-9][a-z0-9_-]{0,99}$/i, 'Project ID contains unsupported characters');

export interface CrawlRunOptions {
  projectId: string;
  url: string;
  configPath?: string;
  outputRoot?: string;
}

export interface CrawlRunResult {
  outputDirectory: string;
  exitCode: number;
  stdout: string;
  stderr: string;
}

export async function runScreamingFrogCrawl(options: CrawlRunOptions): Promise<CrawlRunResult> {
  const executable = process.env.SF_EXECUTABLE;
  if (!executable) throw new Error('SF_EXECUTABLE is not configured.');

  const url = urlSchema.parse(options.url);
  const projectId = projectIdSchema.parse(options.projectId);
  const outputRoot = options.outputRoot || process.env.SF_OUTPUT_ROOT || './storage/crawls';
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const outputDirectory = path.resolve(outputRoot, projectId, timestamp);
  await mkdir(outputDirectory, { recursive: true });

  const args = [
    '--crawl', url,
    '--headless',
    '--save-crawl',
    '--output-folder', outputDirectory,
    '--export-tabs', process.env.SF_EXPORT_TABS || 'Internal:All,Response Codes:All'
  ];

  const configPath = options.configPath || process.env.SF_CONFIG_PATH;
  if (configPath) args.push('--config', path.resolve(configPath));

  return await new Promise((resolve, reject) => {
    const child = spawn(executable, args, { shell: false, windowsHide: true });
    let stdout = '';
    let stderr = '';

    child.stdout.on('data', (data) => { stdout += data.toString(); });
    child.stderr.on('data', (data) => { stderr += data.toString(); });
    child.on('error', reject);
    child.on('close', (code) => {
      const exitCode = code ?? -1;
      if (exitCode !== 0) {
        reject(new Error(`Screaming Frog exited with code ${exitCode}: ${stderr || stdout}`));
        return;
      }
      resolve({ outputDirectory, exitCode, stdout, stderr });
    });
  });
}
