// Vercel Web Analytics integration for Mintlify
// This script injects the Vercel Analytics library into the page

(function() {
  // Inject the Vercel Analytics script
  const script = document.createElement('script');
  script.type = 'module';
  script.textContent = `
    import { inject } from 'https://cdn.jsdelivr.net/npm/@vercel/analytics@2.0.1/+esm';
    inject();
  `;
  document.head.appendChild(script);

  // Re-inject analytics on Mintlify page navigation
  document.addEventListener('mintlify:navigate', function() {
    // Analytics is already injected and will continue tracking navigation
    console.log('Mintlify navigation detected - Vercel Analytics active');
  });
})();
