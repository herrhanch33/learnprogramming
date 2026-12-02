# Learning hub sync: what the server needs

The learning hub (`herrhanch33.github.io/learnprogramming/`) syncs progress through the same sync server as the German app, under its own path prefix:

```
https://amsong-sync.tail4c443c.ts.net/hub
```

Until `/hub` exists, the app still works. Logging in just shows "couldn't reach the sync server, use backup files", and progress stays on the device (plus manual backup files from the Me tab).

## What to add on the VM

Add a third namespace, `hub`, that behaves exactly like the German app's namespace. Accounts and progress live in their own store: a German account name does not need to exist here, and the same name can be used in both.

| Method | Path | Body / headers | Responses |
|---|---|---|---|
| POST | `/hub/v1/signup` | `{"name":"Chang","pin":"1234"}` | `201 {"code","name"}` · `400` bad input · `409` name taken · `429` too many tries |
| POST | `/hub/v1/login` | `{"name","pin"}` | `200 {"code","name"}` · `401` wrong PIN · `404` no such account · `429` |
| GET | `/hub/v1/p/{code}` | | `200` JSON + `ETag` · `404` nothing saved yet |
| PUT | `/hub/v1/p/{code}` | JSON body, plus `If-Match: <etag>`, or `If-None-Match: *` for the first save | `204` saved (new `ETag`) · `412` someone else saved first |

Rules the app relies on:

- **Name** is 2 to 10 characters, no `<` or `>`. **PIN** is 4 to 6 digits. Hash the PIN; rate-limit login per name and per IP (the app shows a "too many tries" message on `429`).
- **code** is an opaque, hard-to-guess id (the German app's format is fine). The app stores it and uses only it after login.
- **ETag** must change on every successful PUT. On `412` the app re-reads, merges, and tries again (up to 3 times).
- **CORS**: allow origin `https://herrhanch33.github.io`, methods `GET, PUT, POST, OPTIONS`, request headers `Content-Type, If-Match, If-None-Match`, and expose `ETag`.
- **Size**: a body is normally under 100 KB. A 512 KB limit is plenty.

## Body the app sends

```json
{
  "v": 1, "app": "learnhub", "at": 1764633600000,
  "s": { "...": "progress fields (cards, lessons done, XP, streak, skill check, settings)" },
  "pub": { "name": "Chang", "xp": 320, "lv": 4, "streak": 6, "lessons": 12 }
}
```

The server can treat `s` as an opaque blob. `pub` is safe to show elsewhere (for example a future family leaderboard like the German app's).

## How to test it

```bash
B=https://amsong-sync.tail4c443c.ts.net/hub
curl -s -XPOST $B/v1/signup -H 'Content-Type: application/json' -d '{"name":"test1","pin":"1234"}'
# → {"code":"…","name":"test1"}
curl -si $B/v1/p/<code>                                   # 404 the first time
curl -si -XPUT $B/v1/p/<code> -H 'If-None-Match: *' -H 'Content-Type: application/json' -d '{"v":1,"app":"learnhub","at":1,"s":{}}'   # 204 + ETag
```

Then in the app: Me tab → Sync → log in with the same name and PIN on two devices and finish a lesson on one. The other picks it up the next time it opens.
