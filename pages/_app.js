import { ParallaxProvider } from "react-scroll-parallax";
import "../styles/globals.css";
import "../styles/fonts.css";
import "../styles/glitchAnimation.scss";
import "../styles/logoSlider.scss";
import "../config/i18n";

function MyApp({ Component, pageProps }) {
  const getLayout = Component.getLayout || ((page) => page);

  return (
    <ParallaxProvider>
      {getLayout(<Component {...pageProps} />)}
    </ParallaxProvider>
  );
}

export default MyApp;
