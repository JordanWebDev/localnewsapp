import NewsFeed from "@/components/NewsFeed";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-[family-name:var(--font-geist-sans)]">
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Local<span className="text-blue-600">News</span>
          </h1>
          <nav className="flex gap-4">
            <button className="text-sm font-medium hover:text-blue-600">Sources</button>
            <button className="text-sm font-medium hover:text-blue-600">Settings</button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-8">
        <NewsFeed />
      </main>
    </div>
  );
}
