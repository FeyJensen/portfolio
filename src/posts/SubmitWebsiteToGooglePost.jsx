import { pageRoutes } from '../routes';

export const submitWebsiteToGooglePost = {
  page: 'blog-post-submit-website-to-google',
  readingTime: '5 min read',
  image: '/assets/photos/submit-website-to-google.jpg',
  deck: 'Learn how to set up Google Search Console, submit your sitemap, and request indexing so Google can discover your website.',
  Content: SubmitWebsiteToGoogleContent,
};

function SubmitWebsiteToGoogleContent({ onContactNavigate, onNavigate }) {
  return (
    <>
      <p>
        Having a live website doesn&apos;t automatically mean it will appear in
        Google search results. Google can discover websites on its own, but
        there are a few things you can do to help it find and index your pages.
      </p>
      <p>
        One of the easiest ways to get started is through{' '}
        <a href="https://search.google.com/search-console/about" target="_blank" rel="noreferrer">
          Google Search Console
        </a>
        , a free tool to track your website&apos;s performance.
      </p>
      <p>
        <strong>What is indexing?</strong> It&apos;s the process Google uses to
        store information about your website so its pages can appear in Google
        search results. Here&apos;s how to get started.
      </p>

      <section>
        <h2>Crawling, Indexing, and Discovery: What&apos;s the Difference?</h2>
        <ul>
          <li>
            <strong>Crawling:</strong> Google uses automated programs called
            crawlers to discover web pages and read their content, including
            text and images.
          </li>
          <li>
            <strong>Indexing:</strong> Google analyzes the content of a page and
            stores information about it in its search index.
          </li>
          <li>
            <strong>Serving search results:</strong> Google uses its index to
            find and display relevant pages when someone searches.
          </li>
        </ul>
        <p>
          These steps help Google understand your website and determine which
          pages may appear in search results.
        </p>
      </section>

      <section>
        <h2>How to Submit Your Website to Google</h2>
        <p>
          You don&apos;t have to manually submit your website to Google, but
          using Google Search Console and submitting a sitemap can help Google
          discover your pages.
        </p>

        <h3>1. Set Up Google Search Console</h3>
                <img
          className="blog-article-image"
          src="/assets/photos/google-search-console-intro.webp"
          alt="Google Search Console introduction page with a performance gauge illustration"
          width="1440"
          height="583"
          loading="lazy"
        />
        <p>
          Visit{' '}
          <a href="https://search.google.com/search-console/about" target="_blank" rel="noreferrer">
            Google Search Console
          </a>{' '}
          and sign in with your Google account.
        </p>
        <p>
          Select <strong>Add Property</strong> and enter your website&apos;s
          domain or URL. A Domain Property covers your entire domain, while a
          URL Prefix Property covers a specific website address.
        </p>

        <h3>2. Verify Website Ownership</h3>
        <img
          className="blog-article-image"
          src="/assets/photos/google-search-console-ownership.webp"
          alt="Google Search Console ownership verification screen showing the HTML file upload method"
          width="1272"
          height="946"
          loading="lazy"
        />
        <p>
          Google needs to verify that you own or manage the website. Depending
          on the property type, you may be able to verify ownership using a DNS
          record, HTML file upload, HTML meta tag, Google Analytics, or Google
          Tag Manager.
        </p>
        <p>Follow the instructions provided by Google Search Console to complete verification.</p>

        <h3>3. Find Your XML Sitemap</h3>
        <p>
          A sitemap is a file that lists important URLs on your website. It
          helps search engines discover your pages and understand your
          website&apos;s structure.
        </p>
        <p>
          Many website platforms automatically generate an XML sitemap. A
          common location is{' '}
          <a href="https://yourdomain.com/sitemap.xml">https://yourdomain.com/sitemap.xml</a>.
          You can enter this URL in your browser to check whether your sitemap
          is available. Its location may vary depending on your website
          platform.
        </p>

        <h3>4. Submit Your Sitemap to Google</h3>
                        <img
          className="blog-article-image"
          src="/assets/photos/google-search-console-sitemap.webp"
          alt="Google Search Console Sitemaps page showing the add a new sitemap form"
          width="1440"
          height="561"
          loading="lazy"
        />
        <p>Once your website is verified and you&apos;ve located your sitemap:</p>
        <ol>
          <li>Open Google Search Console.</li>
          <li>Select your website property.</li>
          <li>Navigate to <strong>Sitemaps</strong> in the left-hand menu.</li>
          <li>Enter your sitemap URL.</li>
          <li>Click <strong>Submit</strong>.</li>
        </ol>
        <p>
          Google can then use your sitemap to discover the pages listed in it.
          Keep in mind that submitting a sitemap doesn&apos;t guarantee every
          page will be indexed.
        </p>

        <h3>5. Request Google to Index Your Pages</h3>
        <p>
          If you&apos;ve recently published a new page, you can use Google&apos;s
          URL Inspection tool to request indexing.
        </p>
        <ol>
          <li>Open Google Search Console.</li>
          <li>Enter the full URL of your page in the inspection bar.</li>
          <li>Check its indexing status.</li>
          <li>If the page isn&apos;t indexed, select <strong>Request Indexing</strong>.</li>
        </ol>
        <p>
          Google will add the page to its crawling queue, but this doesn&apos;t
          guarantee that it will appear in search results.
        </p>
      </section>

      <section>
        <h2>How Long Does It Take for Google to Index a Website?</h2>
        <p>
          Unfortunately, there&apos;s no guaranteed timeline. Google may
          discover and index some pages within days, while others can take weeks
          or longer.
        </p>
        <p>
          Factors like website age, internal links, sitemap submission, and
          technical SEO issues can influence how quickly Google discovers your
          pages.
        </p>
      </section>

      <section className="blog-conclusion">
        <h2>What&apos;s Next?</h2>
        <p>
          Getting your website indexed by Google is an important first step
          toward building your online presence. However, indexing doesn&apos;t
          automatically mean you&apos;ll rank at the top of search results.
          To learn more about what could be affecting your visibility, read{' '}
          <a
            href={pageRoutes['blog-post-website-not-showing-on-google']}
            onClick={(event) => onNavigate(event, 'blog-post-website-not-showing-on-google')}
          >
            Why Your Website Isn&apos;t Showing Up on Google
          </a>.
        </p>
        <p>
          Continue creating helpful content, improving your SEO, and making sure
          your website provides a great experience for visitors.
        </p>
        <p>
          Need help making your website more search-friendly?{' '}
          <a href="/#contact" onClick={onContactNavigate}>Let&apos;s talk about your website</a>.
        </p>
        <a className="primary-btn" href="/#contact" onClick={onContactNavigate}>
          Book a free website consultation
        </a>
      </section>
    </>
  );
}
