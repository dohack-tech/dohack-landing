import "../styles/globals.css";
import "../styles/fonts.css";
import "../styles/glitchAnimation.css";
import "../styles/logoSlider.scss";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { ParallaxProvider } from "react-scroll-parallax";

function MyApp({ Component, pageProps }) {
  return (
    <ParallaxProvider>
      <Component {...pageProps} />
    </ParallaxProvider>
  );
}

export default MyApp;
