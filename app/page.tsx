import Head from 'next/head'
import TextToSpeech from './components/TextToSpeech'
import { Navigation } from './components/Navigation'
import { Footer } from './components/Footer'
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
export default function Home() {
  return (
    <>
      <Head>
        <meta name="google-adsense-account" content="ca-pub-4386366125386608" />

        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"
          data-ad-client="ca-pub-4386366125386608"
        ></script>
      </Head>
      <TextToSpeech />

    </>
  )
}