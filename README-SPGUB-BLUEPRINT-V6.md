# SpGub Blueprint V6

This package updates the existing SpGub frontend while retaining its existing Firebase integration and current feature handlers.

## Upload
1. Back up the current GitHub repository.
2. Extract this ZIP.
3. Upload the contents of `SpGub-main/` to the root of the existing GitHub Pages repository, replacing matching files.
4. Keep the existing Firebase project and Firestore rules unchanged.
5. Wait for GitHub Pages to deploy, then open the site in Chrome and refresh.

## What changed
- Daily Question now leads the Home screen.
- Added a compact Home shortcut row for Discover, Skill Relay, Ideas Lab and More.
- Moved the large global introduction artwork to Discover.
- Added visual contribution-type choices to Create, connected to the existing composer.
- Applied a consistent navy / electric-blue / purple visual system across Home, Discover, Create, Chat and Profile.
- Bumped the service-worker cache to V6 so the updated shell can replace the old cached version.

## Important
This is a frontend UI refresh, not a guarantee that every backend feature is complete. Test sign-in, posting, likes, comments, daily answers, chat, groups, journeys and PWA updates on the deployed site. Firestore rules are not included or changed.
