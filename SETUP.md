# Installation and privacy

An administrator installs the application and sets the secret application variable `CONTEXT_DEV_API_KEY` in the app settings. Restrict access to trusted members. The Workflows permission allows the page to invoke its server function. The app requests no record permissions.

Open **Brand palette with Context.dev**, type a domain such as `twenty.com`, and select **Preview colors**. Select a hex value to copy it. If the result is empty, check the domain or try a company with a public website. If the lookup fails, check your key and credit balance before retrying.

## Data handling

The app sends a domain and the workspace API key to Context.dev to request a palette. It does not send CRM records, contacts, notes, or the user's identity. It does not call an AI model. Input and results remain in page state until the page closes or the input changes. No lookup history is saved by the app. Twenty may retain execution metadata according to your workspace settings. The application secret remains in Twenty until cleared or the application is uninstalled. Remove it from app settings and revoke the key at Context.dev if needed.

Context.dev handles requests under its own retention policy. Contact the provider about retention and deletion of its records. Use only public domains you are authorized to share. Never paste API keys or confidential data into a support ticket.

## Terms and support

This independent community application is free under the [MIT license](LICENSE). Context.dev is a separate service. Lookups consume credits under your plan. The app has no subscription and charges no fees. It is not an official product of Twenty or Context.dev.

Report bugs in [GitHub Issues](https://github.com/MENGUEDAVIS/context-brand-palette/issues). For security or privacy matters, email davis@neftransit.net.
