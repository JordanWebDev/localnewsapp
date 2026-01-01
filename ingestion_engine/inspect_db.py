from sqlalchemy import create_engine, text
import os

# Adjust path to where news.db is expected (one level up from ingestion_engine)
DB_PATH = "sqlite:///../news.db"

def inspect():
    try:
        engine = create_engine(DB_PATH)
        with engine.connect() as conn:
            # Check Tables
            result = conn.execute(text("SELECT name FROM sqlite_master WHERE type='table';"))
            tables = [row[0] for row in result]
            print(f"Tables found: {tables}")
            
            if 'articles' in tables:
                count = conn.execute(text("SELECT count(*) FROM articles")).scalar()
                print(f"Articles count: {count}")
                if count > 0:
                    rows = conn.execute(text("SELECT id, title, url FROM articles LIMIT 3")).fetchall()
                    for r in rows:
                        print(f" - {r}")
            else:
                print("❌ 'articles' table not found!")

            if 'sources' in tables:
                count = conn.execute(text("SELECT count(*) FROM sources")).scalar()
                print(f"Sources count: {count}")
    except Exception as e:
        print(f"Error inspecting DB: {e}")

if __name__ == "__main__":
    print(f"Inspecting DB at: {os.path.abspath('../news.db')}")
    inspect()
