import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hi, my name is Alexie Sunga. I spend most of my free time doing simple things I enjoy, such as listening to music, resting, or spending time with people close to me. I like music that matches my mood, and I’m open to different genres. When it comes to food, I’m easygoing and enjoy everyday meals, especially home-cooked ones.

</p>
        <p>In five years, I see myself having a stable job in the IT field and continuing to learn new skills. I want to grow professionally and personally, gain more confidence, and work toward a secure and successful future.
        </p>

        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}