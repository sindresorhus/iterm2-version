import process from 'node:process';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {extractVersion} from './utilities.js';
import iterm2Version from './index.js';

// GitHub's macOS runners do not have iTerm2 installed, so there is no version to read there.
// Everywhere else this asserts against the terminal actually running the tests.
// eslint-disable-next-line node-test/no-skip-test
test('iterm2Version', {skip: process.env.CI ? 'Not running in iTerm2 on CI' : false}, () => {
	const version = iterm2Version();
	assert.ok(version.length > 0);
	assert.equal(version[0], '3');
});

test('extractVersion - parses iTerm2 response', () => {
	assert.equal(extractVersion('iTerm2 3.5.10'), '3.5.10');
	assert.equal(extractVersion(' iTerm2 3.5.10 '), '3.5.10');
	assert.equal(extractVersion('iTerm2 3.5.0beta1'), '3.5.0');
	assert.equal(extractVersion('iTerm2 3.'), '3.');
});

test('extractVersion - returns undefined for non-iTerm2 responses', () => {
	assert.equal(extractVersion(), undefined);
	assert.equal(extractVersion(undefined), undefined);
	assert.equal(extractVersion(''), undefined);
	assert.equal(extractVersion('random data'), undefined);
	assert.equal(extractVersion('xterm 1.0'), undefined);
});
