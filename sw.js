const CACHE_NAME = 'pps-uceni-v4.0';
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./styles.css?v=4.0",
  "./app.js?v=4.0",
  "./data/subjects.js?v=4.0",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./data/questions_all.js?v=3.1",
  "./data/part1_access.js?v=3.5",
  "./data/dsl.js?v=3.5",
  "./data/gsm.js?v=3.5",
  "./data/part2_services.js?v=3.5",
  "./data/part3_sec_routing.js?v=3.5",
  "./images/lte_epc_schema.svg",
  "./images/slide_185_rany_internet.png",
  "./images/zkouska_with_imgs-8_1.jpg",
  "./images/zkouska_with_imgs-8_2.jpg",
  "./images/zkouska_with_imgs-8_3.jpg",
  "./images/zkouska_with_imgs-8_4.png",
  "./images/site_vypracovane_upraveno2019/image1.jpeg",
  "./images/site_vypracovane_upraveno2019/image10.png",
  "./images/site_vypracovane_upraveno2019/image11.png",
  "./images/site_vypracovane_upraveno2019/image12.png",
  "./images/site_vypracovane_upraveno2019/image13.png",
  "./images/site_vypracovane_upraveno2019/image14.png",
  "./images/site_vypracovane_upraveno2019/image15.png",
  "./images/site_vypracovane_upraveno2019/image16.png",
  "./images/site_vypracovane_upraveno2019/image17.png",
  "./images/site_vypracovane_upraveno2019/image18.png",
  "./images/site_vypracovane_upraveno2019/image19.png",
  "./images/site_vypracovane_upraveno2019/image2.png",
  "./images/site_vypracovane_upraveno2019/image20.png",
  "./images/site_vypracovane_upraveno2019/image21.png",
  "./images/site_vypracovane_upraveno2019/image22.png",
  "./images/site_vypracovane_upraveno2019/image23.png",
  "./images/site_vypracovane_upraveno2019/image24.png",
  "./images/site_vypracovane_upraveno2019/image25.png",
  "./images/site_vypracovane_upraveno2019/image26.png",
  "./images/site_vypracovane_upraveno2019/image3.png",
  "./images/site_vypracovane_upraveno2019/image4.jpeg",
  "./images/site_vypracovane_upraveno2019/image5.jpeg",
  "./images/site_vypracovane_upraveno2019/image6.jpeg",
  "./images/site_vypracovane_upraveno2019/image7.jpeg",
  "./images/site_vypracovane_upraveno2019/image8.png",
  "./images/site_vypracovane_upraveno2019/image9.png",
  "./images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-10_1.jpg",
  "./images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-11_1.jpg",
  "./images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-2_1.jpg",
  "./images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-3_1.jpg",
  "./images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-6_1.jpg",
  "./images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-6_2.jpg",
  "./images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-6_3.jpg",
  "./images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-6_4.jpg",
  "./images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-7_1.jpg",
  "./images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-8_1.jpg",
  "./images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-8_2.jpg",
  "./images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-8_3.jpg",
  "./images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-8_4.png",
  "./images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-9_1.jpg",
  "./images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-9_2.jpg",
  "./images/PPS_vzorove_otazky1/uloha_24.jpg"
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const req = event.request;
  // Network-first for HTML navigation so updates arrive quickly when online
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match('./index.html') || caches.match('./'))
    );
    return;
  }
  // Cache-first with background fallback for static assets & images
  event.respondWith(
    caches.match(req, { ignoreSearch: false }).then(cached => {
      if (cached) return cached;
      return fetch(req).then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
