import assert from 'node:assert/strict';
import {cleanRichContent,videoEmbed} from '../src/lib/rich-content.ts';
const safe=cleanRichContent('<p style="position:fixed" onclick="alert(1)">Hello<script>alert(1)</script><a href="javascript:alert(1)">link</a><img src="x" onerror="alert(1)"></p><iframe src="https://evil.example/embed"></iframe>');
assert.ok(safe.includes('Hello'));assert.ok(!safe.includes('script'));assert.ok(!safe.includes('onclick'));assert.ok(!safe.includes('onerror'));assert.ok(!safe.includes('javascript:'));assert.ok(!safe.includes('position:fixed'));assert.ok(!safe.includes('evil.example'));
assert.equal(videoEmbed('https://www.youtube.com/watch?v=abcdefghijk'),'https://www.youtube-nocookie.com/embed/abcdefghijk');assert.equal(videoEmbed('https://youtube.com.evil.example/watch?v=abcdefghijk'),null);assert.equal(videoEmbed('javascript:alert(1)'),null);
console.log('Rich content sanitisation tests passed.');
