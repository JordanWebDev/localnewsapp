export interface Article {
    id: number;
    title: string;
    url: string;
    summary: string;
    content?: string;
    image_url: string;
    published_at: string; // ISO String
    source_name: string;
    source_type: string; // 'rss' | 'firecrawl'
}
