export type OpenLibraryDoc = {
key: string; // e.g. "/works/OL8008880W"
title: string;
author_name?: string[];
author_key?: string[];
first_publish_year?: number;
language?: string[];
cover_i?: number;
edition_count?: number;
has_fulltext?: boolean;
ebook_access?: 'no_ebook' | 'borrowable' | 'public';
subject?: string[];
};


export type OpenLibrarySearchResponse = {
numFound: number;
start: number;
docs: OpenLibraryDoc[];
};