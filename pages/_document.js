import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="description" content="EvoloriaDaily - Your one-stop solution for digital products" />
        <meta property="og:title" content="EvoloriaDaily - Daily Evolving Digital Products" />
        <meta property="og:description" content="Your one-stop solution for digital products that evolve daily" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}