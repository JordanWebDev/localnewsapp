'use client';

export function ArticleCardSkeleton() {
    return (
        <article className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden mb-8 animate-pulse">
            {/* Header Skeleton */}
            <div className="flex items-center justify-between p-4 pb-3">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-zinc-200 dark:bg-zinc-700" />
                    <div className="flex flex-col gap-2">
                        <div className="h-4 w-24 bg-zinc-200 dark:bg-zinc-700 rounded" />
                        <div className="h-3 w-16 bg-zinc-200 dark:bg-zinc-700 rounded" />
                    </div>
                </div>
                <div className="h-5 w-5 bg-zinc-200 dark:bg-zinc-700 rounded" />
            </div>

            {/* Image Skeleton */}
            <div className="w-full aspect-[16/9] bg-zinc-200 dark:bg-zinc-700" />

            {/* Content Skeleton */}
            <div className="p-5">
                <div className="h-6 w-3/4 bg-zinc-200 dark:bg-zinc-700 rounded mb-3" />
                <div className="h-4 w-full bg-zinc-200 dark:bg-zinc-700 rounded mb-2" />
                <div className="h-4 w-full bg-zinc-200 dark:bg-zinc-700 rounded mb-2" />
                <div className="h-4 w-2/3 bg-zinc-200 dark:bg-zinc-700 rounded mb-4" />

                <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    <div className="h-4 w-24 bg-zinc-200 dark:bg-zinc-700 rounded" />
                    <div className="flex gap-4">
                        <div className="h-4 w-12 bg-zinc-200 dark:bg-zinc-700 rounded" />
                        <div className="h-4 w-12 bg-zinc-200 dark:bg-zinc-700 rounded" />
                    </div>
                </div>
            </div>
        </article>
    );
}

export function FeedSkeleton({ count = 3 }: { count?: number }) {
    return (
        <div className="flex flex-col gap-6">
            {Array.from({ length: count }).map((_, i) => (
                <ArticleCardSkeleton key={i} />
            ))}
        </div>
    );
}
