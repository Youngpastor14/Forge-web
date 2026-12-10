# Firestore Security Specification — Insights Likes & Comments

## 1. Data Invariants
1. Zero PII is persisted in Firestore (`email`, `phone`, `address` are strictly forbidden across all rules).
2. `insightComments/{commentId}` documents are immutable once created (`update` and `delete` are denied for all visitors).
3. `insightLikes/{likeId}` enforces composite key discipline: `likeId` MUST strictly match `^{articleId}__[a-zA-Z0-9\-]{8,64}$`, preventing arbitrary key poisoning or spoofing.
4. `articleId` MUST strictly match `^[a-z0-9\-]+$` (2..100 characters).
5. Client timestamps are rejected: `createdAt == request.time` is enforced on all creations.
6. Every document ID path variable is bounded and validated via `isValidId()` (`1..128` chars, `^[a-zA-Z0-9_\-]+$`).
7. Exact schema allowlisting via `hasAll([...]) && hasOnly([...])` blocks all shadow/injected fields.

## 2. Adversarial Payloads Blocked
- **Shadow field injection**: `{ articleId: 'the-trust-deficit', authorName: 'Ada', authorRole: 'Founder', body: 'Sharp insight.', createdAt: serverTimestamp(), isAdmin: true }` -> Rejected by `hasOnly(...)`.
- **Oversized DoW string**: `{ body: <1500 chars> }` or `id` of 200+ chars -> Rejected by `.size()` bounds and `isValidId()`.
- **Timestamp backdating**: `{ createdAt: Timestamp.fromMillis(1000) }` -> Rejected by `data.createdAt == request.time`.
- **Key mismatch in Likes**: Creating `/insightLikes/fake-key` with `{ articleId: 'the-trust-deficit' }` -> Rejected by composite key regex check.
- **Comment mutation/vandalism**: Any `update` or `delete` on `/insightComments/{commentId}` -> Rejected (`allow update, delete: if false`).
