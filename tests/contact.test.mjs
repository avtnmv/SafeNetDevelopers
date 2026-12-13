import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createContactHandler, validateContact } from '../src/lib/contact.ts';
const origin = 'https://safenet-developers.com';
const valid = () => ({
  name: 'Олена',
  phone: '+380671234567',
  country: 'UA',
  email: '',
  message: 'Хочу сайт',
  plan: 'custom',
  website: '',
  requestId: randomUUID(),
});
const request = (data, headers = {}) =>
  new Request(origin + '/api/contact', {
    method: 'POST',
    headers: { origin, 'content-type': 'application/json', ...headers },
    body: JSON.stringify(data),
  });
const setup = (fetcher) =>
  createContactHandler({ origin, token: 'test-secret', chatId: '-123', fetcher });
test('strict validation rejects invalid fields, controls, plans and excessive text', () => {
  assert.ok(validateContact(valid()));
  assert.ok(validateContact({ ...valid(), phone: '+380 (67) 123-45-67' }));
  for (const changes of [
    { name: '' },
    { name: 'a\nb' },
    { phone: '--- ---' },
    { phone: '@x' },
    { phone: '@telegram_user' },
    { country: 'US' },
    { country: 'ZZ' },
    { phone: '+3806712345678' },
    { plan: '__proto__' },
    { email: 'bad' },
    { message: 'x'.repeat(2501) },
    { name: 1 },
    { message: '\u202eevil' },
    { requestId: 'bad' },
  ])
    assert.equal(validateContact({ ...valid(), ...changes }), null);
});
test('rejects foreign origins, malformed JSON and oversized streamed payload without delivery', async () => {
  const handler = setup(() => {
    throw new Error('must not send');
  });
  assert.equal((await handler(request(valid(), { origin: 'https://evil.test' }))).status, 403);
  assert.equal((await handler(request(valid(), { 'content-type': 'text/plain' }))).status, 415);
  assert.equal((await handler(request({ ...valid(), message: 'x'.repeat(17000) }))).status, 413);
  assert.equal(
    (
      await handler(
        new Request(origin, {
          method: 'POST',
          headers: { origin, 'content-type': 'application/json' },
          body: '{',
        }),
      )
    ).status,
    400,
  );
  assert.equal((await handler(request({ ...valid(), website: 'bot.example' }))).status, 200);
});
test('sends plain text to fixed destination once and suppresses concurrent duplicates', async () => {
  let calls = 0;
  let release;
  const handler = setup(async (url, init) => {
    calls++;
    assert.equal(url, 'https://api.telegram.org/bottest-secret/sendMessage');
    const body = JSON.parse(init.body);
    assert.equal(body.chat_id, '-123');
    assert.equal(body.parse_mode, undefined);
    assert.ok(body.text.includes('<b>literal</b>'));
    assert.ok(body.text.length < 4096);
    await new Promise((resolve) => {
      release = resolve;
    });
    return Response.json({ ok: true });
  });
  const data = { ...valid(), message: '<b>literal</b>' };
  const pending = handler(request(data));
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal((await handler(request(data))).status, 409);
  release();
  assert.equal((await pending).status, 200);
  assert.equal((await handler(request(data))).status, 200);
  assert.equal(calls, 1);
});
test('limits submissions per IP and expires window', async () => {
  let time = 1000;
  const handler = createContactHandler({
    origin,
    token: 'x',
    chatId: '-1',
    now: () => time,
    fetcher: async () => Response.json({ ok: true }),
  });
  for (let i = 0; i < 3; i++) assert.equal((await handler(request(valid()))).status, 200);
  const denied = await handler(request(valid()));
  assert.equal(denied.status, 429);
  assert.equal(denied.headers.get('retry-after'), '900');
  time += 900001;
  assert.equal((await handler(request(valid()))).status, 200);
});
test('upstream errors never expose token or incorrectly report success', async () => {
  const handler = setup(async () =>
    Response.json({ ok: false, description: 'test-secret' }, { status: 403 }),
  );
  const response = await handler(request(valid()));
  assert.equal(response.status, 502);
  assert.ok(!(await response.text()).includes('test-secret'));
  const missing = createContactHandler({ origin });
  assert.equal((await missing(request(valid()))).status, 503);
});

test('branding inquiries preserve the brief and are labeled as a service', async () => {
  const payload = {
    ...valid(),
    plan: 'branding',
    message: 'Брендинг · Новий бренд\nПотрібні неймінг та айдентика.',
  };
  assert.ok(validateContact(payload));
  const handler = setup(async (_url, init) => {
    const body = JSON.parse(init.body);
    assert.ok(body.text.includes('Послуга / формат: Брендинг'));
    assert.ok(body.text.includes(payload.message));
    assert.ok(!body.text.includes('Тариф:'));
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  });
  assert.equal((await handler(request(payload))).status, 200);
});

