import '../styles/globals.css'
import Head from 'next/head'
import { useEffect } from 'react'
import ContentstackLivePreview from '@contentstack/live-preview-utils'

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    ContentstackLivePreview.init({
      enable: true,
      ssr: true,
    })
  }, [])
  return (
    <>
      <Head>
        {/* <script
          type='module'
          dangerouslySetInnerHTML={{
            __html: `
              import ContentstackLivePreview from 'https://esm.sh/@contentstack/live-preview-utils@3.2.0';
              ContentstackLivePreview.init({
                enable: true,
                ssr: true,
                
                stackDetails: {
                  apiKey: "${process.env.api_key}",
                  environment: "${process.env.environment}",
                }
              });
            `
          }}
        /> */}
        
      </Head>
      <Component {...pageProps} />
    </>
  )
}

export default MyApp
