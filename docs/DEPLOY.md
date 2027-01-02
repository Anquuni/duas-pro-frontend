# Server und Deployment

Das neue Frontend läuft als Docker-Container auf einem eigenen kleinen Server bei Hetzner (Projekt „duas.pro“), davor Caddy für HTTPS. Der Server speichert nichts Wichtiges und lässt sich jederzeit neu aufsetzen. Ein Push auf `main` prüft, baut das Image und spielt es ein (`.github/workflows/web.yml`). Die alte Seite läuft bis zum Umschalten weiter bei Vercel.

## 1. Server anlegen (User)

1. Hetzner Cloud, Projekt „duas.pro“. **Firewall** anlegen: eingehend TCP 22, 80, 443 und UDP 443.
2. **Server** anlegen: Standort Nürnberg oder Falkenstein, **Ubuntu 24.04**, kleinster Shared-Server mit **x86**, IPv4 und IPv6 an, Firewall zuweisen, keine Backups.
3. Unter **Cloud config** den ganzen Inhalt von `deploy/cloud-init.yml` einfügen, unverändert.
4. Die IPv4-Adresse weitergeben.

## 2. Einrichten

- `/opt/duaspro/app.env`: die vier `NUXT_PUBLIC_…`-Werte aus `web/.env`, ohne Anführungszeichen, Rechte 600
- GitHub → Environment `production`: Secrets `DEPLOY_SSH_KEY` und `DEPLOY_KNOWN_HOSTS` (`ssh-keyscan -t ed25519 <IP>`)
- Repository-Variable `DEPLOY_HOST` = IP, danach den Workflow „Web“ starten. Die Seite antwortet dann unter `http://<IP>/de`

Zugang vom Mac: `ssh -i ~/.ssh/duaspro_ed25519 deploy@<IP>`

## 3. Umschalten

Nameserver der Domain liegen bei Strato. Vorher prüfen: `umzug-nuxt.md`, Abschnitt „Darf beim Umschalten nicht kaputtgehen“.

1. Einen Tag vorher, falls möglich, die Gültigkeit (TTL) der DNS-Einträge senken.
2. Bei Strato: `www` statt CNAME auf Vercel als A-Eintrag auf die IPv4 (AAAA auf die IPv6), `duas.pro` ebenso. **MX- und TXT-Einträge nicht anfassen.**
3. Variablen `WEB_DOMAIN=www.duas.pro` und `REDIRECT_DOMAIN=duas.pro` anlegen, Workflow starten. Caddy holt die Zertifikate; bis dahin kann die Seite einige Minuten eine Warnung zeigen.
4. Zurück geht es, indem die alten DNS-Einträge wieder gesetzt werden. Vercel deshalb erst nach ein paar Wochen abschalten.
