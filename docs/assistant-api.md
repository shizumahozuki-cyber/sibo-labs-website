# Connecting a live assistant

The Sibo chat works today with prepared answers from `src/data/assistant.ts`. No AI provider is connected.

## To go live

1. Host an endpoint that accepts the request below. It can call any AI provider.
2. Set `ASSISTANT_API_URL`, and `ASSISTANT_API_KEY` if your endpoint needs a bearer token.
3. Set `NEXT_PUBLIC_ASSISTANT_LIVE=1` and rebuild. The label in the chat header changes at the same time.
4. Update the assistant section in the privacy policy, because questions will then leave the browser.

## Contract

The browser posts to `/api/assistant`. The server validates the message, applies a rate limit and forwards:

```json
{
  "message": "What does Sibo Labs do?",
  "history": [{ "role": "user", "text": "…" }],
  "approvedContent": [{ "question": "…", "answer": "…" }]
}
```

Your endpoint answers `200` with:

```json
{ "reply": "Plain text answer" }
```

Your endpoint must answer only from `approvedContent` and say it does not know otherwise.
If it fails or times out after 20 seconds, the chat falls back to the prepared answers.

| Status from `/api/assistant` | Meaning |
| --- | --- |
| 501 | `ASSISTANT_API_URL` is not set |
| 400 | Invalid message |
| 429 | Too many messages from one visitor |
| 502 | Your endpoint failed |
