import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const baseUrl = process.env.LEARN_SMOKE_BASE_URL ?? 'http://127.0.0.1:3000';
const protocolSource = readFileSync('src/lib/protocol-course.ts', 'utf8');
const lessonSlugs = [...protocolSource.matchAll(/slug:\s*'([^']+)'/g)].map((match) => match[1]);

async function request(path) {
  return fetch(new URL(path, baseUrl), { redirect: 'manual' });
}

test('learning hub and course overview render', async () => {
  for (const path of ['/learn', '/learn/courses/software-protocols', '/learn/essential-glossary']) {
    const response = await request(path);
    assert.equal(response.status, 200, `${path} should render`);
    assert.match(response.headers.get('content-type') ?? '', /text\/html/);
  }
});

test('all protocol lesson routes render', async () => {
  assert.equal(lessonSlugs.length, 12, 'the course should retain its twelve lesson identifiers');
  for (const slug of lessonSlugs) {
    const path = `/learn/courses/software-protocols/${slug}`;
    const response = await request(path);
    assert.equal(response.status, 200, `${path} should render`);
  }
});

test('legacy learning URLs permanently redirect to canonical destinations', async () => {
  const redirects = [
    ['/knowledge', '/learn'],
    ['/knowledge/protocols', '/learn/courses/software-protocols'],
    ['/knowledge/essential-glossary', '/learn/essential-glossary'],
    [
      '/knowledge/protocols-01-follow-a-request',
      '/learn/courses/software-protocols/protocols-01-follow-a-request',
    ],
  ];

  for (const [source, destination] of redirects) {
    const response = await request(source);
    assert.ok([301, 308].includes(response.status), `${source} should permanently redirect`);
    assert.equal(new URL(response.headers.get('location'), baseUrl).pathname, destination);
  }
});
