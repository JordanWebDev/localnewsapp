import { Dispatch, SetStateAction } from 'react';

interface FilterBarProps {
    currentLocation: string;
    onLocationChange: Dispatch<SetStateAction<string>>;
}

const LOCATIONS = ['For You', 'Global', 'Canada', 'Alberta', 'Edmonton'];

export function FilterBar({ currentLocation, onLocationChange }: FilterBarProps) {
    return (
        <div className="sticky top-20 z-10 bg-zinc-50/95 dark:bg-black/95 backdrop-blur-sm py-4 mb-4 border-b border-zinc-200 dark:border-zinc-800 -mx-4 px-4 sm:mx-0 sm:px-0 sm:border-none sm:bg-transparent sm:backdrop-blur-none sm:static sm:top-auto sm:mb-8">
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {LOCATIONS.map(loc => (
                    <button
                        key={loc}
                        onClick={() => onLocationChange(loc)}
                        className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all shadow-sm ${currentLocation === loc
                                ? 'bg-blue-600 text-white shadow-blue-200 dark:shadow-blue-900/20 transform scale-105'
                                : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                            }`}
                    >
                        {loc}
                    </button>
                ))}
            </div>
        </div>
    );
}
