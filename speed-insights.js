/**
 * Vercel Speed Insights integration for Venice API Docs
 * 
 * This script loads and initializes Vercel Speed Insights to track
 * web vitals and performance metrics across the documentation site.
 * 
 * The script is automatically included on every page by Mintlify.
 */

(function() {
  'use strict';

  // Load the Speed Insights script dynamically
  function loadSpeedInsights() {
    // Check if we're in a browser environment
    if (typeof window === 'undefined') {
      return;
    }

    // Create and inject the Speed Insights script
    const script = document.createElement('script');
    script.type = 'module';
    script.textContent = `
      import { injectSpeedInsights } from '/_next/static/chunks/speed-insights.js';
      injectSpeedInsights();
    `;
    
    // Alternative approach: use the web vitals tracking directly
    // This approach works better for non-Next.js sites
    const vitalsScript = document.createElement('script');
    vitalsScript.type = 'module';
    vitalsScript.textContent = `
      (async function() {
        try {
          const { injectSpeedInsights } = await import('https://cdn.jsdelivr.net/npm/@vercel/speed-insights@2.1.1/dist/index.mjs');
          injectSpeedInsights();
        } catch (error) {
          console.warn('Speed Insights failed to load:', error);
        }
      })();
    `;

    // Append to document head
    if (document.head) {
      document.head.appendChild(vitalsScript);
    } else {
      // Fallback: wait for DOM to be ready
      document.addEventListener('DOMContentLoaded', function() {
        document.head.appendChild(vitalsScript);
      });
    }
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadSpeedInsights);
  } else {
    loadSpeedInsights();
  }
})();
