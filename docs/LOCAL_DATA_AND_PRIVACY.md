# Local browser data and privacy

The current application stores user ratings, reviews, and watchlist information in the browser's local storage.

## What this means
- Data belongs to the current browser profile, not a shared account.
- The same user will not automatically see these entries on another device or browser.
- Clearing site data or browser storage can remove saved entries.
- Other people using the same browser profile may be able to see locally stored content.

## User-facing wording
Describe these features as local saves, not cloud synchronization or account-backed history. Do not promise backup, cross-device sync, or server-side moderation until those capabilities exist.

## Future backend migration
If accounts or cloud sync are introduced, define ownership rules, deletion behavior, export options, moderation, and database access policies before collecting user-generated content.

## Browser storage resilience

Treat local storage as best-effort persistence, not permanent archival storage. Handle unavailable storage and quota errors without breaking catalog browsing. Validate parsed values before rendering them, and provide a safe fallback when stored data is malformed or from an older application version.

When changing the saved-data shape, define a migration or reset strategy so older browser entries do not cause runtime errors.