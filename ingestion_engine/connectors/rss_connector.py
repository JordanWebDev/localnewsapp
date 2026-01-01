import feedparser
from datetime import datetime
from email.utils import parsedate_to_datetime

import re

class RSSConnector:
    def fetch_feed(self, url: str):
        """
        Parses an RSS feed and returns a list of standardized article dictionaries.
        """
        print(f"📡 RSS Agent: Fetching {url}...")
        # Use a real User-Agent to avoid blocking by news sites (CBC/CTV)
        feed = feedparser.parse(url, agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36")
        articles = []
        
        for entry in feed.entries:
            try:
                # Standardize Date
                pub_date = datetime.utcnow()
                if hasattr(entry, 'published_parsed') and entry.published_parsed:
                    pub_date = datetime(*entry.published_parsed[:6])
                
                # Extract Image (Best Effort)
                image_url = None
                
                # 1. Check media_content
                if 'media_content' in entry:
                    image_url = entry.media_content[0]['url']
                # 2. Check media_thumbnail
                elif 'media_thumbnail' in entry:
                    image_url = entry.media_thumbnail[0]['url']
                # 3. Check enclosures (native RSS images)
                elif hasattr(entry, 'enclosures'):
                    for enc in entry.enclosures:
                         if enc.type.startswith('image/'):
                             image_url = enc.href
                             break
                # 4. Check links (sometimes images are linked with rel='enclosure')
                if not image_url and hasattr(entry, 'links'):
                    for link in entry.links:
                        if link.get('rel') == 'enclosure' and link.get('type', '').startswith('image/'):
                            image_url = link.href
                            break
                
                # 5. Regex search in Description/Content
                if not image_url:
                    content_to_search = entry.summary if hasattr(entry, 'summary') else ''
                    if hasattr(entry, 'content'):
                        content_to_search += " " + entry.content[0].value
                    
                    match = re.search(r'<img[^>]+src=["\']([^"\']+)["\']', content_to_search)
                    if match:
                        image_url = match.group(1)
                
                articles.append({
                    'title': entry.title,
                    'url': entry.link,
                    'summary': entry.summary if hasattr(entry, 'summary') else '',
                    'published_at': pub_date,
                    'image_url': image_url,
                    'source_type': 'rss'
                })
            except Exception as e:
                print(f"⚠️ Error parsing entry: {e}")
                continue
                
        print(f"✅ Found {len(articles)} articles from {url}")
        return articles
