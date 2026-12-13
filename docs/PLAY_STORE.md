# Play Store checklist

## Before the first upload

- [ ] **Package name.** It is `com.fenoteselam.hymnapp` and can never change after publishing.
      If the app is not published yet, consider something like `com.zefinoteselam.mezmur`
      (in `app.json`).
- [ ] **Permission.** Written permission from the Sunday School for the recordings and lyrics,
      and from whoever owns the pictures in `src/assets/images`.
- [ ] **Privacy policy.** Put `PRIVACY_POLICY.md` on a public web page; Google asks for the link.
- [ ] **Review the hymns** in `HYMN_DATA_REVIEW.md`.
- [ ] **Test the preview APK** on at least one real phone (list below).

## Forms in Play Console

| Form | Answer |
|---|---|
| Data safety | No data collected, no data shared |
| Ads | No |
| App access | All functionality available without special access |
| Category | Music & Audio |
| Foreground service | Media playback: plays hymns while the screen is off |

## Good to know

- New personal developer accounts must run a closed test with 12 testers for 14 days first.
- To sell the app you need a payments profile; check that your country is supported. An app
  published as free can never become paid.

## Test on a real phone

- [ ] Airplane mode: hymns play
- [ ] Lock the phone for 15 minutes: music continues into the next hymns
- [ ] Pause and play from the lock screen; a phone call pauses the music
- [ ] Unplug headphones while playing
- [ ] Close and reopen the app: the last hymn is there, favourites are kept
- [ ] Install over an old test build: favourites and playlists are kept
- [ ] Back button closes menus; dark mode and Amharic on every screen
