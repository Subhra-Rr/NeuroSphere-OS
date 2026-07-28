import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, Plugin} from 'vite';

function suppressViteHmrErrorPlugin(): Plugin {
  return {
    name: 'suppress-vite-hmr-error',
    transformIndexHtml: {
      order: 'pre',
      handler(html: string) {
        const suppressScript = `
    <script>
      (function() {
        var origError = console.error;
        console.error = function() {
          var msg = arguments[0];
          if (msg && (typeof msg === 'string' || (msg && msg.message)) && 
             (String(msg).includes('[vite]') || String(msg).includes('websocket') || String(msg).includes('WebSocket') || (arguments[1] && String(arguments[1]).includes('WebSocket')))) {
            return;
          }
          origError.apply(console, arguments);
        };

        var origWarn = console.warn;
        console.warn = function() {
          var msg = arguments[0];
          if (msg && (String(msg).includes('[vite]') || String(msg).includes('websocket') || String(msg).includes('WebSocket'))) {
            return;
          }
          origWarn.apply(console, arguments);
        };

        var OrigWS = window.WebSocket;
        if (OrigWS) {
          window.WebSocket = function(url, protocols) {
            if (protocols === 'vite-hmr' || (typeof url === 'string' && (url.includes('vite') || url.includes('hmr')))) {
              var dummyWs = {
                addEventListener: function() {},
                removeEventListener: function() {},
                send: function() {},
                close: function() {},
                readyState: 3,
              };
              return dummyWs;
            }
            return new OrigWS(url, protocols);
          };
          window.WebSocket.prototype = OrigWS.prototype;
          window.WebSocket.CONNECTING = 0;
          window.WebSocket.OPEN = 1;
          window.WebSocket.CLOSING = 2;
          window.WebSocket.CLOSED = 3;
        }
      })();
    </script>`;
        return html.replace('<head>', '<head>' + suppressScript);
      },
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [suppressViteHmrErrorPlugin(), react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: false,
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
