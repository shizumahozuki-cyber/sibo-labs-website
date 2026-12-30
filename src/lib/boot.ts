/**
 * Inline script at the top of every page. It marks the page as scripted before first paint (if the app never
 * starts, content is shown anyway) and forwards links from Netlify Identity emails, which always open the home page.
 * It lives here because src/proxy.ts allows it by its hash.
 */
export const boot = `document.documentElement.classList.add("js");setTimeout(function(){window.__reveal||document.documentElement.classList.remove("js")},4000);if(/^#(invite_token|recovery_token|confirmation_token|email_change_token|access_token)=/.test(location.hash)&&location.pathname!=="/admin/login")location.replace("/admin/login"+location.hash)`;
