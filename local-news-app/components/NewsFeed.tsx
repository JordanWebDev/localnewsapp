'use client';

import { useState } from 'react';
import { ArticleCard } from '@/components/ArticleCard';
import { ArticleModal } from '@/components/ArticleModal';
import { FilterBar } from '@/components/FilterBar';
import { FeedSkeleton } from '@/components/Skeleton';
import { Article } from '@/types';
import { useNewsFeed } from '@/hooks/useNewsFeed';

export default function NewsFeed() {
    const [location, setLocation] = useState('For You');
    const { articles, loading } = useNewsFeed(location);
    const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <FilterBar currentLocation={location} onLocationChange={setLocation} />

            {loading ? (
                <FeedSkeleton count={3} />
            ) : articles.length === 0 ? (
                <div className="text-center py-24">
                    <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100">No stories found</h3>
                    <p className="text-zinc-500 mt-1">Try changing the location filter or run the scraper.</p>
                </div>
            ) : (
                <div className="flex flex-col gap-6">
                    {articles.map((article) => (
                        <ArticleCard
                            key={article.id}
                            {...article}
                            onClick={() => setSelectedArticle(article)}
                        />
                    ))}
                </div>
            )}

            {selectedArticle && (
                <ArticleModal
                    article={selectedArticle}
                    onClose={() => setSelectedArticle(null)}
                />
            )}
        </div>
    );
}
