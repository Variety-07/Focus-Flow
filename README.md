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
  
