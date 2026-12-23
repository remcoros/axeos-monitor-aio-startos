# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **`upstreamRepo` names AxeOS (ESP-Miner), not any of the three images.** There is no single upstream project for this composition; AxeOS is what the package exists to monitor and what its versioned assets track. Don't repoint it at Grafana.
- **Supporting a new AxeOS release takes four edits, not one.** Add the `assets/json-exporter/config-<v>.yml` and `assets/grafana/dashboards/axeos-<v>.json` pair, extend the `StoreShape` union in `startos/fileModels/store.json.ts`, and add the option to the `axeosVersion` select in `startos/actions/config.ts` — miss one and the selection silently falls through to the default.
- **Don't move `store.json` out of `prometheus:etc/prometheus/` without a migration** — existing installs would lose their version selection.
- **Don't add `GF_AUTH_ANONYMOUS_*`** without deciding that the Prometheus interface should be open too — Grafana's login is the only access control the package has.
