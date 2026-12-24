# Basic Usage

## Install

```bash
dsh plugin --profile web add github:howl9003/dsh-teamwork
```

## Configure

Edit `~/.dsh/profiles/web/cordis.patch.yml`:

```yaml
- id: dsh-teamwork
  name: '@dsh-teamwork/dsh-teamwork'
  config:
    apiEndpoint: http://localhost:3800   # fork default; point this at your own server
    autoSync: true
```

## Sign In

Open the DSH web UI, choose **Teamwork** in the left sidebar and sign in from the panel, or run `teamwork dsh login` in a shell on that computer.
