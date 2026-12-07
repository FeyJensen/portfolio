import { pageRoutes } from '../routes';

export const websiteNotShowingOnGooglePost = {
  page: 'blog-post-website-not-showing-on-google',
  readingTime: '6 min read',
  image: '/assets/photos/website-not-showing-up-on-google.jpg',
  deck: "Learn how to check indexing, fix common SEO issues, and improve your small business website's visibility on Google.",
  Content: WebsiteNotShowingOnGoogleContent,
};

function WebsiteNotShowingOnGoogleContent({ onContactNavigate, onNavigate }) {
  return (
    <>
      <p>
        Look up your business on Google. Can you find it? Unfortunately, simply
        having a live website doesn&apos;t mean it will appear in search results.
      </p>
      <p>
        <em>Indexing</em> means a search engine has reviewed and stored a page
        in its database so it can appear in Google search results. And for
        clients to see and click on your site, you also need to make sure your
        website is ranking well for relevant searches.
      </p>
      <p>
        If this is all new to you, don&apos;t panic! And if you&apos;re
        well-versed in SEO and website visibility, I hope you learn at least one
        new thing about improving your small business website.
      </p>

      <section>
        <h2>Your Website Hasn&apos;t Been Indexed Yet</h2>
        <p>
          This is the BIG one. As mentioned, indexing is the process of Google
          discovering, crawling, and storing your website&apos;s pages in its
          search index. Without it, your SEO keyword usage and metadata
          won&apos;t help that page appear in Google search results.
        </p>
        <p>So here&apos;s how you do it:</p>
        <p>
          Start by creating a free account with{' '}
          <a href="https://search.google.com/search-console/about" target="_blank" rel="noreferrer">
            Google Search Console
          </a>{' '}
          and verifying ownership of your website. Once you&apos;re set up, you
          can check whether Google has indexed your pages.
        </p>
        <p>
          To check an individual page, use the <strong>URL Inspection Tool</strong>.
          Simply copy and paste your website&apos;s URL into the inspection bar
          at the top of Google Search Console. It will tell you whether the
          page is indexed and, if not, provide information about why.
        </p>
        <p>
          If your page isn&apos;t indexed but is available to Google, you can
          select <strong>Request Indexing</strong> to ask Google to crawl it again.
        </p>
        <p>
          Keep in mind that requesting indexing doesn&apos;t guarantee that your
          page will appear in search results immediately. Google still needs to
          crawl and evaluate the page. Read our article on how indexing works for more details <a href="/submit-website-to-google">here</a>.
        </p>
        <p>
          Learn more about{' '}
          <a href="https://support.google.com/webmasters/answer/9012289/" target="_blank" rel="noreferrer">
            Google&apos;s URL Inspection Tool
          </a>.
        </p>
      </section>

      <section>
        <h2>You Haven&apos;t Submitted Your Sitemap</h2>
        <p>
          A sitemap is exactly like it sounds: a structured list or map of
          pages, files, and content on a website that helps search engines
          discover your content.{' '}
          <a href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview" target="_blank" rel="noreferrer">
            Google explains how sitemaps help search engines discover URLs here
          </a>.
        </p>
        <p>
          It gives Google a roadmap of your website&apos;s pages (including new,
          updated, or otherwise difficult-to-discover pages) so search engines
          can find and potentially index your content more reliably.
        </p>
        <p>
          You can usually find your sitemap by adding &quot;/sitemap.xml&quot; to
          the end of your website&apos;s main domain. For example,{' '}
          <a href="https://www.feyjensen.com/sitemap.xml">FeyJensen.com/sitemap.xml</a>.
        </p>
        <p>
          Confirm your sitemap link and add it to Google Search Console under{' '}
          <strong>Indexing &gt; Sitemaps</strong>.
        </p>
        <p>
          Keep in mind that submitting a sitemap doesn&apos;t guarantee indexing.
          But it helps Google discover your website&apos;s URLs and understand
          which pages you want it to crawl.
        </p>
        <p>
          For more information, check out{' '}
          <a href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap" target="_blank" rel="noreferrer">
            Google&apos;s guide to building and submitting a sitemap
          </a>.
        </p>
      </section>

      <section>
        <h2>Your Website Has Technical SEO Issues</h2>
        <p>
          Sometimes the problem isn&apos;t your content but how your website is
          set up behind the scenes.
        </p>
        <p>
          There are a few technical SEO issues that can prevent Google from
          accessing or indexing your website.
        </p>
        <p>Here are a few things to check:</p>
        <ul>
          <li><strong>Noindex tags:</strong> Make sure your pages aren&apos;t accidentally marked as &quot;noindex.&quot; This tells search engines not to include that page in their search results.</li>
          <li><strong>Robots.txt file:</strong> Check that your website isn&apos;t accidentally blocking Google from crawling important pages.</li>
          <li><strong>Broken pages:</strong> Make sure your pages load correctly and aren&apos;t returning server errors.</li>
          <li><strong>Mobile usability:</strong> Make sure your website works properly on mobile devices. Google primarily uses the mobile version of your website for indexing.</li>
        </ul>
        <p>
          If you&apos;re using a website builder like Wix, Showit, or WordPress,
          some of these settings may be managed through your platform.
        </p>
        <p>
          You can use Google Search Console to identify crawling and indexing
          issues. For more information, check out{' '}
          <a href="https://developers.google.com/search/docs/essentials/technical" target="_blank" rel="noreferrer">
            Google&apos;s technical requirements for appearing in search results
          </a>.
        </p>
      </section>

      <section>
        <h2>Your Website Isn&apos;t Optimized for SEO</h2>
        <p>
          Page titles and meta descriptions are important because they help
          search engines understand what your page or article is about. The page
          title and description are also what a user may see when browsing
          search results.
        </p>
        <p>
          While you want to use relevant keywords, they must accurately describe
          your content. Don&apos;t just add trending keywords because they&apos;re
          popular. If they aren&apos;t relevant, they won&apos;t help you reach
          the right audience. Google prioritizes helpful, relevant content rather
          than pages filled with keywords.
        </p>
        <p>
          Make sure all informative images have descriptive alt text, and include
          internal links between related articles. Internal links help visitors
          navigate your website and help search engines discover other pages.
        </p>
        <p>
          For more website optimization tips, check out{' '}
          <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noreferrer">
            Google&apos;s SEO Starter Guide
          </a>.
        </p>
        <p>
          You can also check out my{' '}
          <a href={pageRoutes['blog-post-year-end-website-audit']} onClick={(event) => onNavigate(event, 'blog-post-year-end-website-audit')}>
            Ultimate Year-End Website Audit Checklist
          </a>{' '}
          for more ways to improve your small business website&apos;s SEO.
        </p>
      </section>

      <section>
        <h2>Your Website Is New or Has Very Little Content</h2>
        <p>
          Search engine tools like Google need time to discover and understand
          your website. Useful and relevant content is important because it
          helps Google understand what your pages are about and gives visitors
          information that answers their questions.
        </p>
        <p>
          <a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" target="_blank" rel="noreferrer">
            Google explains how helpful, reliable, people-first content supports search visibility
          </a>.
        </p>
        <p>
          Blog posts are a great way to add useful content to your website. If
          you&apos;ve been in business for even a few months, you&apos;re likely
          to find that customers will be asking the same questions over and over
          again.
        </p>
        <p>&quot;Why is it so expensive?&quot;</p>
        <p>
          Write a blog about your process and the time and effort put into what
          you do. Explain what goes into your services, answer common questions,
          and help potential clients understand the value of your work.
        </p>
        <p>You&apos;ll find that customers will give you many of your best ideas!</p>
        <p>
          Need some inspiration? Take a look at my{' '}
          <a href={pageRoutes.blog} onClick={(event) => onNavigate(event, 'blog')}>blog</a>{' '}
          for more website and small business tips.
        </p>
      </section>

      <section>
        <h2>You&apos;re Targeting the Wrong Keywords</h2>
        <p>
          When choosing keywords, going too broad can work against you. While
          &quot;Photographer&quot; is straight to the point, your site is now
          competing against websites for wedding, product, and property
          photographers all across the country.
        </p>
        <p>
          Now, if you say &quot;Wedding Photographer in Portland, Oregon,&quot;
          you&apos;re more likely to reach local clients looking for your exact
          kind of photography. You&apos;re narrowing your focus to a more
          specific audience and search intent.
        </p>
        <p>
          These are called <em>long-tail keywords</em>. They are more specific
          search phrases that often have less competition than broader terms and
          can help you reach people looking for exactly what you offer.
        </p>
        <p>
          Think about what your ideal client would actually type into Google
          when searching for your services.
        </p>
        <p>For example:</p>
        <ul>
          <li>Instead of &quot;Web Designer,&quot; try &quot;Small Business Web Designer in Portland.&quot;</li>
          <li>Instead of &quot;Wedding Photographer,&quot; try &quot;Wedding Photographer in Portland, Oregon.&quot;</li>
          <li>Instead of &quot;Bakery,&quot; try &quot;Custom Wedding Cakes in Portland.&quot;</li>
        </ul>
        <p>
          You can also use local SEO strategies to help your business appear in
          searches relevant to your service area. If you serve local customers,
          make sure your business information is accurate and consistent, and
          consider creating a{' '}
          <a href="https://www.google.com/business/" target="_blank" rel="noreferrer">Google Business Profile</a>.
        </p>
      </section>

      <section className="blog-conclusion">
        <h2>Getting Your Website to Show Up on Google</h2>
        <p>
          Not appearing in search results doesn&apos;t always mean something is
          wrong. Start with Google Search Console, check whether your site is
          indexed, and begin tracking your website&apos;s search performance.
        </p>
        <p>
          SEO takes time and consistency before you start seeing results. I
          encourage businesses to perform quarterly website audits. Update
          outdated information regularly and continue writing content that&apos;s
          relevant to what you offer and what your clients are looking for.
        </p>
        <p>
          Remember, getting your website on Google is only the first step. The
          goal is to make sure the right people can find you when they&apos;re
          searching for your services.
        </p>
        <p>
          <strong>
            Need help improving your website&apos;s SEO or figuring out why your
            website isn&apos;t showing up on Google?{' '}
            <a href="/#contact" onClick={onContactNavigate}>Get in touch</a>{' '}
            and let&apos;s get your website moving in the right direction!
          </strong>
        </p>
        <a className="primary-btn" href="/#contact" onClick={onContactNavigate}>
          Book a free website consultation
        </a>
      </section>
    </>
  );
}
