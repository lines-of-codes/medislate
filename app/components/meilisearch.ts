export interface PlainSearchEntry {
	id: number;
    slug: string;
	title: string;
	description: string;
	alternatives: Record<string, string[]>;
	categories: string[];
}

export interface SearchEntry extends PlainSearchEntry {
	_formatted: PlainSearchEntry;
}

export interface SearchResult {
	hits: SearchEntry[];
	offset: number;
	limit: number;
	estimatedTotalHits: number;
	processingTimeMs: number;
	query: string;
}
