# rolldown SOURCEMAP_BROKEN reproduction

Reproduces the `SOURCEMAP_BROKEN` warning being escalated to an error via `failOnWarn`.

## The issue

When a plugin's `transform` hook returns code **without** providing a `map` property,
rolldown emits `SOURCEMAP_BROKEN` (added in v1.1.0, PR #9600 / #9601).

If the bundler config escalates warns to errors (e.g. `onLog` calling `handler("error", log)`),
this becomes a hard build failure.

## To reproduce

```bash
pnpm install
pnpm build
```

Expected: build fails with:

```
[plugin test-plugin] SOURCEMAP_BROKEN Sourcemap is likely to be incorrect: a plugin (test-plugin) ...
```

## Workaround

Plugins can explicitly return `map: null` from their `transform` hook:

```js
return { code: newCode, map: null };
```

Test it:

```bash
pnpm build:workaround
```

## Real-world trigger

In `tsdown` with `dts: true`, the internal `rolldown-plugin-dts:fake-js` plugin triggers
the same warning when `sourcemap: true` is set, because it transforms files without
generating a sourcemap.
