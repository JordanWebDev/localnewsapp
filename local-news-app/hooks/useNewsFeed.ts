import { useState, useEffect } from 'react';
import { Article } from '@/types';

export function useNewsFeed(location: string) {
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        setLoading(true);
        setError(null);
        let url = '/api/feed';

        // Construct query based on logic
        if (location === 'For You') {
            url += '?location=Edmonton,Alberta,Canada';
        } else if (location === 'Global') {
            url += '?location=Global';
        } else if (location === 'Canada') {
            url += '?location=Canada';
        } else if (location === 'Alberta') {
            url += '?location=Alberta';
        } else if (location === 'Edmonton') {
            url += '?location=Edmonton';
        }

        fetch(url)
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch feed');
                return res.json();
            })
            .then(data => {
                if (data.articles) setArticles(data.articles);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError(err);
                setLoading(false);
            });
    }, [location]);

    return { articles, loading, error };
}
