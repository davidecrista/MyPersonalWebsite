# Landing EASM su calidonlab.cloud

Il contenuto sta in `src/components/LandingEasm.astro`, lo stesso che usa `davidecristanelli.eu/easm/`: una modifica aggiorna entrambi i siti.

```bash
npm run dev:easm     # anteprima
npm run build:easm   # genera il sito in dist-easm/
```

GitHub Actions (`.github/workflows/easm.yml`) genera il sito e lo copia sul VPS con rsync via SSH. Sul VPS un container nginx serve i file in sola lettura.

## Preparare il VPS (una volta)

### 1. Cartella, utente e container

Lancia i comandi come root. L'utente `easm-deploy` non ha password e non appartiene al gruppo `docker`.

```bash
apt install -y rsync
adduser --disabled-password --gecos "" easm-deploy
mkdir -p /srv/easm/site
chown easm-deploy: /srv/easm/site
```

Copia `easm/server/compose.yml` e `easm/server/nginx.conf` in `/srv/easm/`, poi:

```bash
cd /srv/easm && docker compose up -d
```

Il container risponde solo su `127.0.0.1:8088`. Per pubblicarlo su Internet con HTTPS serve un reverse proxy (Traefik, Caddy o altro) che inoltri `calidonlab.cloud` e `www.calidonlab.cloud`. La configurazione dipende da quello che gira già sul VPS.

Se cambi `nginx.conf`, copialo di nuovo sul VPS e lancia `docker compose up -d --force-recreate`: la pubblicazione automatica aggiorna solo le pagine.

### 2. Chiave per la pubblicazione

Sul tuo computer crea una chiave nuova, da usare solo qui:

```bash
ssh-keygen -t ed25519 -N "" -C easm-deploy -f easm-deploy
```

Sul VPS aggiungi la parte pubblica (`easm-deploy.pub`) a `/home/easm-deploy/.ssh/authorized_keys`, su una riga sola e preceduta da questa limitazione:

```
command="/usr/bin/rrsync -wo /srv/easm/site",restrict ssh-ed25519 AAAA... easm-deploy
```

```bash
chown -R easm-deploy: /home/easm-deploy/.ssh
chmod 700 /home/easm-deploy/.ssh
chmod 600 /home/easm-deploy/.ssh/authorized_keys
```

Chi avesse la chiave potrebbe solo scrivere in `/srv/easm/site`, senza aprire una shell.

### 3. GitHub

In **Settings > Secrets and variables > Actions**:

| Tipo | Nome | Valore |
|---|---|---|
| Secret | `EASM_SSH_KEY` | il contenuto del file privato `easm-deploy` |
| Variable | `EASM_SSH_KNOWN_HOSTS` | la chiave del server (vedi sotto) |
| Variable | `EASM_SSH_HOST` | indirizzo IP del VPS |
| Variable (facoltativa) | `EASM_SSH_USER` | predefinito `easm-deploy` |
| Variable (facoltativa) | `EASM_SSH_PORT` | predefinita `22` |

Per `EASM_SSH_KNOWN_HOSTS` lancia questo comando sul VPS, con l'IP al posto di `IP`:

```bash
echo "IP $(cut -d' ' -f1,2 /etc/ssh/ssh_host_ed25519_key.pub)"
```

Se la porta SSH non è la 22, la riga deve cominciare con `[IP]:PORTA`.

Finché `EASM_SSH_HOST` non esiste, GitHub salta la pubblicazione. Alla fine avviala da **Actions > Pubblica landing EASM sul VPS > Run workflow**.
