import { pageRoutes } from '../routes';

export const smallBusinessAboutPagePost = {
  page: 'blog-post-small-business-about-page',
  readingTime: '4 min read',
  image: '/assets/photos/small-business-about-page.jpg',
  deck: 'Build trust and connect with potential clients by sharing what you offer, telling your story, and making the next step clear.',
  Content: SmallBusinessAboutPageContent,
};

function SmallBusinessAboutPageContent({ onContactNavigate, onNavigate }) {
  return (
    <>
      <p>
        Your About page is often one of the first pages a potential customer visits.
        It&apos;s a way to validate your credibility and experience by confirming
        that you&apos;re a real person and, sometimes, even a local business.
      </p>
      <p>
        A recent client told me he received hundreds of inquiries for his website
        project but only picked me because he saw I lived a few blocks away from
        him. That&apos;s how important it is to connect with your audience and
        build trust!
      </p>

      <section>
        <h2>WHAT YOU HAVE TO OFFER</h2>
        <p>
          The first thing your About page should show is who you are and what you
          have to offer. This applies to your homepage as well, but your About
          page should expand further.
        </p>
        <p>
          Be literal in your explanations. Don&apos;t just say, &ldquo;I create
          magic.&rdquo; Say, &ldquo;I photograph weddings and help couples capture
          the moments they&apos;ll remember for a lifetime.&rdquo;
        </p>
        <p>
          It&apos;s also important to identify who you work with. Do you
          specialize in weddings, studios, or product photography? The closer you
          match your services to your client&apos;s specific needs, the more
          likely you are to be chosen.
        </p>
        <p>
          Your homepage should also communicate what you offer right away. For
          more tips, check out my article on{' '}
          <a
            href={pageRoutes['blog-post-small-business-homepage']}
            onClick={(event) => onNavigate(event, 'blog-post-small-business-homepage')}
          >
            5 Things Every Small Business Homepage Needs to Attract More Clients
          </a>
          .
        </p>
      </section>

      <section>
        <h2>TELL YOUR STORY</h2>
        <p>
          Your story helps visitors connect with you. If you specialize in
          weddings, talk about your own wedding or weddings of people you&apos;re
          close to. Tell a small story about why you got started and humanize your
          professional process.
        </p>
        <p>
          For example, if you&apos;re a wedding photographer, you could share how
          your love for photography started, what inspired you to specialize in
          weddings, or why capturing the little moments is so important to you.
        </p>
        <p>
          Keep it personal but still relevant to your business. You don&apos;t
          need to share your entire life story! According to{' '}
          <a href="https://www.nngroup.com/articles/about-us-information-on-websites/" target="_blank" rel="noreferrer">
            Nielsen Norman Group&apos;s research on About Us pages
          </a>
          , storytelling and realistic photography can help businesses appear
          more authentic and transparent.
        </p>
      </section>

      <section>
        <h2>EXPLAIN WHAT MAKES YOUR BUSINESS DIFFERENT</h2>
        <p>
          What makes you unique? What part of your process makes things easier
          for your clients? Identify it and highlight it on your About page.
        </p>
        <p>
          This will help you stand out from competitors by addressing your
          specific clients&apos; wants and needs. Sometimes, it&apos;s something
          they didn&apos;t even know they wanted or needed.
        </p>
        <p>
          For example, a product photographer might offer a streamlined process
          where clients can ship their products directly to the studio,
          eliminating the need to travel. A wedding photographer might offer
          sneak peeks within 48 hours, giving couples photos to share with family
          and friends right away.
        </p>
        <p>
          Think about the little things you do that make working with you a
          better experience. Those details can make all the difference!
        </p>
      </section>

      <section>
        <h2>WRITE FOR YOUR IDEAL CLIENT</h2>
        <p>
          If you&apos;re a product photographer, write for businesses that sell
          tangible products. You don&apos;t need the fluff of overly creative
          language or industry jargon. Be straightforward and use language that
          speaks directly to your ideal client.
        </p>
        <p>
          Now, if you&apos;re offering photography to young, middle-class, newly
          engaged couples, your language can be a little more casual, like
          speaking to a friend.
        </p>
        <p>
          The goal is to make your visitors feel comfortable and understood.
          According to{' '}
          <a href="https://digital.gov/guides/plain-language/principles" target="_blank" rel="noreferrer">
            Digital.gov&apos;s plain language guidelines
          </a>
          , you should use language your audience understands and feels
          comfortable with. Your website should sound like you, but it should also
          speak to the people you want to attract.
        </p>
      </section>

      <section>
        <h2>CLEAR CALL TO ACTION</h2>
        <p>
          You&apos;ve heard me say it before, and I will keep repeating it over
          and over again. Don&apos;t assume your client is stupid, but assume
          they have eight other tabs open, just got a text on their phone, and
          have the TV on in the background. Make it as easy as possible for them
          to understand the next step.
        </p>
        <p>
          Whether it&apos;s viewing your portfolio, exploring your services, or
          filling out an inquiry form, tell them exactly where to go next.
          Include clear links or buttons so they don&apos;t have to search for
          your contact information.
        </p>
        <p>
          Your About page doesn&apos;t need to be long and complicated to
          generate inquiries and build trust. Focus on being genuine and real.
          Remember: the goal is to help potential clients understand who you are,
          what you do, and why they should work with you.
        </p>
        <p>
          <strong>
            Need help creating a website that connects with your ideal clients?{' '}
            <a href="/#contact" onClick={onContactNavigate}>Get in touch</a>
            {' '}and let&apos;s make it happen!
          </strong>
        </p>
      </section>

      <section className="blog-conclusion">
        <h2>Ready to connect with your ideal clients?</h2>
        <p>
          Let&apos;s create a website that tells your story and helps your
          business build trust.
        </p>
        <a className="primary-btn" href="/#contact" onClick={onContactNavigate}>
          Book a free website consultation
        </a>
      </section>
    </>
  );
}
