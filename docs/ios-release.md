# iOS release setup

The `🍎 iOS release` workflow builds the app on a GitHub macOS runner and uploads it to TestFlight. It runs after each release, and you can start it by hand. You do this setup once, from Windows. You do not need a Mac.

## 1. Create the app in App Store Connect

1. In the [developer portal](https://developer.apple.com/account/resources/identifiers/list), register the App ID `no.sjolystinnovation.pyttogpanne`.
2. In [App Store Connect](https://appstoreconnect.apple.com), go to Apps and create a new iOS app with that bundle ID.

## 2. Create an API key

1. In App Store Connect, go to Users and Access, then Integrations, then App Store Connect API.
2. Under Team Keys, create a key with the Admin role.
3. Download the `.p8` file. Apple lets you download it only once.
4. Note the Key ID next to the key and the Issuer ID above the list.

The workflow uses this key to create and fetch the provisioning profile and to upload the build. Creating a profile needs the Admin role.

## 3. Create the distribution certificate

Run these in Git Bash. Use a folder outside the repository and keep the files private.

```bash
openssl genrsa -out distribution.key 2048
MSYS_NO_PATHCONV=1 openssl req -new -key distribution.key -out distribution.csr -subj "/emailAddress=you@example.com/CN=Pyttogpanne Distribution/C=NO"
```

1. In the developer portal, go to Certificates and add a new Apple Distribution certificate.
2. Upload `distribution.csr` and download `distribution.cer`.
3. Combine the certificate and key into a `.p12` file. Pick a strong password when asked.

```bash
openssl x509 -inform DER -in distribution.cer -out distribution.pem
openssl pkcs12 -export -legacy -inkey distribution.key -in distribution.pem -out distribution.p12
```

The `-legacy` flag makes a file the macOS keychain can read. If your openssl says the legacy provider is missing, use this command instead.

```bash
openssl pkcs12 -export -certpbe PBE-SHA1-3DES -keypbe PBE-SHA1-3DES -macalg sha1 -inkey distribution.key -in distribution.pem -out distribution.p12
```

The certificate is valid for one year. When it expires, repeat this step and update the two certificate secrets.

## 4. Add the environment and secrets

1. In the repository, go to Settings, then Environments, and create an environment named `app-store`.
2. Add these environment secrets.

| Secret | Value |
| --- | --- |
| `APP_STORE_CONNECT_KEY_ID` | The Key ID from step 2 |
| `APP_STORE_CONNECT_ISSUER_ID` | The Issuer ID from step 2 |
| `APP_STORE_CONNECT_KEY_P8_BASE64` | Output of `base64 -w0 AuthKey_XXXX.p8` |
| `APPLE_TEAM_ID` | Team ID from Membership details in the developer portal |
| `IOS_DISTRIBUTION_CERT_P12_BASE64` | Output of `base64 -w0 distribution.p12` |
| `IOS_DISTRIBUTION_CERT_PASSWORD` | The password you chose for `distribution.p12` |

Then delete `distribution.key` and `distribution.p12` from your machine, or store them in a password manager.

The environment and all six secrets must exist before the next release. Without them the iOS job fails. The Android release still ships.

## Build numbers

The build number comes from the version in `app.json`, the same way as the Android version code. Version 1.3.0 gives build 10300. Each version can be uploaded once. To upload again, release a new version.

## After a run

A green job means App Store Connect accepted the upload. It does not mean TestFlight finished processing the build. If processing fails, Apple sends the error by email.
