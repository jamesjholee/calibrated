# Changesets

Every change that affects a published package needs a changeset.

```bash
pnpm changeset
```

Pick the packages that changed, choose patch, minor or major, and write one line describing
the change for the changelog. Commit the generated file with your change.

When changesets reach `main`, the release workflow opens a "Version Packages" pull request.
Merging that pull request publishes the new versions to npm.
