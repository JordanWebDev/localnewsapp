from datetime import datetime
import time
from database import init_db, Source, Article
from connectors.firecrawl_connector import FirecrawlConnector
from connectors.rss_connector import RSSConnector
from markdownify import markdownify

def run_ingestion():
    session = init_db()
    
    # 1. Fetch Active Sources
    sources = session.query(Source).filter_by(active=True).all()
    print(f"Found {len(sources)} active sources.")
    
    # 2. Iterate and Scrape
    for source in sources:
        print(f"Processing {source.name} ({source.type})...")
        
        try:
            articles_data = []
            
            if source.type == 'firecrawl':
                connector = FirecrawlConnector()
                # Firecrawl scrape
                data = connector.scrape_url(source.url)
                if data:
                    print(f"Successfully scraped {source.url} via Firecrawl")
                    
                    # Normalize data to dict-like structure
                    metadata = {}
                    markdown = ""
                    
                    # Handle Document Object vs Dict
                    if hasattr(data, 'metadata'):
                        metadata = data.metadata
                        markdown = getattr(data, 'markdown', '')
                    elif isinstance(data, dict):
                        metadata = data.get('metadata', {})
                        markdown = data.get('markdown', '')
                    
                    # Handle Metadata Object vs Dict
                    title = 'No Title'
                    og_image = None
                    
                    if isinstance(metadata, dict):
                        title = metadata.get('title', 'No Title')
                        og_image = metadata.get('ogImage')
                    else:
                        # Assume object
                        title = getattr(metadata, 'title', 'No Title')
                        og_image = getattr(metadata, 'ogImage', None)

                    if title == 'No Title': 
                        title = f"News from {source.name}"
                    
                    summary = (markdown or "")[:500] 
                    
                    articles_data.append({
                        'title': title,
                        'url': source.url, 
                        'summary': summary,
                        'content': markdown,
                        'published_at': datetime.utcnow(),
                        'image_url': og_image,
                        'source_type': 'firecrawl'
                    })
            
            elif source.type == 'rss':
                connector = RSSConnector()
                articles_data = connector.fetch_feed(source.url)
                if not articles_data:
                    print(f"⚠️ RSS Feed {source.url} returned 0 articles.")
            
            # 3. Save Articles to DB
            count_new = 0
            fc_connector = FirecrawlConnector() if source.type == 'rss' else None
            
            for item in articles_data:
                # Check if exists
                existing = session.query(Article).filter_by(url=item['url']).first()
                if not existing:
                    # Normalize summary to markdown
                    summary_md = markdownify(item['summary'] or '')

                    # ENRICHMENT: Scrape full content for RSS items to provide "Entire Article"
                    if source.type == 'rss' and fc_connector:
                        print(f"   🔍 Scraping full content for: {item['title'][:30]}...")
                        try:
                            scraped = fc_connector.scrape_url(item['url'])
                            # Handle response variations (obj vs dict)
                            full_text = ""
                            if isinstance(scraped, dict):
                                full_text = scraped.get('markdown', '')
                            elif hasattr(scraped, 'markdown'):
                                full_text = getattr(scraped, 'markdown', '')
                            
                            if full_text:
                                item['content'] = full_text
                                print("      ✅ Scraped successfully")
                            else:
                                print("      ⚠️ No markdown found")
                                
                        except Exception as e:
                            print(f"      ⚠️ Scrape failed: {e}")
                            # Fallback to summary is automatic below

                    new_article = Article(
                        title=item['title'],
                        url=item['url'],
                        summary=summary_md,
                        content=item.get('content', summary_md), # Always Markdown
                        published_at=item['published_at'],
                        image_url=item['image_url'],
                        source_id=source.id
                    )
                    session.add(new_article)
                    count_new += 1
            
            session.commit()
            print(f"  -> Saved {count_new} new articles from {source.name}")
            
        except Exception as e:
            print(f"Error processing {source.name}: {e}")
            session.rollback()
            
    session.close()

if __name__ == "__main__":
    # Seed Data
    session = init_db()
    # Always define seeds to check against
    seeds = [
        Source(name="Firecrawl Dev", type="firecrawl", url="https://firecrawl.dev", location="Global"),
        Source(name="BBC World News", type="rss", url="http://feeds.bbci.co.uk/news/world/rss.xml", location="Global"),
        Source(name="CBC World News", type="rss", url="https://www.cbc.ca/cmlink/rss-world", location="Global"),

        Source(name="CBC Top Stories", type="rss", url="https://www.cbc.ca/cmlink/rss-topstories", location="Canada"),
        Source(name="CTV News Canada", type="rss", url="https://www.ctvnews.ca/rss/ctvnews-ca-top-stories-public-rss-1.822009", location="Canada"),
        
        # Provincial
        Source(name="CBC Alberta", type="rss", url="https://www.cbc.ca/cmlink/rss-canada-ab", location="Alberta"),
        
        # Local (Edmonton)
        Source(name="CBC Edmonton", type="rss", url="https://www.cbc.ca/cmlink/rss-canada-edmonton", location="Edmonton"),
        Source(name="CTV Edmonton", type="rss", url="https://edmonton.ctvnews.ca/rss/ctv-news-edmonton-1.822347", location="Edmonton"),
    ]
    
    print("🌱 Checking News Sources...")
    for seed in seeds:
        existing = session.query(Source).filter_by(url=seed.url).first()
        if not existing:
            print(f"   + Adding {seed.name}")
            session.add(seed)
    
    session.commit()
    session.close()

    run_ingestion()
