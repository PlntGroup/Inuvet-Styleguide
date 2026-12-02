# Signatur-Bild-Upload (Cloudflare Worker)

Nimmt Portrait- und Header-Bilder aus dem Signatur-Generator (`pages/Signature-Generator.html`) entgegen, speichert sie im R2-Bucket `inuvet-signatur-bilder` und liefert sie dauerhaft unter `/i/<id>.<ext>` aus.

- `POST /upload` — Bild als Request-Body. Nur von `https://plntgroup.github.io` und `localhost`. Max. 2 MB, JPEG/PNG/GIF/WebP (geprüft über die Datei-Bytes), 10 Uploads pro Minute je IP. Antwort: `{ "url": "…" }`.
- `GET /i/<id>.<ext>` — liefert das Bild, ein Jahr cachebar.

Bilder werden nicht gelöscht, weil verschickte Signaturen sie dauerhaft laden.

## Deploy

Cloudflare-Konto: Account-ID steht in `wrangler.toml`.

```sh
cd workers/signatur-upload
npx wrangler login
npx wrangler r2 bucket create inuvet-signatur-bilder   # nur beim ersten Mal
npx wrangler deploy
```

Adresse: `https://inuvet-signatur-upload.plntgroup.workers.dev` — steht als `UPLOAD_ENDPOINT` in `pages/signature-generator.js`.
