import DOMPurify from 'isomorphic-dompurify';


export function sanitizeHtml(input?: string) {
if (!input) return '';
return DOMPurify.sanitize(input, {
ALLOWED_TAGS: [
'p','br','strong','em','ul','ol','li','img','h2','h3','blockquote','a','span','code','pre'
],
ALLOWED_ATTR: ['href','src','alt','title','rel','target'],
FORBID_ATTR: ['onerror','onclick','style'],
});
}