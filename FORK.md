# Hardened local-first fork

This repository is an unofficial fork of [`dsh-teamwork/dsh-teamwork`](https://github.com/dsh-teamwork/dsh-teamwork), based on upstream release `v0.40.8` (commit `64bf6adfeb03284a6ed732da900e91dd084fcc60`). The hardening changes were originally prepared against upstream release `0.40.0`.

It is **not affiliated with or endorsed by Shushuo Ltd**. DSH Teamwork and its whale mark are upstream trademarks; see `NOTICE`. This fork is published from `howl9003/dsh-teamwork` for private/self-hosted use. Before distributing a rebranded package, replace the upstream name, whale artwork and package identity as required by `NOTICE`.

## What changed

### Dependency security fixes

The upstream lockfile at the base commit resolved production packages with 29 advisory records (23 high, 5 moderate, 1 low). This fork updates the affected direct dependencies, transitive overrides and the vendored knowledge editor:

| Package | Upstream | Fork | Reason |
|---|---|---|---|
| `@libp2p/crypto` | 5.0.15 | 5.2.2 | GHSA-rvfr-cqwq-rc4j, pre-auth ASN.1 DER event-loop/OOM DoS; fixed upstream in 5.1.22. `src/secure-channel.ts` has a few narrow type bridges because the pinned Noise 16 / peer-id 5 packages type against libp2p interface 2 while patched crypto uses interface 3; the 21-test secure-channel suite verifies runtime interoperability. |
| `@npmcli/arborist` | 9.9.4 | 10.0.5 | Remove the vulnerable Arborist 9 toolchain |
| `tar` | 8.0.2 (and transitive 7.5.24) | 8.2.0 everywhere | Multiple archive extraction/path traversal/DoS advisories in tar 7.x; also refresh the direct dependency |
| `glob` override | 14.0.2 | 14.0.9 | Ignore-pattern bypass/complexity advisories fixed in 14.0.6 |
| `minimatch` override | 11.0.1 | 11.0.22 | Quadratic compile-time regression and escape mismatch fixed in 11.0.7/11.0.8 |
| `yaml` (vendored knowledge UI) | 2.8.2 | 2.9.1 | Deeply nested YAML stack-overflow advisory fixed in 2.8.3 |

Verification command:

```bash
corepack pnpm install --frozen-lockfile
corepack pnpm audit --prod --json
```

Result after the update: **0 advisories reported** (`info: 0, low: 0, moderate: 0, high: 0, critical: 0`; `pnpm audit --prod` exit code 0).

The relevant packaging, relay, secure-channel, bridge, connector, server and CLI tests pass after the upgrade (136 tests across 13 files on Windows). Some unrelated upstream tests require POSIX symlink/file-mode behavior and fail on Windows without Developer Mode; those failures are present in test paths for Windows-specific ACL semantics and symlink creation.

### Upstream hosted service disconnected

- Plugin default endpoint is now `http://localhost:3800` instead of `https://www.dshteamwork.com`.
- CLI default endpoint is also `http://localhost:3800`; pass `--server` or set `DSH_TEAMWORK_SERVER` for your deployment.
- Both the plugin and CLI `serverAddress` validators explicitly reject `dshteamwork.com` and `www.dshteamwork.com`, including a trailing-dot spelling. A config, saved server choice, or user-entered address cannot accidentally route credentials to the upstream hosted service.
- Sign-in error examples and documentation no longer advertise or link to the hosted service.
- Package metadata points at this fork; documentation carries a prominent unofficial-fork notice.
- No upstream default means no implicit hosted relay, hosted web search, hosted team model, or hosted account call. Remote device/web relay is usable only if your explicitly configured self-hosted server advertises one, and Native DSH Web remains **off by default**.

If you configured an older profile, remove its `apiEndpoint: https://www.dshteamwork.com` and set your own HTTPS or loopback deployment, or omit it to use `http://localhost:3800`.

Example:

```yaml
- id: dsh-teamwork
  config:
    apiEndpoint: https://teamwork.your-domain.example
    autoSync: true
```

### Teamwork approvals under Full access

Knowledge document changes and Teamwork admin changes still show the foreground member the exact change and ask
for **Allow this once / Cancel** in DSH Full access sessions, even though DSH's own approval policy for Full access
is `never`. Only a live foreground member session can approve; subagent sessions remain refused, and scheduled
document writes remain proposals for an editor.

### Security posture notes

- This fork does not add a hosted destination of its own. You must operate or trust the self-hosted Teamwork server you configure.
- Keep **Native DSH Web** disabled unless you accept that the configured server can observe that Web session. The phone-control channel is separate and end-to-end encrypted; enabling Native DSH Web is an explicit owner decision.
- Enable a device PIN.
- Do not install untrusted team plugins or connect untrusted MCP connectors.
- Dependency fixes remove known advisories at the time of this audit; they are not a substitute for a formal security audit. The custom Noise/AES-GCM channel has not been independently audited here.

## License and attribution

Upstream code is Apache-2.0. The original `LICENSE`, `NOTICE`, copyright and third-party attribution files remain in place. Modified files are documented by this fork's git history. See `NOTICE` for trademarks and third-party artwork licenses.
