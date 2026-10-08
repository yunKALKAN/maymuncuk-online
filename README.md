# Maymuncuk.online

KOBİ’ler için konuşarak kullanılan işletim sistemi giriş kapısı.

Operatör: **Çiko** — Konuş → Anla → İşlemi aç.

Kurumsal: © 2026 Speak and Go Ltd. All rights reserved.

## Sunucuya kur (mios-core)

```bash
git clone git@github.com:yunKALKAN/maymuncuk-online.git /opt/maymuncuk
cd /opt/maymuncuk
bash deploy/install-mios-core.sh
```

Kaynak `/root/maymuncuk.tgz` olarak da bırakılabilir; script onu da kabul eder.

Kurulum sonrası:

```bash
certbot --nginx -d maymuncuk.online -d www.maymuncuk.online
systemctl status maymuncuk
```

## Yerel geliştirme

```bash
npm ci
npm run dev
```

## Notlar

- E-posta + parola bu repoda açıktır.
- Google / X, Grok auth broker kimliği olmadan çalışmaz.
- `PANEL_HANDOFF_URL` boşken SpeakAndGoPanel’e sahte yönlendirme yoktur.
- Çiko model katmanı için `XAI_API_KEY` opsiyoneldir.

## HAKMOTOR handoff

Oturum açmış üye `POST /api/mios/handoff` çağırır. Tenant üyeliği yoksa 403. `MAYMUNCUK_HANDOFF_SECRET` yoksa 503.

Yanıt gövdesi HAKMOTOR sözleşmesidir: `actorId`, `tenantId`, `issuedAt`, `exp`, `nonce`. İmza hem gövdede hem `x-maymuncuk-signature` başlığındadır. HMAC-SHA256, kanonik metin `actorId|tenantId|issuedAt|exp|nonce`. Ömür 15 dakika. Bu başlık konsey yetkisi değildir.
