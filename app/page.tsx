import "react-toastify/dist/ReactToastify.css";
import TextToSpeechClient from './components/TextToSpeechClient';
import { FeatureSection } from './components/FeatureSection';
export const metadata = {
  title: "TTS for Free – Free Online Text to Speech (AI Voices)",
  description: "Convert text to speech for free with realistic AI voices. Download MP3 instantly.",
  alternates: { canonical: "https://ttsforfree.com/" },
};
export default function Home() {
  return (
    <>
      <main className="px-6 py-0 mx-auto my-12 max-w-6xl mt-20">
            <TextToSpeechClient />
            <FeatureSection />
        </main>
    </>
  )
}