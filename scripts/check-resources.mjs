import assert from 'node:assert/strict';
import { youtubeSource, postVideos } from '../src/content/post-media.ts';
const id = '55pTFVoclvE';
for (const url of ['https://youtu.be/' + id + '?si=shared', 'https://www.youtube.com/watch?v=' + id + '&t=30', 'https://m.youtube.com/shorts/' + id, 'https://www.youtube-nocookie.com/embed/' + id]) {
  assert.equal(youtubeSource(url)?.id, id);
}
for (const url of ['javascript:alert(1)', 'http://youtu.be/' + id, 'https://youtube.com.evil.test/watch?v=' + id,
  'https://youtube.com@evil.test/watch?v=' + id, 'https://user@youtu.be/' + id, 'https://youtu.be:444/' + id,
  'https://youtube.com/playlist?list=' + id, 'https://youtu.be/invalid', undefined]) assert.equal(youtubeSource(url), null);
const link = url => ({ type: 'link', fields: { url }, children: [] });
const body = { root: { children: [{ type: 'paragraph', children: [link('https://youtu.be/' + id), link('https://www.youtube.com/watch?v=' + id)] },
  { type: 'text', text: 'https://youtu.be/55pTFVoclvE' }, link('https://evil.test/watch?v=' + id)] } };
assert.equal(postVideos(body).length, 1);
assert.equal(postVideos(body)[0].embed, 'https://www.youtube-nocookie.com/embed/' + id);
assert.deepEqual(postVideos(null), []);
assert.deepEqual(postVideos({ root: { children: [{ type: 'paragraph', text: 'https://youtu.be/' + id }] } }), []);
console.log(JSON.stringify({ result: 'PASS', scope: 'Video source parsing, HTTPS/hostname/credential validation, nested links, duplicates and missing content; no database writes' }));
