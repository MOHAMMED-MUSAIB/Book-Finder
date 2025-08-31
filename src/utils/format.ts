export function coverUrl(coverId?: number, size: 'S'|'M'|'L' = 'M') {
return coverId ? `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg` :
`https://placehold.co/300x450?text=No+Cover`;
}


export function workKeyToId(key: string) { return key.replace('/works/', ''); }