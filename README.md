# Focus-Flow Documentation
A study session tracker.

Initial Plan
- Build this in clean Black and White format. Other colours would probably be distracting.
- Start with things like user management, login and all before moving to the main part of the web-app.

Update1: (Lvl_0 or Base building)
-Implemented index, app and css files
-Added Guest/Google mode Selector
-Guest mode will only use local storage but Google login one will use both local and cloud(probably supabase, not decided yet)
-Challenge I faced:  First push was rejected because GitHub had commits I didn't have(this readme) so I pulled and merged.

Update2: (Google)
- Implemented google sign in with the help of Google Cloud and Supabase.
- This was pretty challenging as I was really new to Google Cloud and basically almost every Auth stuff.
- Guest: the choice is saved in localStorage, so it survives a page refresh.
- Google: the app asks Supabase to sign in, Google confirms the user, and Supabase returns them to the app with a session.
- onAuthStateChange notices sign-in and sign-out, and render() shows the matching screen. 
- Secrets stay out of Git: config.js is listed in .gitignore. The Google Client Secret is stored only in Supabase.

Update3: (Subjects)
- Added a new file, subjects.js, to add, edit and delete study subjects.
- Subjects are saved in localStorage, so they stay after a page refresh.
- Each Google account gets its own list, and guest mode has a separate one.
- localStorage only stores text, so I use JSON.stringify to save the list and JSON.parse to read it back.
- Each subject has an id and a name. The id lets Edit and Delete find the right one.
- Subject names are shown using textContent, so anything typed is treated as plain text and not as HTML.
- Signed-in users' subjects are only saved locally for now; cloud sync is still to be added.
- Next: study timer and session history.

Update4: (Timer and History)
- Added tracker.js with a start, pause and complete timer.
- A subject is picked before starting, and it is locked until the session is completed.
- The timer subtracts the start time from the current time instead of counting ticks, so it stays accurate in background tabs.
- Shows today's total, total per subject and session history, all saved in localStorage.
- Limitation: refreshing the page discards a running session.
- Challenge I faced: the timer and dropdown did not work because I had not added tracker.js to index.html.

Update5: (Cloud Sync)
- Added sync.js, which copies subjects and sessions to Supabase for signed-in users.
- Data is saved on the device first and then sent to the cloud. Guest data stays on the device.
- The user_data table has one row per user, with subjects and sessions stored as JSON.
- Row Level Security is on, so a signed-in user can only access their own row.
- If an upload fails, the device is marked as unsynced and it tries again on the next save or page load.
- Limitation: the last save wins if two devices change things at once.
- Limitation: guest data does not move into a Google account.
- Next: deployment.

Update6: (Deployment)
- Live at: https://focus-flow07.netlify.app
- Hosted on Netlify, which redeploys when I push to GitHub.
- config.js is generated during the build from environment variables, so it is not in the repo.
- Added privacy.html and published the Google sign-in app.
- Challenge I faced: Google wanted a home page and privacy policy link before publishing, so I made a privacy page.
- Known limitation: Google's sign-in screen shows the Supabase domain(a really long random string), because sign-in returns through Supabase. Changing it needs Google brand verification(takes a lot of time) or a custom domain.

Update7: (Themes)
- Dark theme is now the default, with a button to switch to light.
- Colours are CSS variables, so the .light class only has to swap two values.
- The chosen theme is saved in localStorage.
- Moved the Privacy Policy link to a footer at the bottom of the screen.

Update8: (History, Goals and Charts)
- Study sessions can now be deleted one at a time.
- Added a daily study goal with a progress bar.
- Added a chart of the last 7 days, made with plain CSS and JavaScript (no chart library).
- The daily goal syncs to the cloud for signed-in users, using a new daily_goal column.

Update9: (Pomodoro and Notifications)
- Added Pomodoro mode with configurable work and break times.
- A finished work interval is saved automatically and a break countdown starts.
- Browser notifications announce the end of work and break, if permission is allowed.
- Limitation: some phone browsers only show the on-page message.

Update10: (Notification fix)
- Challenge I faced: notifications were not working reliably.
- Added a service worker file (sw.js), and notifications are now shown through it, which phone browsers need.
- Permission is now also requested when Start is pressed with Pomodoro mode on.
- Limitation: on iPhone, notifications generally need the site to be added to the Home Screen as an app, which is not set up yet.

Update11: (UI redesign)
-Asks your name now and shows "Welcome to your study space" with it. Saved to cloud too for Google users.
-Account details moved to top right, privacy policy to bottom left.
-Two columns on laptop, stacked on phone, and the header text is centred properly.
-The Pomodoro checkbox looked really bland, so made it into a switch with just CSS.

AI use: I used Claude for guidance, code and debugging.