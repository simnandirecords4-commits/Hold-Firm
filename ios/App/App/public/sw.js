/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-43e44e5a'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "b6845261ee2b5baddf13d983109081b2"
  }, {
    "url": "pwa-512x512.png",
    "revision": "2d335f533e599bf0f229113d2c3b8ca1"
  }, {
    "url": "pwa-192x192.png",
    "revision": "8fa5d3c2c1478cbad06c317f149523dd"
  }, {
    "url": "index.html",
    "revision": "fa4dc367f23d2c8a6003fd57946f7806"
  }, {
    "url": "icon-512.png",
    "revision": "2db7a687ed8f46c5389982197e134406"
  }, {
    "url": "favicon.ico",
    "revision": "0e635aa6796f739e71b953fda7b0314f"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "a88d463642d3e83391577669cb268bc9"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/index-DaaAshI-.js",
    "revision": null
  }, {
    "url": "assets/index-Cgxpv36m.css",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "a88d463642d3e83391577669cb268bc9"
  }, {
    "url": "icon-512.png",
    "revision": "2db7a687ed8f46c5389982197e134406"
  }, {
    "url": "pwa-192x192.png",
    "revision": "8fa5d3c2c1478cbad06c317f149523dd"
  }, {
    "url": "pwa-512x512.png",
    "revision": "2d335f533e599bf0f229113d2c3b8ca1"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "b6845261ee2b5baddf13d983109081b2"
  }, {
    "url": "manifest.webmanifest",
    "revision": "89e7b76036b4e628eab1f2fbcf6a379c"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("/index.html"), {
    denylist: [/^\/api\//, /^\/ws\//, /^\/__/, /^\/_aistudio/, /^\/privacy$/, /^\/terms$/, /^\/delete-account$/]
  }));
  workbox.registerRoute(/\/api\/.*/i, new workbox.NetworkOnly(), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
