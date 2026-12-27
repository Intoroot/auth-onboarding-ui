# Auth & Onboarding UI

Free, open-source sign-in and onboarding screens built with React, TypeScript and Tailwind CSS. It is frontend only: requests are simulated, so no accounts are created and nothing is sent.

**[Try the live demo](https://auth-onboarding-ui.demo-intoroot.workers.dev)**

![The sign-in screen in the dark theme](screenshots/sign-in-dark.png)

## Features

- Ten screens: sign in, sign up, forgot password, email code, new password, four onboarding steps and a final screen
- A live preview that fills in with the name, photo, workspace, starter pages and teammates as people type
- A workspace color that changes the whole page
- Loading, error and empty states for every form
- A six-digit code field that supports paste and autofill
- A password strength hint and a show password button
- Dark and light themes
- Layouts for phones, tablets and desktops
- Labels, focus and errors that work with a keyboard and screen readers

## Screenshots

**Name your workspace**

![The workspace step with a blue live preview](screenshots/workspace-dark.png)

**Invite your teammates**

![The invite step with two teammates in the live preview](screenshots/team-dark.png)

**Light theme**

![The sign-in screen in the light theme](screenshots/sign-in-light.png)

**On a phone**

<p>
  <img src="screenshots/mobile-sign-in.png" width="260" alt="The sign-in screen on a phone" />
  <img src="screenshots/mobile-onboarding.png" width="260" alt="An onboarding step on a phone" />
</p>

## Run it

You need Node.js 20.19 or later, or 22.12 or later.

```bash
git clone https://github.com/Intoroot/auth-onboarding-ui.git
cd auth-onboarding-ui
npm install
npm run dev
```

`npm run build` creates a static site in `dist/` that you can host anywhere.

## Try each state

Any valid email, password and six-digit code work. These show the errors:

| To see | Enter |
| --- | --- |
| A wrong password | `wrongpass` on the sign-in screen |
| An email that is already used | `taken@example.com` on the sign-up screen |
| A wrong code | `000000` |

## Make it yours

| To change | Edit |
| --- | --- |
| Product name, headline, use cases, workspace colors | `src/config.ts` |
| Where the last button goes | `appUrl` in `src/config.ts` |
| Theme and accent colors | `src/index.css` |
| Logo | `src/components/ui/Logo.tsx` |
| Panel drawing and live preview | `src/components/panel/` |
| Order of the onboarding steps | `steps` in `src/screens/onboarding/Steps.tsx`, then the link each step continues to |
| Page titles | `src/App.tsx` |
| Terms and privacy links | `src/screens/auth/SignUp.tsx` |

## Connect your backend

Replace the functions in `src/lib/mockApi.ts` with your own requests. Throw an `Error` with a clear message and the form shows it. Loading states already work.

- Check every value again on your server. The checks here only help people fill in the form.
- Protect your data on your server. Every screen here, including onboarding, opens from its address without signing in.
- Limit how often someone can try a password or a code.
- Show the same message whether or not an email has an account, if you want to keep that private. The sample "already used" error does not.
- Set `appUrl` in `src/config.ts` to the address of your app.
- Onboarding answers live in memory, so a page reload clears them. Save each step if you need to keep them.

## Put it online

It is a static site. Use the build command `npm run build` and the output folder `dist`.

`public/_headers` sets security headers on Cloudflare, including a policy that allows only your own files. If your backend is on another domain, add that domain to `connect-src`. Other hosts may need the same headers in their own format.

## License

MIT. Free for personal and commercial projects. See [LICENSE](LICENSE).

Google and Apple logos belong to their owners. Follow their sign-in branding rules when you use them.

Made by [Intoroot](https://intoroot.com).
