import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSiteData } from '../../context/DataContext';

const INJECTED_ATTR = 'data-sips-seo-injected';

function injectHtmlNodes(htmlString, targetEl, tagPrefix) {
  if (!htmlString || !htmlString.trim() || !targetEl) return;
  const trimmed = htmlString.trim();

  // If user pasted raw JS without HTML tags, wrap it in <script>
  if (!trimmed.startsWith('<')) {
    const s = document.createElement('script');
    s.textContent = trimmed;
    s.setAttribute(INJECTED_ATTR, `${tagPrefix}-raw`);
    targetEl.appendChild(s);
    return;
  }

  const fragment = document.createRange().createContextualFragment(trimmed);
  Array.from(fragment.childNodes).forEach((node, idx) => {
    if (node.nodeType !== 1) return;
    if (node.tagName === 'SCRIPT') {
      const s = document.createElement('script');
      Array.from(node.attributes).forEach((attr) => s.setAttribute(attr.name, attr.value));
      s.textContent = node.textContent;
      s.setAttribute(INJECTED_ATTR, `${tagPrefix}-${idx}`);
      targetEl.appendChild(s);
    } else {
      node.setAttribute(INJECTED_ATTR, `${tagPrefix}-${idx}`);
      targetEl.appendChild(node);
    }
  });
}

export default function TrackingScripts() {
  const { seo } = useSiteData();
  const { pathname } = useLocation();
  const settings = seo?.settings || {};

  const isAdminRoute = pathname.startsWith('/admin');

  useEffect(() => {
    // Clean up previously injected SEO scripts before re-applying
    document.querySelectorAll(`[${INJECTED_ATTR}]`).forEach((el) => el.remove());

    if (isAdminRoute) return;

    const gaId = (settings.gaId || '').trim();
    const gtmId = (settings.gtmId || '').trim();
    const metaPixelId = (settings.metaPixelId || '').trim();
    const customHead = settings.customHeadCode || '';
    const customBody = settings.customBodyCode || '';

    // 1. Google Analytics 4 (Measurement ID or full <script> snippet)
    if (gaId) {
      if (gaId.includes('<')) {
        injectHtmlNodes(gaId, document.head, 'ga-custom');
      } else {
        const gaScript = document.createElement('script');
        gaScript.async = true;
        gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
        gaScript.setAttribute(INJECTED_ATTR, 'ga-src');
        document.head.appendChild(gaScript);

        const gaInline = document.createElement('script');
        gaInline.setAttribute(INJECTED_ATTR, 'ga-init');
        gaInline.textContent = `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId.replace(/'/g, '')}');`;
        document.head.appendChild(gaInline);
      }
    }

    // 2. Google Tag Manager (Container ID or full <script> snippet)
    if (gtmId) {
      if (gtmId.includes('<')) {
        injectHtmlNodes(gtmId, document.head, 'gtm-custom');
      } else {
        const gtmScript = document.createElement('script');
        gtmScript.setAttribute(INJECTED_ATTR, 'gtm-head');
        gtmScript.textContent = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId.replace(/'/g, '')}');`;
        document.head.appendChild(gtmScript);

        const noscript = document.createElement('noscript');
        noscript.setAttribute(INJECTED_ATTR, 'gtm-noscript');
        noscript.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(gtmId)}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`;
        document.body.prepend(noscript);
      }
    }

    // 3. Meta (Facebook) Pixel (Pixel ID or full <script> snippet)
    if (metaPixelId) {
      if (metaPixelId.includes('<')) {
        injectHtmlNodes(metaPixelId, document.head, 'pixel-custom');
      } else {
        const pxScript = document.createElement('script');
        pxScript.setAttribute(INJECTED_ATTR, 'meta-pixel');
        pxScript.textContent = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js'); fbq('init', '${metaPixelId.replace(/'/g, '')}'); fbq('track', 'PageView');`;
        document.head.appendChild(pxScript);
      }
    }

    // 4. Custom Head & Body Code
    injectHtmlNodes(customHead, document.head, 'custom-head');
    injectHtmlNodes(customBody, document.body, 'custom-body');

    return () => {
      document.querySelectorAll(`[${INJECTED_ATTR}]`).forEach((el) => el.remove());
    };
  }, [
    isAdminRoute,
    settings.gaId,
    settings.gtmId,
    settings.metaPixelId,
    settings.customHeadCode,
    settings.customBodyCode,
  ]);

  return null;
}
