# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- `.gitattributes` to enforce LF line endings across the repository.
- `CODEOWNERS` to route review requests to `@epicscrum/maintainers`.
- `CHANGELOG.md` to track notable changes going forward.
- Self-referencing `./package.json` export and npm provenance publishing.
- Expanded `README.md` covering installation, peer dependencies, and the full API surface.

## [1.0.1] - Explicit ESM `.js` extensions and dist smoke check

### Fixed

- Added explicit `.js` extensions to internal ESM imports so the published package resolves correctly under Node's ESM loader.
- Added a `smoke` script that imports the built ESM output to catch packaging regressions before publish.
