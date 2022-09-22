import Script from "next/script";
import { ParallaxProvider } from "react-scroll-parallax";
import "../styles/globals.css";
import "../styles/fonts.css";
import "../styles/glitchAnimation.scss";
import "../styles/logoSlider.scss";
import "../styles/markdown.scss";
import "../config/i18n";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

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
      <ParallaxProvider>
        {getLayout(<Component {...pageProps} />)}
      </ParallaxProvider>
    </>
  );
}

export default MyApp;
