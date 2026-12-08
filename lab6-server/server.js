'use strict';
// Лабораторна робота №6 — Хрептик Максим, КБ-102, варіант 25
// Фреймворк: hapi; додаткове поле: phone (необов'язкове; лише +, цифри, пробіли, (, ), -)

const Hapi = require('@hapi/hapi');
const Inert = require('@hapi/inert');
const path = require('node:path');
const { mkdir, appendFile } = require('node:fs/promises');
const { randomUUID } = require('node:crypto');

const HOST = '0.0.0.0';
const PORT = 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'feedback.jsonl');

const LIMITS = { name: 100, email: 254, subject: 150, message: 2000, phone: 30 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d\s()-]+$/;

// Повертає текст помилки або null, якщо дані коректні
function validate(body) {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return 'Request body must be a JSON object.';
  }
  const { name, email, subject, message, phone } = body;

  for (const [field, value] of Object.entries({ name, email, subject, message })) {
    if (typeof value !== 'string') return `Field "${field}" must be a string.`;
    if (value.trim() === '') return `Field "${field}" is required.`;
    if (value.trim().length > LIMITS[field]) {
      return `Field "${field}" must be at most ${LIMITS[field]} characters.`;
    }
  }
  if (!EMAIL_RE.test(email.trim())) return 'A valid email address is required.';

  // phone — необов'язкове поле
  if (phone !== undefined && phone !== null) {
    if (typeof phone !== 'string') return 'Field "phone" must be a string.';
    const p = phone.trim();
    if (p.length > LIMITS.phone) return `Field "phone" must be at most ${LIMITS.phone} characters.`;
    if (p !== '' && !PHONE_RE.test(p)) {
      return 'Phone may contain only +, digits, spaces, (, ) and -.';
    }
  }
  return null;
}

async function start() {
  const server = Hapi.server({
    host: HOST,
    port: PORT,
    routes: { files: { relativeTo: PUBLIC_DIR } }
  });

  await server.register(Inert);

  // Статичні файли з public/ (засобами @hapi/inert)
  server.route({
    method: 'GET',
    path: '/{param*}',
    handler: {
      directory: { path: '.', index: ['index.html'], redirectToSlash: true }
    }
  });

  // Прийом звернень
  server.route({
    method: 'POST',
    path: '/api/contact',
    options: {
      payload: {
        parse: true,
        allow: 'application/json',
        maxBytes: 10 * 1024, // ~10 КБ
        failAction: (request, h, err) => {
          if (err.output && err.output.statusCode === 413) {
            return h.response({ ok: false, error: 'Request body is too large.' }).code(413).takeover();
          }
          return h.response({ ok: false, error: 'Invalid JSON body.' }).code(400).takeover();
        }
      }
    },
    handler: async (request, h) => {
      const error = validate(request.payload);
      if (error) return h.response({ ok: false, error }).code(400);

      const { name, email, subject, message, phone } = request.payload;
      const record = {
        id: randomUUID(),
        createdAt: new Date().toISOString(),
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
        phone: typeof phone === 'string' ? phone.trim() : ''
      };

      try {
        await mkdir(DATA_DIR, { recursive: true });
        await appendFile(DATA_FILE, JSON.stringify(record) + '\n', 'utf8');
      } catch (err) {
        console.error('Failed to save feedback:', err);
        return h.response({ ok: false, error: 'Internal server error.' }).code(500);
      }

      return h.response({ ok: true, message: 'Feedback saved locally.', id: record.id }).code(201);
    }
  });

  await server.start();
  console.log(`Server running at http://localhost:${PORT} (listening on ${HOST}:${PORT})`);
}

process.on('unhandledRejection', err => {
  console.error(err);
  process.exit(1);
});

start();
