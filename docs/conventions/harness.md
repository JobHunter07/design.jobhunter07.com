# The completion gate

`npm run check:harness` is the only definition of "done":

```
check:docs -> check:structure -> tsc --noEmit -> eslint -> build-storybook
```

- `check:docs` fails when `AGENTS.md`, `README.md` or a file under `docs/`
  points at a local path that does not exist.
- `check:structure` fails on `temp_`, `_new`, `_old`, `_backup`, `_fix` or
  `.bak` files outside ignored directories.
- Both are plain Python with no dependencies, so they run anywhere.

When a rule is added, add the check that enforces it and say in the commit what
the check would have caught.
