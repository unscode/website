import Script from 'next/script'

/**
 * Google Tag Manager. O GA4 e as demais tags são configurados no painel do GTM.
 * Só carrega em produção: fica fora do `npm run dev` e dos previews da Vercel.
 */
const SHOULD_LOAD = process.env.NODE_ENV === 'production' && process.env.VERCEL_ENV !== 'preview'

export function GoogleTagManagerScript({ gtmId }: { gtmId: string }) {
  if (!SHOULD_LOAD) return null

  return (
    <Script id='google-tag-manager' strategy='afterInteractive'>
      {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`}
    </Script>
  )
}

/** Fallback para navegadores sem JavaScript (logo após a abertura do <body>). */
export function GoogleTagManagerNoScript({ gtmId }: { gtmId: string }) {
  if (!SHOULD_LOAD) return null

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
        title='Google Tag Manager'
        height='0'
        width='0'
        style={{ display: 'none', visibility: 'hidden' }}
      />
    </noscript>
  )
}
