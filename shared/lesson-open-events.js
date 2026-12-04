// Records authenticated lesson openings only. Does not read or change learning progress.
// Server-side Firestore rules authorize each student/lesson pair. Never add names here.
const last = new Map();
const endpoint = 'https://firestore.googleapis.com/v1/projects/live-learning-with-laura/databases/(default)/documents:commit';
export function noteLessonOpening(user, lessonCode) {
  if (!user || user.isAnonymous) { last.delete(lessonCode); return; }
  if (last.get(lessonCode) === user.uid) return;
  last.set(lessonCode, user.uid);
  if (!/^[a-z][0-9]{2}$/.test(lessonCode)) return;
  // A sign-out, sign-in or new page load can generate a new event; repeated auth callbacks cannot.
  void (async () => {
    try {
      const id = globalThis.crypto.randomUUID();
      const token = await user.getIdToken();
      const result = await fetch(endpoint, {
        method: 'POST',
        headers: {'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json'},
        body: JSON.stringify({writes: [{
          update: {
            name: 'projects/live-learning-with-laura/databases/(default)/documents/lessonOpenEvents/' + id,
            fields: {uid: {stringValue: user.uid}, lessonCode: {stringValue: lessonCode}}
          },
          updateTransforms: [{fieldPath: 'openedAt', setToServerValue: 'REQUEST_TIME'}],
          currentDocument: {exists: false}
        }]})
      });
      if (!result.ok && result.status !== 403) console.warn('Lesson opening event could not be recorded:', result.status);
    } catch (_) { /* Never interrupt a student's lesson for an optional notification. */ }
  })();
}
