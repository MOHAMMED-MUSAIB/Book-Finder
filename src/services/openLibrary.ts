import ky from 'ky';
import type { OpenLibrarySearchResponse } from '@/types/openlibrary';


const api = ky.create({ prefixUrl: 'https://openlibrary.org' });


export type SearchParams = {
title?: string;
author?: string;
subject?: string;
language?: string; // e.g. 'eng'
page?: number; // 1-based
sort?: 'relevance'|'first_publish_year asc'|'first_publish_year desc'|'edition_count desc';
has_fulltext?: boolean;
};


export async function searchBooks(params: SearchParams): Promise<OpenLibrarySearchResponse> {
const { title, author, subject, language, page = 1, sort, has_fulltext } = params;
const search = new URLSearchParams();
if (title) search.set('title', title);
if (author) search.set('author', author);
if (subject) search.set('subject', subject);
if (language) search.set('language', language);
if (sort) search.set('sort', sort);
if (has_fulltext) search.set('has_fulltext', 'true');
search.set('page', String(page));
search.set('limit', '20');


// Required example: https://openlibrary.org/search.json?title={bookTitle}
const url = `search.json?${search.toString()}`;
return api.get(url).json<OpenLibrarySearchResponse>();
}