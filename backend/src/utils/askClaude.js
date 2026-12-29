// the only place that talks to the Claude API (server side only)
const AppError = require('./AppError');

async function askClaude(system, messages) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) throw new AppError(503, 'AI_NOT_CONFIGURED', 'The AI key is not set on the server');

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || 'claude-haiku-5-5',
      max_tokens: 800,
      system,
      messages,
    }),
    signal: AbortSignal.timeout(20000),
  }).catch(() => null);

  if (!res || !res.ok) throw new AppError(502, 'AI_ERROR', 'The AI did not answer, try again');
  const data = await res.json();
  return data.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
}

module.exports = askClaude;
