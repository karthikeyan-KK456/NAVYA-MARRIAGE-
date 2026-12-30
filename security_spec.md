# Security Specification — Wedding Guestbook Wishes Wall

## 1. Data Invariants
- `/wishes/{wishId}` documents contain NO PII (`email`, `phone`, `address`).
- Every `wishId` must match `^[a-zA-Z0-9_\-]+$` and be at most 128 characters.
- Only verified signed-in Google users (`request.auth != null && request.auth.token.email_verified == true`) can create a wish.
- `authorUid` MUST strictly equal `request.auth.uid` on create.
- `isPublic` MUST be boolean `true` on create, and `allow list` explicitly checks `resource.data.isPublic == true`.
- `createdAt` MUST strictly equal server `request.time`.
- `authorName` length is 2..60; `message` length is 5..500.
- `relationship` and `blessingCategory` must belong to strict enums matching `firebase-blueprint.json`.
- Updates to `/wishes/{wishId}` are denied (immutable notes; delete and re-post if needed).
- Only the wish author or host admin (`karthikeyandhandapani10@gmail.com` with `email_verified == true` or `/admins/{uid}`) may delete a wish.
- `/admins/{adminId}` denies all client reads and writes.

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated create wish.
2. Create wish with `email_verified: false`.
3. Identity spoofing: `authorUid: "someone-else"` != `request.auth.uid`.
4. Shadow field injection: extra `isAdmin: true` or `verified: true`.
5. PII injection: extra `email` or `phone` field.
6. Client-forged timestamp: `createdAt: "2020-01-01T00:00:00Z"` != `request.time`.
7. Oversized `message` (> 500 chars) or oversized `authorName` (> 60 chars).
8. Empty or short `message` (< 5 chars) or wrong type (`message: 12345`).
9. Invalid `relationship` or `blessingCategory` outside enum allowlist.
10. Private wish poisoning: `isPublic: false` on create.
11. Unauthorized `update` attempt on any existing wish (even by author).
12. Unauthorized `delete` attempt by a different authenticated user, or unauthenticated `delete`, or poisoned `wishId` containing spaces/special chars/`>128` chars.
