// Types for sheet.mjs, which stays plain JavaScript so that the build script can run it with Node.
import type { Content } from "../content/derive";

export function sheetId(link: string): string;
export function readSheet(link: string, options?: { signal?: AbortSignal }): Promise<Content>;
