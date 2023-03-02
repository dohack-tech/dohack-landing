/* eslint-disable @next/next/no-img-element */
import Script from "next/script";
import Head from "next/head";
import { ParallaxProvider } from "react-scroll-parallax";
import "../styles/globals.css";
import "../styles/fonts.css";
import "../styles/glitchAnimation.scss";
import "../styles/logoSlider.scss";
import "../styles/markdown.scss";
import "../config/i18n";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const GADDS_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GADDS_MEASUREMENT_ID;
const PIXEL_META_ID = process.env.NEXT_PUBLIC_PIXEL_META_ID;
const FACEBOOK_DOMAIN_ID = process.env.NEXT_PUBLIC_FACEBOOK_DOMAIN_ID;

function MyApp({ Component, pageProps }) {
  const getLayout = Component.getLayout || ((page) => page);

  return (
    <>
      {!!GA_MEASUREMENT_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
          </Script>
        </>
      )}
      {!!GADDS_MEASUREMENT_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GADDS_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', '${GADDS_MEASUREMENT_ID}');
        `}
          </Script>
        </>
      )}

      {!!PIXEL_META_ID && (
        <>
          <Script id="pixel-meta">
            {`
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${PIXEL_META_ID}');
        fbq('track', 'PageView');
        `}
          </Script>
          <Head>
            <noscript>
              <img
                alt=""
                height="1"
                width="1"
                style={{ display: "none" }}
                src={`https://www.facebook.com/tr?id=${PIXEL_META_ID}&ev=PageView&noscript=1`}
              />
            </noscript>
          </Head>
        </>
      )}
      {FACEBOOK_DOMAIN_ID && (
        <Head>
          <meta
            name="facebook-domain-verification"
            content={FACEBOOK_DOMAIN_ID}
          />
        </Head>
      )}

      <ParallaxProvider>
        {getLayout(<Component {...pageProps} />)}
      </ParallaxProvider>
    </>
  );
}

export default MyApp;
