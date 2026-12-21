// @refresh reload
import { createHandler, StartServer } from "@solidjs/start/server";

// `mode: "async"` renders the full page before the response is sent, which is
// required for <HttpStatusCode> to take effect. Under the default "stream" mode
// headers are flushed before the component tree runs, so 404s were served as
// HTTP 200 (soft 404s). No route uses async SSR data, so nothing is deferred.
export default createHandler(
  () => (
  <StartServer
    document={({ assets, children, scripts }) => (
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          {/* Preconnect to external domains for faster resource loading */}
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
          <link rel="dns-prefetch" href="https://images.pexels.com" />
          <link rel="dns-prefetch" href="https://cdn.lohalive.com" />
          {/* Load Inter without holding first paint on the external stylesheet. */}
          <link id="inter-css" rel="stylesheet" media="print" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=optional" />
          <script>{`(function(){
            var font = document.getElementById('inter-css');
            function apply(){ font.media = 'all'; }
            if (font.sheet) apply(); else font.addEventListener('load', apply, {once:true});
          })();`}</script>
          <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=optional" /></noscript>
          {assets}
        </head>
        <body>
          <a href="#main-content" class="skip-link" target="_self">
            Skip to main content
          </a>
          <div id="app">{children}</div>
          {scripts}
          <script>{`
            (function(){
              var nav=document.getElementById('site-nav');
              if(nav){
                window.addEventListener('scroll',function(){
                  nav.classList.toggle('scrolled',window.scrollY>50);
                  nav.classList.toggle('nav-transparent',window.scrollY<=50);
                },{passive:true});
              }
            })();
          `}</script>
        </body>
      </html>
    )}
  />
  ),
  { mode: "async" },
);
