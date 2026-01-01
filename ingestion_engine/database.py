from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime, Boolean
from sqlalchemy.orm import declarative_base, sessionmaker
from datetime import datetime

# Define the database file path
DB_PATH = "sqlite:///../news_v3.db" 

Base = declarative_base()

class Source(Base):
    __tablename__ = 'sources'
    
    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    type = Column(String, nullable=False) # 'rss', 'firecrawl', 'x', 'facebook'
    url = Column(String, nullable=False, unique=True) # URL or Handle
    location = Column(String, default="Canada") # e.g. "Canada", "Alberta", "Edmonton"
    active = Column(Boolean, default=True)
    last_scraped = Column(DateTime, nullable=True)

class Article(Base):
    __tablename__ = 'articles'
    
    id = Column(Integer, primary_key=True)
    title = Column(String, nullable=False)
    url = Column(String, nullable=False, unique=True)
    summary = Column(Text, nullable=True)
    content = Column(Text, nullable=True) # Full content (Markdown/HTML)
    content_snippet = Column(Text, nullable=True)
    image_url = Column(String, nullable=True)
    source_id = Column(Integer, nullable=True) # Foreign key logic managed manually for simplicity or mapped
    published_at = Column(DateTime, default=datetime.utcnow)
    scraped_at = Column(DateTime, default=datetime.utcnow)

def init_db():
    engine = create_engine(DB_PATH)
    Base.metadata.create_all(engine)
    return sessionmaker(bind=engine)()

if __name__ == "__main__":
    print("Initializing Database...")
    session = init_db()
    print("Database Initialized at news.db")
