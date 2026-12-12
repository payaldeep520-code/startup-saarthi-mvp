# Security Specification & ABAC Test Suite for Startup Saarthi

## 1. Data Invariants
1. **User Isolation**: A user can only access, create, update, or delete records inside `/users/{userId}/**` where `request.auth.uid == userId`.
2. **Path Matching**: For all subcollections (`companies`, `tasks`, `notes`, `entitlements`), path `{userId}` must strictly match `request.auth.uid`.
3. **Immutability of Identity & Timestamps**: `userId` and `companyId` cannot be changed after creation.
4. **Boundary Limits**:
   - String sizes strictly bounded (`name` <= 200, `notes` <= 2000, IDs <= 128 chars).
   - Array elements bounded to <= 50 items.
5. **Role & Entitlement Guarding**: Ordinary users cannot self-escalate plans to `pro` directly in Firestore without a server-side verified entitlement action.
6. **No Blanket Reads**: Every read is guarded by `request.auth.uid == userId`. Default deny on `/{document=**}`.

## 2. The "Dirty Dozen" Malicious Payloads
These 12 payloads are designed to test the 8 pillars of hardened security rules:

1. **Payload 1 (Ghost Field / Shadow Update Attack)**:
   - Target: `/users/victim_123/companies/comp_1`
   - Content: `{ ...validCompany, isSuperAdmin: true }`
   - Expected Result: `PERMISSION_DENIED` (strict schema rejection).

2. **Payload 2 (Cross-User Read / Snooping Attack)**:
   - Target: `get(/users/victim_123/companies/comp_1)` as `attacker_456`
   - Expected Result: `PERMISSION_DENIED` (`request.auth.uid != userId`).

3. **Payload 3 (Cross-User Write / Tampering Attack)**:
   - Target: `set(/users/victim_123/companies/comp_1)` as `attacker_456`
   - Expected Result: `PERMISSION_DENIED`.

4. **Payload 4 (Identity Spoofing on Create)**:
   - Target: `create(/users/attacker_456/companies/comp_1)` with `{ userId: 'victim_123' }`
   - Expected Result: `PERMISSION_DENIED` (`incoming().userId != request.auth.uid`).

5. **Payload 5 (Unauthenticated Write / Anonymous Attack)**:
   - Target: `create(/users/any/companies/comp_1)` with `request.auth = null`
   - Expected Result: `PERMISSION_DENIED`.

6. **Payload 6 (Denial-of-Wallet Long String / Resource Exhaustion)**:
   - Target: `update(/users/attacker_456/companies/comp_1)` with `{ name: 'A'.repeat(50000) }`
   - Expected Result: `PERMISSION_DENIED` (`name.size() > 200`).

7. **Payload 7 (Path Traversal / Malicious ID Injection)**:
   - Target: `/users/attacker_456/companies/../../../admin`
   - Expected Result: `PERMISSION_DENIED` (`isValidId` rejects invalid characters).

8. **Payload 8 (Immortal Field Mutation Attack)**:
   - Target: `update(/users/attacker_456/companies/comp_1)` with modified `userId` or `createdAt`
   - Expected Result: `PERMISSION_DENIED` (immutable field violation).

9. **Payload 9 (Array Bomb Attack)**:
   - Target: `create(/users/attacker_456/tasks/t1)` with `completedSubtaskIds: Array(5000).fill('task_id')`
   - Expected Result: `PERMISSION_DENIED` (array size > 100 limit).

10. **Payload 10 (Self-Pro Elevation Attack)**:
    - Target: `update(/users/attacker_456)` with `{ plan: 'pro' }` directly from client without verification
    - Expected Result: `PERMISSION_DENIED`.

11. **Payload 11 (Blanket Collection Query Attack)**:
    - Target: Query `collectionGroup('companies')` across all users
    - Expected Result: `PERMISSION_DENIED` (no cross-user collection group reads).

12. **Payload 12 (Invalid Enum / Type Poisoning)**:
    - Target: `create(/users/attacker_456/companies/comp_1)` with `{ structure: 'illegal_shell_corp' }`
    - Expected Result: `PERMISSION_DENIED` (enum check failure).
