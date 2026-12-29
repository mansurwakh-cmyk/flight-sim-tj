# MyLife

## GitHub Actions builds

Open **Actions**, choose **Build APK and IPA**, and run **Run workflow**. When the run
finishes, download:

- `mylife-apk` for Android
- `mylife-ipa` for iOS

The iOS artifact is unsigned. It can be signed later with an Apple certificate and
provisioning profile.

## Local development

`npm install`, then `npx expo start`. Tests: `npm test`.