test('general service choices are validated and delivered with their service label', async () => {
  for (const plan of ['sites', 'development', 'security', 'content', 'graphic', 'branding']) {
    assert.ok(validateContact({ ...valid(), plan }));
  }
  assert.equal(validateContact({ ...valid(), plan: 'unknown-service' }), null);
  let delivered;
  const handler = setup(async (_url, init) => {
    delivered = JSON.parse(init.body).text;
    return Response.json({ ok: true });
  });
  assert.equal((await handler(request({ ...valid(), plan: 'branding' }))).status, 200);
  assert.match(delivered, /Послуга \/ формат: Брендинг/);
});

test('graphic design form choices are accepted and delivered with the selected task', async () => {
  for (const plan of [
    'graphic-social',
    'graphic-ads',
    'graphic-slides',
    'graphic-covers',
    'graphic-products',
    'graphic-print',
    'graphic-help',
  ]) {
    assert.ok(validateContact({ ...valid(), plan }), plan);
  }
  let delivered;
  const handler = setup(async (_url, init) => {
    delivered = JSON.parse(init.body).text;
    return Response.json({ ok: true });
  });
  assert.equal((await handler(request({ ...valid(), plan: 'graphic-slides' }))).status, 200);
  assert.match(delivered, /Послуга \/ формат: Презентація/);
  assert.equal(validateContact({ ...valid(), plan: 'graphic-unknown' }), null);
});

test('new website formats are accepted and delivered with the qualification details', async () => {
  for (const plan of ['start', 'business', 'corporate', 'commerce', 'brand-site']) {
    const data = {
      ...valid(),
      plan,
      message: 'Бюджет: $1 500–3 000\nЗадача: Заявки\nФункції та обсяг: CRM',
    };
    assert.ok(validateContact(data));
    let sent;
    const handler = setup(async (_url, init) => {
      sent = JSON.parse(init.body).text;
      return Response.json({ ok: true });
    });
    assert.equal((await handler(request(data))).status, 200);
    assert.ok(sent.includes(data.message));
    assert.ok(sent.includes('Послуга / формат:'));
  }
});

test('content production requests deliver the selected task without accepting unknown options', async () => {
  for (const plan of [
    'content-strategy',
    'content-scripts',
    'content-editing',
    'content-ads',
    'content-repurpose',
    'content-ai',
    'content-monthly',
    'content-help',
  ])
    assert.ok(validateContact({ ...valid(), plan }), plan);
  assert.equal(validateContact({ ...valid(), plan: 'content-unknown' }), null);
  let delivered;
  const handler = setup(async (_url, init) => {
    delivered = JSON.parse(init.body).text;
    return Response.json({ ok: true });
  });
  const payload = { ...valid(), plan: 'content-monthly', message: 'Серія Reels для бренду' };
  assert.equal((await handler(request(payload))).status, 200);
  assert.match(delivered, /Послуга \/ формат: Контент на місяць/);
  assert.ok(delivered.includes(payload.message));
  assert.match(delivered, /Джерело: Контент-продакшн/);
});

test('graphic inquiries require one valid contact and keep phone mandatory elsewhere', () => {
  const graphic = { ...valid(), plan: 'graphic-help', phone: '', email: '' };
  assert.equal(validateContact(graphic), null);
  assert.ok(validateContact({ ...graphic, email: 'design@example.com' }));
  assert.ok(validateContact({ ...graphic, phone: '+380671234567' }));
  assert.equal(validateContact({ ...graphic, email: 'bad' }), null);
  assert.equal(validateContact({ ...graphic, email: 'design@example.com', phone: 'bad' }), null);
  assert.equal(validateContact({ ...valid(), phone: '', email: 'design@example.com' }), null);
});

test('email-only graphic inquiry delivers email through existing handler', async () => {
  let delivered;
  const handler = setup(async (_url, init) => {
    delivered = JSON.parse(init.body).text;
    return Response.json({ ok: true });
  });
  const data = { ...valid(), plan: 'graphic-help', phone: '', email: 'design@example.com' };
  assert.equal((await handler(request(data))).status, 200);
  assert.match(delivered, /Email: design@example.com/);
  assert.match(delivered, /Телефон: Не вказано/);
});

test('production accepts email-only inquiries and preserves material links and source', async () => {
  const payload = {
    ...valid(),
    plan: 'content-scripts',
    phone: '',
    email: 'video@example.com',
    message: 'Сценарій\nМатеріали: https://example.com/brief',
  };
  assert.equal(validateContact({ ...payload, email: '' }), null);
  assert.equal(validateContact({ ...payload, email: 'invalid' }), null);
  assert.equal(validateContact({ ...payload, phone: 'invalid' }), null);
  let delivered;
  const handler = setup(async (_url, init) => {
    delivered = JSON.parse(init.body).text;
    return Response.json({ ok: true });
  });
  assert.equal((await handler(request(payload))).status, 200);
  assert.match(delivered, /Джерело: Контент-продакшн/);
  assert.match(delivered, /Email: video@example.com/);
  assert.ok(delivered.includes(payload.message));
});
