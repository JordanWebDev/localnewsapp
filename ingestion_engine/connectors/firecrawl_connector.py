from firecrawl import Firecrawl
import os
from dotenv import load_dotenv

load_dotenv()

class FirecrawlConnector:
    def __init__(self):
        self.api_key = os.getenv("FIRECRAWL_API_KEY")
        if not self.api_key:
            raise ValueError("FIRECRAWL_API_KEY not found in environment variables")
        
        # Initialize the Firecrawl Agent
        self.app = Firecrawl(api_key=self.api_key)

    def scrape_url(self, url: str):
        """
        Scrapes a single URL using Firecrawl.
        """
        try:
            print(f"🔥 Firecrawl Agent: Scraping {url}...")
            # Using the 'scrape' method as requested by the user
            response = self.app.scrape(url)
            return response
        except Exception as e:
            print(f"❌ Error scraping {url}: {e}")
            return None

    def crawl_website(self, url: str, depth: int = 1):
        """
        Crawls a website to a certain depth.
        """
        try:
            print(f"🔥 Firecrawl Agent: Crawling {url} (depth={depth})...")
            # params = {'crawlerOptions': {'limit': 10, 'depth': depth}}
            mode = "scrape" # or crawl, depending on needs.
            # For now, just a placeholder for the crawl command
            # response = self.app.crawl_url(url, params=params)
             
            # Note: SDK methods might vary, adapting to common usage:
            # return response
            pass
        except Exception as e:
            print(f"❌ Error crawling {url}: {e}")
            return None

if __name__ == "__main__":
    # Test the agent
    agent = FirecrawlConnector()
    result = agent.scrape_url("https://firecrawl.dev")
    print(result)
