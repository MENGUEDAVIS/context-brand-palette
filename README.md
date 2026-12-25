# Brand palette with Context.dev

When preparing a customer presentation, enter a public company domain and select **Preview colors** to see its palette. Click a hex value to select it for copying. No company record is read or updated.

This independent community app is free under MIT. Each lookup uses credits on your own Context.dev account. There is no app subscription. See [setup and privacy](https://github.com/MENGUEDAVIS/context-brand-palette/blob/main/SETUP.md) for data handling and removal.

[Report an issue](https://github.com/MENGUEDAVIS/context-brand-palette/issues) or email davis@neftransit.net for private support.

## Try it locally

Use Node 24.20, Yarn 4 and the standalone Twenty CLI 2.72.0. Install Docker and follow the [Twenty local environment guide](https://docs.twenty.com/developers/extend/apps/getting-started/local-server).

1. Run `yarn install --immutable` and `twenty app build`.
2. Start a local development server with `twenty local start`. Connect with `twenty auth login --url http://localhost:2020 --name dev`.
3. Run `twenty app apply --create --remote dev`. In app settings, set the secret application variable `CONTEXT_DEV_API_KEY` to your own key.
4. Open **Brand palette with Context.dev**, enter `twenty.com` and select **Preview colors**. Expect a list of selectable hex values. Colors may change as the website evolves.

## Permissions and limits

Twenty checks the Workflows permission when a front component executes a logic function. The application role requests this flag and grants no record permissions. Workspace members with access to the app can consume the configured key’s credits. Enable it only for trusted users.

Only a confirmed domain goes to Context.dev. The function rejects URLs, numeric IP addresses, single-label hosts and common internal suffixes. This syntax check cannot determine whether a domain is confidential. Use public domains only. Internationalized top-level domains are unsupported. The request refuses redirects, times out after 10 seconds and limits the decoded response to 512 KiB. No third-party images are loaded.

## Verification

Run `yarn typecheck`, `yarn lint` and `yarn test:unit`. For installation tests, export the seeded test instance API key as `TWENTY_API_KEY`. Run `twenty local start --test`, then `TWENTY_CLI="$(command -v twenty)" TWENTY_API_URL=http://localhost:2021 yarn test`. This installs and removes the app on the isolated test server. A workspace user session is required to run the preview. The installation test checks that a bare API token cannot do so.

In a browser, check an invalid private URL, a valid domain without a key and then a confirmed lookup with a key. Check that a changed input clears old results. Do not include keys or workspace details in screenshots.
