import Image from 'next/image';
import { useState } from 'react';
import { formatRelativeTime, stripHtmlAndMarkdown } from '@/lib/utils';
import { ShareIcon, HeartIcon, BookmarkIcon, ArrowRightIcon } from '@/components/icons';

interface ArticleProps {
    title: string;
    summary: string;
    url: string;
    source_name: string;
    image_url?: string;
    published_at: string;
    onClick: () => void;
}

export function ArticleCard({ title, summary, url, source_name, image_url, published_at, onClick }: ArticleProps) {
    const [isImageError, setIsImageError] = useState(false);

    // Generate a consistent "avatar" color based on source name
    const avatarColor = source_name.includes('CBC') ? 'bg-red-600' : source_name.includes('CTV') ? 'bg-blue-600' : 'bg-zinc-800';

    return (
        <article className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 overflow-hidden hover:shadow-lg transition-all duration-300 mb-8">
            {/* Header: Source Info */}
            <div className="flex items-center justify-between p-4 pb-3">
                <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center text-white font-bold text-xs ${avatarColor}`}>
                        {source_name.substring(0, 3)}
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 leading-none">
                            {source_name}
                        </span>
                        <span className="text-xs text-zinc-500 mt-1">
                            {formatRelativeTime(published_at)}
                        </span>
                    </div>
                </div>
                <button
                    className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                    title="Share"
                >
                    <ShareIcon />
                </button>
            </div>

            {/* Main Content */}
            <div className="relative group cursor-pointer block" onClick={onClick}>
                {/* Title Overlay or just below? Let's keep it below for readability, image separate */}
                {image_url && !isImageError && (
                    <div className="relative w-full aspect-[16/9] bg-zinc-100 dark:bg-zinc-800">
                        <Image
                            src={image_url}
                            alt={title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            onError={() => setIsImageError(true)}
                            unoptimized
                        />
                    </div>
                )}
            </div>

            <div className="p-5">
                <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 mb-3 leading-snug hover:text-blue-600 transition-colors cursor-pointer">
                    <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => { e.preventDefault(); onClick(); }}
                    >
                        {title}
                    </a>
                </h2>

                <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4 line-clamp-4">
                    {stripHtmlAndMarkdown(summary)}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                    >
                        Read full story
                        <ArrowRightIcon className="w-4 h-4 ml-1" />
                    </a>

                    {/* Fake Engagement Stat */}
                    <div className="flex gap-4 text-xs text-zinc-400 font-medium">
                        <span className="flex items-center gap-1 cursor-pointer hover:text-red-500 transition-colors">
                            <HeartIcon />
                            Like
                        </span>
                        <span className="flex items-center gap-1 cursor-pointer hover:text-blue-500 transition-colors">
                            <BookmarkIcon />
                            Save
                        </span>
                    </div>
                </div>
            </div>
        </article>
    );
}
