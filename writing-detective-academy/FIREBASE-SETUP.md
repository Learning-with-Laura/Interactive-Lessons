# Writing Detective Academy – secure Firebase setup

This is a new, independent lesson. It uses the existing Firebase project and account identities. It never writes to any Christmas or Halloween lesson record. Preview mode (?preview=1) uses only browser-local storage, and no Firebase imports or student data.

The new document is `lessonAnswers/writing_detective_20261228`. Before activating the student session, confirm the deployed Firestore rules give access only to the authorized student and teacher. Do not use unrestricted authenticated-user or public access. In Firestore Rules, integrate the following **inside** the existing `match /databases/{database}/documents` block, preserving every existing rule. The existing Firebase project may already have applicable rules; verify using the Rules Playground for both authorized users and an unrelated or signed-out user. Firestore grants access when *any* matching allow expression succeeds, so a broader existing rule must not allow another user access to this document. The following exact-path rules alone cannot override an existing permissive wildcard. Do not replace the whole ruleset.

```
match /lessonAnswers/writing_detective_20261228 {
  function academyStudent() {
    return request.auth != null && request.auth.uid == "UsDMd02G5yXgTq0wXihNOxbCutF3";
  }
  function academyTeacher() {
    return request.auth != null &&
      request.auth.token.email == "laurademe6@gmail.com" &&
      request.auth.token.email_verified == true;
  }
  allow get: if academyStudent() || academyTeacher();
  allow create: if academyTeacher() &&
    request.resource.data.keys().hasOnly(["control"]);
  allow update: if
    (academyTeacher() && request.resource.data.diff(resource.data).affectedKeys().hasOnly(["control"])) ||
    (academyStudent() && resource.data.control.enabled == true &&
      request.resource.data.diff(resource.data).affectedKeys().hasOnly(["student"]));
}
```

Teacher sign-in uses Google, student sign-in uses the existing lesson username and password. Teacher activates the session after rules verification; this creates the control document before the student writes. Teacher can pause or use step-by-step control. Teacher can approve oral responses. No audio is recorded. Dictation, if used, is the device/browser's own dictation feature; only optional typed transcripts are saved. Teacher preview is independent of actual student data.

Test with a synthetic response before using with the student: sign in as teacher, activate, sign in as student on another browser/device, complete the first two missions, confirm live response and reward, pause, resume, reload, export CSV and JSON. Confirm a different authenticated account cannot read the document.
