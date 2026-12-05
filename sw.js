if (!self.define) {
  let e,
    s = {};
  const a = (a, i) => (
    (a = new URL(a + ".js", i).href),
    s[a] ||
      new Promise((s) => {
        if ("document" in self) {
          const e = document.createElement("script");
          (e.src = a), (e.onload = s), document.head.appendChild(e);
        } else (e = a), importScripts(a), s();
      }).then(() => {
        let e = s[a];
        if (!e) throw new Error(`Module ${a} didn’t register its module`);
        return e;
      })
  );
  self.define = (i, r) => {
    const d =
      e ||
      ("document" in self ? document.currentScript.src : "") ||
      location.href;
    if (s[d]) return;
    let n = {};
    const c = (e) => a(e, d),
      o = { module: { uri: d }, exports: n, require: c };
    s[d] = Promise.all(i.map((e) => o[e] || c(e))).then((e) => (r(...e), n));
  };
}
define(["./workbox-9c191d2f"], function (e) {
  "use strict";
  self.skipWaiting(),
    e.clientsClaim(),
    e.precacheAndRoute(
      [
        {
          url: "pwa-maskable-512x512.png",
          revision: "85a83561bae71c356a36e5bb55c5c747",
        },
        {
          url: "pwa-512x512.png",
          revision: "6a657dc65531ea7e1a0d872c8c631960",
        },
        {
          url: "pwa-192x192.png",
          revision: "a89d1c3e8e773c35524903b7a161eb20",
        },
        { url: "index.html", revision: "f060650db5af0f152185bce7a2ece134" },
        { url: "icon.svg", revision: "40d463b37d333a53ab0233b418196fad" },
        {
          url: "apple-touch-icon.png",
          revision: "c797d546cf1c0e6e4d4aeb11838e79d0",
        },
        {
          url: "src/assets/images/game_royal_thumb_1795991192332.jpg",
          revision: "b5757670b57126166bd59daf8e4029ba",
        },
        {
          url: "src/assets/images/game_mundial_thumb_1795991192788.jpg",
          revision: "0e342b101ebcdf521c2ad9fd15b68491",
        },
        {
          url: "src/assets/images/game_gems_thumb_1795991191700.jpg",
          revision: "507f4cd0ba02cb9a75f1a4e768608ad4",
        },
        {
          url: "src/assets/images/game_crash_thumb_1795991191771.jpg",
          revision: "4de9e3a68b56309fd833772b283d1177",
        },
        {
          url: "src/assets/images/game_apple_thumb_1795991191342.jpg",
          revision: "3cba7d7b7c0e50eff342dc77daace7f5",
        },
        {
          url: "src/assets/images/auth_hero_banner_1795991190774.jpg",
          revision: "0fba257c9ce5eed2d377b73671030ee7",
        },
        {
          url: "dashboard/index.html",
          revision: "508888b89000b6bc64942324d537ec00",
        },
        {
          url: "dashboard/dashboard.js",
          revision: "1d599a39ef6878df91a39d6db20dcba4",
        },
        {
          url: "dashboard/dashboard.css",
          revision: "d3602cb702b48522f8cc0a929a5181c3",
        },
        { url: "assets/workbox-window.prod.es5-Bd17z0YL.js", revision: null },
        { url: "assets/index-uMSR4RUt.css", revision: null },
        { url: "assets/index-BkSVAZie.js", revision: null },
        {
          url: "apple-touch-icon.png",
          revision: "c797d546cf1c0e6e4d4aeb11838e79d0",
        },
        { url: "icon.svg", revision: "40d463b37d333a53ab0233b418196fad" },
        {
          url: "pwa-192x192.png",
          revision: "a89d1c3e8e773c35524903b7a161eb20",
        },
        {
          url: "pwa-512x512.png",
          revision: "6a657dc65531ea7e1a0d872c8c631960",
        },
        {
          url: "pwa-maskable-512x512.png",
          revision: "85a83561bae71c356a36e5bb55c5c747",
        },
        {
          url: "manifest.webmanifest",
          revision: "97bdfa9e1942fb1704660bef3ce11768",
        },
      ],
      {}
    ),
    e.cleanupOutdatedCaches(),
    e.registerRoute(
      new e.NavigationRoute(e.createHandlerBoundToURL("index.html"), {
        denylist: [/^\/dashboard/],
      })
    );
});
