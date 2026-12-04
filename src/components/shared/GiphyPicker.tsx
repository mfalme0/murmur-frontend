/**
 * Giphy Picker Component
 * Search and select GIFs for posts.
 */

import { useState, useCallback, useRef, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { searchGifs, getTrendingGifs, getGiphyMediaUrl, type GiphyGif } from '../../services/api/giphy-service';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface GiphyPickerProps {
  onSelect: (gif: GiphyGif) => void;
  onClose: () => void;
}

export function GiphyPicker({ onSelect, onClose }: GiphyPickerProps) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'search' | 'trending'>('search');
  const [selectedGif, setSelectedGif] = useState<GiphyGif | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { data: searchResults, isLoading: isSearching, isError: searchError } = useQuery({
    queryKey: ['giphy-search', query],
    queryFn: () => searchGifs(query, { limit: 20 }),
    enabled: query.length >= 2,
    staleTime: 5 * 60 * 1000,
  });

  const { data: trendingResults, isLoading: isTrendingLoading } = useQuery({
    queryKey: ['giphy-trending'],
    queryFn: () => getTrendingGifs({ limit: 20 }),
    staleTime: 10 * 60 * 1000,
  });

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
  }, []);

  const handleGifClick = (gif: GiphyGif) => {
    setSelectedGif(gif);
    onSelect(gif);
    onClose();
  };

  const currentResults = activeTab === 'search' ? searchResults : trendingResults;
  const isLoading = activeTab === 'search' ? isSearching : isTrendingLoading;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="surface flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden animate-slide-up" role="dialog" aria-modal="true" aria-labelledby="giphy-title">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-[var(--color-border)]">
        <h2 id="giphy-title" className="text-lg font-semibold text-[var(--color-text-primary)]">Add GIF</h2>
        <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close Giphy picker">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </Button>
      </header>

      {/* Search/Tabs */}
      <div className="p-4 border-b border-[var(--color-border)]">
        <form onSubmit={handleSearch} className="mb-3">
          <Input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search GIFs..."
            autoComplete="off"
          />
        </form>

        <div className="flex gap-1" role="tablist">
          <button
            role="tab"
            aria-selected={activeTab === 'search'}
            onClick={() => setActiveTab('search')}
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              activeTab === 'search'
                ? 'bg-[var(--color-accent-muted)] text-[var(--color-accent)]'
                : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-elevated)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            Search
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'trending'}
            onClick={() => setActiveTab('trending')}
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              activeTab === 'trending'
                ? 'bg-[var(--color-accent-muted)] text-[var(--color-accent)]'
                : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-elevated)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            Trending
          </button>
        </div>
      </div>

      {/* Results Grid */}
      <div className="min-h-0 flex-1 overflow-y-auto p-4" role="list" aria-label="GIF results">
        {isLoading && (
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-[var(--color-border)] border-t-[var(--color-accent)]" aria-label="Loading GIFs" />
          </div>
        )}

        {searchError && (
          <div className="text-center text-[var(--color-text-muted)] py-8">
            <p>Error loading GIFs. Please try again.</p>
          </div>
        )}

        {!isLoading && currentResults && currentResults.length === 0 && (
          <div className="text-center text-[var(--color-text-muted)] py-8">
            {query ? 'No GIFs found. Try a different search.' : 'No trending GIFs available.'}
          </div>
        )}

        {currentResults && currentResults.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {currentResults.map((gif) => (
              <button
                key={gif.id}
                onClick={() => handleGifClick(gif)}
                className="relative aspect-square rounded-lg overflow-hidden border border-[var(--color-border)] hover:ring-2 hover:ring-[var(--color-accent)] transition-all focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                role="listitem"
                aria-label={gif.title || 'GIF'}
              >
                <img
                  src={getGiphyMediaUrl(gif, 'fixed_width')}
                  alt={gif.title || 'GIF'}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                {selectedGif?.id === gif.id && (
                  <div className="absolute inset-0 bg-[var(--color-accent)]/20 flex items-center justify-center">
                    <svg className="w-8 h-8 text-[var(--color-background)]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Powered by Giphy */}
      <footer className="p-3 border-t border-[var(--color-border)] text-center">
        <a href="https://giphy.com/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]">
          <svg className="w-4 h-4" viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <path d="M50 100C22.3858 100 0 77.6142 0 50C0 22.3858 22.3858 0 50 0C77.6142 0 100 22.3858 100 50C100 77.6142 77.6142 100 50 100Z" fill="#FB007A"/>
            <path d="M70.3 65.6C70.3 65.6 65.9 65.6 62.4 65.6C58.9 65.6 57.5 67 57.5 70.6C57.5 74.1 58.9 75.6 62.4 75.6C65.9 75.6 70.3 75.6 70.3 75.6C73.8 75.6 75.2 74.1 75.2 70.6C75.2 67 73.8 65.6 70.3 65.6Z" fill="white"/>
            <path d="M33.6 65.6C33.6 65.6 29.2 65.6 25.7 65.6C22.2 65.6 20.8 67 20.8 70.6C20.8 74.1 22.2 75.6 25.7 75.6C29.2 75.6 33.6 75.6 33.6 75.6C37.1 75.6 38.5 74.1 38.5 70.6C38.5 67 37.1 65.6 33.6 65.6Z" fill="white"/>
            <path d="M62.4 34.4C62.4 34.4 66.8 34.4 70.3 34.4C73.8 34.4 75.2 35.9 75.2 39.4C75.2 42.9 73.8 44.4 70.3 44.4C66.8 44.4 62.4 44.4 62.4 44.4C58.9 44.4 57.5 42.9 57.5 39.4C57.5 35.9 58.9 34.4 62.4 34.4Z" fill="white"/>
            <path d="M25.7 34.4C25.7 34.4 29.2 34.4 33.6 34.4C37.1 34.4 38.5 35.9 38.5 39.4C38.5 42.9 37.1 44.4 33.6 44.4C30.1 44.4 25.7 44.4 25.7 44.4C22.2 44.4 20.8 42.9 20.8 39.4C20.8 35.9 22.2 34.4 25.7 34.4Z" fill="white"/>
          </svg>
          <span>Powered by GIPHY</span>
        </a>
      </footer>
    </div>
    </div>
  );
}
