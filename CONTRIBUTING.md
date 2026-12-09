# Contributing

## Branches

`main` is always releasable. Changes go through a branch and a pull request, never
straight to `main`.

1. Branch from an up-to-date `main`. Name the branch after the kind of change, using
   the Conventional Commits type:
   - `feat/calendar-range`
   - `fix/select-value-slot`
   - `docs/theme-guide`
   - `test/command-item`
   - `ci/pr-checks`
   - `chore/deps`
2. Commit with [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)
   messages, for example `fix(select): render SelectValue's default slot`.
3. Push and open a pull request. CI runs format check, lint, typecheck, all tests
   with coverage, and both builds.
4. Squash-merge once CI passes. The PR title becomes the commit on `main`, so it
   should be a Conventional Commit too. Delete the branch afterwards.

Keep branches short-lived: one change per branch, merged within days. If `main` has
moved on, rebase the branch onto it.

## Releases

A release is a pull request like any other change, followed by a tag:

1. On a `release/vX.Y.Z` branch, bump the version without tagging
   (`npm version patch|minor|major --no-git-tag-version`) and move the Unreleased
   CHANGELOG entries under the new version. Open a PR titled
   `chore(release): vX.Y.Z` and squash-merge it.
2. Tag the merge commit on `main` and push the tag:
   `git switch main && git pull && git tag vX.Y.Z && git push origin vX.Y.Z`.

The tag stages the release on npm through the "Publish to npm" workflow, and a
maintainer approves it there. Every push to `main` also redeploys the playground to
GitHub Pages.

## Development

See the Development section of the [README](README.md) for setup and scripts.
