# MyLife

## GitHub Actions builds

Open **Actions**, choose **Build APK and IPA**, and run **Run workflow**. When the run
finishes, download:

- `mylife-apk` for Android
- `mylife-ipa` for iOS

The iOS build requires an Expo account and a paid Apple Developer account.
Add `EXPO_TOKEN` to the repository as a GitHub Actions secret.
For Apple signing, choose to let Expo manage credentials on the first build.

## Local development

`npm install`, then `npx expo start`. Tests: `npm test`.
