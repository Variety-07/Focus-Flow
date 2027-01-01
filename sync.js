// Marks that this device has changes the cloud doesn't have yet
function unsyncedKey() {
  return "focusflow-unsynced-" + user.id;
}
// Device -> cloud
async function pushData() {
  if (!user) return; // guests stay local
  const key = unsyncedKey();
  localStorage.setItem(key, "yes");
  const { error } = await client.from("user_data").upsert({ // insert or update
    user_id: user.id,
    subjects: loadSubjects(),
    sessions: loadSessions(),
    daily_goal: Number(localStorage.getItem(goalKey())) || 60
  });
  if (error) console.log(error.message);
  else localStorage.removeItem(key);
}
// Cloud -> device
async function pullData() {
  if (!user) return;
  if (localStorage.getItem(unsyncedKey())) return pushData(); // don't overwrite new work
  const { data, error } = await client.from("user_data").select().maybeSingle();
  if (error) return console.log(error.message);
  if (!data) return pushData(); // first time: no row yet
  localStorage.setItem(storageKey(), JSON.stringify(data.subjects));
  localStorage.setItem(sessionsKey(), JSON.stringify(data.sessions));
  localStorage.setItem(goalKey(), data.daily_goal);
  showSubjects();
}