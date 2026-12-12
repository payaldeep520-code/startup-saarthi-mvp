import {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
  RulesTestEnvironment
} from '@firebase/rules-unit-testing';
import * as fs from 'fs';
import * as path from 'path';
import { doc, getDoc, setDoc, updateDoc, deleteDoc } from 'firebase/firestore';

async function runEmulatorRulesTests() {
  console.log('====================================================');
  console.log('GENUINE FIREBASE EMULATOR FIRESTORE RULES TEST SUITE');
  console.log('====================================================\n');

  const rulesContent = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');

  const testEnv: RulesTestEnvironment = await initializeTestEnvironment({
    projectId: 'demo-startup-saarthi',
    firestore: {
      rules: rulesContent,
      host: '127.0.0.1',
      port: 8080
    }
  });

  let passCount = 0;
  let failCount = 0;

  async function test(title: string, fn: () => Promise<void>) {
    try {
      await fn();
      console.log(`  [PASS] ${title}`);
      passCount++;
    } catch (err: any) {
      console.error(`  [FAIL] ${title}`);
      console.error('         Error:', err?.message || err);
      failCount++;
    }
  }

  try {
    const unauthContext = testEnv.unauthenticatedContext();
    const userAContext = testEnv.authenticatedContext('usr_alice', { email: 'alice@startupsaarthi.in' });
    const userBContext = testEnv.authenticatedContext('usr_bob', { email: 'bob@startupsaarthi.in' });
    const emailSpoofContext = testEnv.authenticatedContext('usr_spoof', { email: 'payaldeep520@gmail.com' });
    const adminContext = testEnv.authenticatedContext('usr_trusted_admin', { admin: true });

    const validCompanyDoc = {
      id: 'comp_alice_01',
      userId: 'usr_alice',
      name: 'ZenScale Logistics Private Limited',
      founderName: 'Alice Sharma',
      state: 'Maharashtra',
      city: 'Mumbai',
      registeredOfficeState: 'Maharashtra',
      registeredOfficeDistrict: 'Mumbai City',
      additionalLocations: ['Gujarat', 'Karnataka'],
      operatingStates: ['Gujarat', 'Karnataka'],
      stage: 'planning_launch',
      activity: 'ecommerce',
      structure: 'pvt_ltd',
      ownership: 'multiple',
      operatingLocations: 'multi_state',
      premises: 'rented',
      employees: '1_to_9',
      existingRegistrations: [{ type: 'pan', label: 'PAN', status: 'completed' }],
      createdAt: '2026-11-01T00:00:00.000Z',
      updatedAt: '2026-11-01T00:00:00.000Z'
    };

    // 1. Unauthenticated Access
    await test('1. Unauthenticated read on company document is denied', async () => {
      const ref = doc(unauthContext.firestore(), 'users/usr_alice/companies/comp_alice_01');
      await assertFails(getDoc(ref));
    });

    await test('2. Unauthenticated write on company document is denied', async () => {
      const ref = doc(unauthContext.firestore(), 'users/usr_alice/companies/comp_alice_01');
      await assertFails(setDoc(ref, validCompanyDoc));
    });

    // 2. Cross-User Access & Export Protection
    await test('3. Cross-user read is denied (User B cannot read/export User A company)', async () => {
      const ref = doc(userBContext.firestore(), 'users/usr_alice/companies/comp_alice_01');
      await assertFails(getDoc(ref));
    });

    await test('4. Cross-user write is denied (User B cannot mutate User A company)', async () => {
      const ref = doc(userBContext.firestore(), 'users/usr_alice/companies/comp_alice_01');
      await assertFails(setDoc(ref, { ...validCompanyDoc, userId: 'usr_bob' }));
    });

    // 3. Authorized Creation and Location Management
    await test('5. Authorized User A creates company with registeredOfficeState and operatingStates', async () => {
      const ref = doc(userAContext.firestore(), 'users/usr_alice/companies/comp_alice_01');
      await assertSucceeds(setDoc(ref, validCompanyDoc));
    });

    await test('6. Authorized User A updates registeredOfficeState and additionalLocations', async () => {
      const ref = doc(userAContext.firestore(), 'users/usr_alice/companies/comp_alice_01');
      await assertSucceeds(
        setDoc(ref, {
          ...validCompanyDoc,
          state: 'Karnataka',
          registeredOfficeState: 'Karnataka',
          registeredOfficeDistrict: 'Bengaluru Urban',
          additionalLocations: ['Maharashtra', 'Gujarat'],
          operatingStates: ['Maharashtra', 'Gujarat'],
          updatedAt: '2026-11-01T01:00:00.000Z'
        })
      );
    });

    // 4. Task Progress
    await test('7. Authorized User A writes valid task progress in company subcollection', async () => {
      const taskRef = doc(userAContext.firestore(), 'users/usr_alice/companies/comp_alice_01/tasks/task_dsc_pan');
      await assertSucceeds(
        setDoc(taskRef, {
          id: 'comp_alice_01_task_dsc_pan',
          companyId: 'comp_alice_01',
          userId: 'usr_alice',
          taskId: 'task_dsc_pan',
          status: 'completed',
          isOfficiallyGranted: true,
          completedSubtaskIds: ['sub_dsc_class3', 'sub_pan_card'],
          notes: 'Class 3 DSC and Entity PAN active',
          updatedAt: '2026-11-01T02:00:00.000Z'
        })
      );
    });

    await test('8. Cross-user write on task progress is denied (User B cannot write to User A task)', async () => {
      const taskRef = doc(userBContext.firestore(), 'users/usr_alice/companies/comp_alice_01/tasks/task_dsc_pan');
      await assertFails(
        setDoc(taskRef, {
          id: 'comp_alice_01_task_dsc_pan',
          companyId: 'comp_alice_01',
          userId: 'usr_alice',
          taskId: 'task_dsc_pan',
          status: 'completed',
          updatedAt: '2026-11-01T02:00:00.000Z'
        })
      );
    });

    // 5. Schema Validation & Injection Defense
    await test('9. Injection of unauthorized field (isAdmin) in company is denied', async () => {
      const ref = doc(userAContext.firestore(), 'users/usr_alice/companies/comp_alice_02');
      await assertFails(
        setDoc(ref, {
          ...validCompanyDoc,
          id: 'comp_alice_02',
          isAdmin: true
        })
      );
    });

    await test('10. Injection of arbitrary shadow field is denied by hasOnly schema constraint', async () => {
      const ref = doc(userAContext.firestore(), 'users/usr_alice/companies/comp_alice_03');
      await assertFails(
        setDoc(ref, {
          ...validCompanyDoc,
          id: 'comp_alice_03',
          shadowFieldUnauthorized: 'injected_value'
        })
      );
    });

    await test('11. Identity spoofing on create (userId mismatch) is denied', async () => {
      const ref = doc(userAContext.firestore(), 'users/usr_alice/companies/comp_alice_04');
      await assertFails(
        setDoc(ref, {
          ...validCompanyDoc,
          id: 'comp_alice_04',
          userId: 'usr_victim'
        })
      );
    });

    await test('12. Invalid status enum on task progress is denied', async () => {
      const taskRef = doc(userAContext.firestore(), 'users/usr_alice/companies/comp_alice_01/tasks/task_bad_enum');
      await assertFails(
        setDoc(taskRef, {
          id: 'comp_alice_01_task_bad_enum',
          companyId: 'comp_alice_01',
          userId: 'usr_alice',
          taskId: 'task_bad_enum',
          status: 'invalid_status_enum',
          updatedAt: '2026-11-01T03:00:00.000Z'
        })
      );
    });

    // 6. Admin Privilege Rejection (Email Spoofing Denied; Only Server Claim Allowed)
    await test('13. Client with admin email but without custom claim is denied admin write', async () => {
      const ref = doc(emailSpoofContext.firestore(), 'contentRules/rule_hack');
      await assertFails(setDoc(ref, { title: 'Unauthorized Modification' }));
    });

    await test('14. Client cannot write or self-provision documents in admins collection', async () => {
      const ref = doc(userAContext.firestore(), 'admins/usr_alice');
      await assertFails(setDoc(ref, { role: 'admin', authorized: true }));
    });

    await test('15. Trusted server token with custom claim (admin: true) can manage public content rules', async () => {
      const ref = doc(adminContext.firestore(), 'contentRules/rule_verified_mca');
      await assertSucceeds(setDoc(ref, { title: 'Verified MCA Compliance Guideline 2026' }));
    });

    // 7. Entitlement Security & Account Deletion
    await test('16. Ordinary client cannot self-grant pro entitlement in user subcollection', async () => {
      const ref = doc(userAContext.firestore(), 'users/usr_alice/entitlements/pro_pass');
      await assertFails(setDoc(ref, { plan: 'pro', active: true }));
    });

    await test('17. Trusted admin context can provision user entitlement', async () => {
      const ref = doc(adminContext.firestore(), 'users/usr_alice/entitlements/pro_pass');
      await assertSucceeds(setDoc(ref, { plan: 'pro', active: true }));
    });

    await test('18. Owner User A can delete their own entitlement during account purge', async () => {
      const ref = doc(userAContext.firestore(), 'users/usr_alice/entitlements/pro_pass');
      await assertSucceeds(deleteDoc(ref));
    });

    await test('19. Cross-user User B cannot delete User A entitlement', async () => {
      // Re-provision first by admin
      await setDoc(doc(adminContext.firestore(), 'users/usr_alice/entitlements/pro_pass'), { plan: 'pro', active: true });
      const ref = doc(userBContext.firestore(), 'users/usr_alice/entitlements/pro_pass');
      await assertFails(deleteDoc(ref));
    });

    // 8. Location Field Validation
    await test('20. Reject oversized registeredOfficeState exceeding 64 characters', async () => {
      const ref = doc(userAContext.firestore(), 'users/usr_alice/companies/comp_bad_state');
      await assertFails(
        setDoc(ref, {
          ...validCompanyDoc,
          id: 'comp_bad_state',
          registeredOfficeState: 'A'.repeat(65)
        })
      );
    });

    await test('21. Reject oversized additionalLocations list exceeding 40 items', async () => {
      const ref = doc(userAContext.firestore(), 'users/usr_alice/companies/comp_bad_locs');
      await assertFails(
        setDoc(ref, {
          ...validCompanyDoc,
          id: 'comp_bad_locs',
          additionalLocations: Array(41).fill('Goa')
        })
      );
    });

    // 9. Cloud Write Failures on Schema Tampering
    await test('22. Cloud write rejected if required field (structure) is omitted', async () => {
      const ref = doc(userAContext.firestore(), 'users/usr_alice/companies/comp_no_structure');
      const { structure, ...incompleteDoc } = validCompanyDoc;
      await assertFails(setDoc(ref, { ...incompleteDoc, id: 'comp_no_structure' }));
    });

    await test('23. Tampering with immutable createdAt on company update is rejected', async () => {
      const ref = doc(userAContext.firestore(), 'users/usr_alice/companies/comp_alice_01');
      await assertFails(
        setDoc(ref, {
          ...validCompanyDoc,
          createdAt: '2027-01-01T00:00:00.000Z'
        })
      );
    });

    console.log('\n----------------------------------------------------');
    console.log(`EMULATOR TEST RESULTS: ${passCount} PASSED, ${failCount} FAILED`);
    console.log('----------------------------------------------------');

    if (failCount > 0) {
      process.exit(1);
    }
  } finally {
    await testEnv.cleanup();
  }
}

runEmulatorRulesTests().catch((e) => {
  console.error('Fatal Emulator Test Runner Error:', e);
  process.exit(1);
});
