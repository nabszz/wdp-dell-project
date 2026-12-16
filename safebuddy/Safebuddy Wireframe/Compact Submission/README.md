# SafeBuddy · Compact submission prototype

This version focuses on the main website and app journey rather than every error, data-management and edge-case screen. It contains **33 screens plus one read-aloud demonstration overlay**, grouped by use case. Use this for a deadline-friendly low-fidelity prototype.

### What is included
- Public landing, sign-in, sign-up, language selection, first-time guide and dashboard.
- Scott: accessibility and settings (text size, language, read-aloud, Simple View and profile).
- Praga: safe people, add person, request and confirmation.
- Kellie: number, message and link checks, results and saved check records.
- Nabila: money/OTP warnings, bank and payment scam practice.
- Yu Heng: Cat Ranger helper.
- Learning and practice.

All UI is editable grayscale and the prototype navigation is intended to be clickable. Settings states, messages and checks are demonstrations, not the live service.

### Open the browser preview
Download `Wireframe.html` and open it in a browser. Use the screen selector or the buttons to navigate.

### Import into the existing Figma file
The Figma integration may be blocked by an account connection or plan/seat rate limit. If that happens, you can run the compact importer locally in the Figma desktop app:
1. Open your SafeBuddy Figma file and make sure you have edit permission.
2. In the desktop app, open **Plugins → Development → New plugin**, select Figma Design, choose a local directory and create the plugin.
3. Replace the generated `code.js` with this folder's `code.js`. Keep the manifest ID that Figma generated. Compare the example manifest; use documentAccess dynamic-page.
4. Run the development plugin in the SafeBuddy Figma file. It will create a new page called **SafeBuddy · Compact submission prototype**, preserving older wireframe pages.
5. Select the landing frame and click Present. Test the main flows before submission. The plugin reports the screen and link counts.

The desktop importer has been prepared but not yet run or visually tested inside your Figma account. It requires the Figma desktop app and edit access. The original detailed 150-state package remains available separately.
