import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Image from 'next/image';
import React from 'react';
import { Article } from '@/types';

interface ArticleModalProps {
    article: Article;
    onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
    if (!article) return null;

    // Close on escape key
    React.useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    // Prevent body scroll when modal is open
    React.useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6" onClick={onClose}>
            <div
                className="bg-white dark:bg-zinc-900 w-full max-w-3xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200"
                onClick={e => e.stopPropagation()}
            >
                {/* Header / Hero Image */}
                <div className="relative h-64 sm:h-80 w-full shrink-0">
                    {article.image_url ? (
                        <Image
                            src={article.image_url}
                            alt={article.title}
                            fill
                            className="object-cover"
                            unoptimized
                        />
                    ) : (
                        <div className="w-full h-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center">
                            <span className="text-zinc-400 font-medium">No Cover Image</span>
                        </div>
                    )}

                    {/* Floating Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 backdrop-blur-md transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>

                    {/* Gradient Overlay for Title */}
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                        <div className="text-white">
                            <div className="flex items-center gap-2 text-sm font-medium text-zinc-300 mb-2">
                                <span className="bg-blue-600 px-2 py-0.5 rounded text-white text-xs uppercase tracking-wide">{article.source_name}</span>
                                <span>•</span>
                                <span>{new Date(article.published_at).toLocaleDateString()}</span>
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-bold leading-tight shadow-black drop-shadow-md">
                                {article.title}
                            </h2>
                        </div>
                    </div>
                </div>

                {/* Content Body */}
                <div className="flex-1 overflow-y-auto p-6 sm:p-8 custom-scrollbar">
                    <div className="prose prose-lg dark:prose-invert max-w-2xl mx-auto font-serif leading-relaxed">
                        <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
                                img: ({ node, ...props }) => (
                                    <span className="block my-8 relative w-full aspect-video rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 shadow-md">
                                        <img {...props} className="object-cover w-full h-full" loading="lazy" />
                                    </span>
                                ),
                                a: ({ node, ...props }) => (
                                    <a {...props} className="text-blue-600 hover:underline break-words font-sans" target="_blank" rel="noopener noreferrer" />
                                ),
                                h1: ({ node, ...props }) => <h1 {...props} className="font-sans font-bold text-3xl mb-4 mt-8" />,
                                h2: ({ node, ...props }) => <h2 {...props} className="font-sans font-bold text-2xl mb-3 mt-8" />,
                                h3: ({ node, ...props }) => <h3 {...props} className="font-sans font-bold text-xl mb-2 mt-6" />,
                                p: ({ node, ...props }) => <p {...props} className="mb-4 text-zinc-800 dark:text-zinc-300" />,
                                blockquote: ({ node, ...props }) => <blockquote {...props} className="border-l-4 border-blue-500 pl-4 italic text-zinc-600 dark:text-zinc-400 my-6" />,
                            }}
                        >
                            {article.content || article.summary || "No content available."}
                        </ReactMarkdown>
                    </div>

                    <div className="mt-12 pt-8 border-t border-zinc-100 dark:border-zinc-800 flex flex-col items-center">
                        <p className="text-zinc-500 text-sm mb-4 font-sans">Read the full original article at source</p>
                        <a
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-all shadow-lg hover:shadow-blue-500/30 flex items-center gap-2 transform hover:-translate-y-0.5"
                        >
                            Read Original Source
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
