function GitHubButton() {
  return (
    <div className="cta-row">
      <a
        href="https://github.com/FeyJensen/Pinterest-Board-Photo-Saver"
        target="_blank"
        rel="noreferrer"
        className="primary-btn"
      >
        View on GitHub <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}

export default function PinterestPhotoDownloaderPage() {
  return (
    <main className="skye-dog-page pinterest-project-page">
      <section className="pinterest-project-intro">
        <div className="skye-dog-copy">
          <span className="eyebrow">Software project</span>
          <h1>Pinterest Photo Downloader</h1>
          <p>
            I use Pinterest boards to collect inspiration, and I built this
            macOS app to save those images together in a folder on my computer.
          </p>
          <GitHubButton />
        </div>
        <div className="pinterest-project-visual">
          <img
            src="/assets/photos/pinterest-photo-downloader.webp"
            alt="Pinterest Photo Saver app showing fields for a board link and destination folder"
            width="1482"
            height="1422"
          />
        </div>
      </section>

      <section className="pinterest-project-details">
        <div className="pinterest-project-details-inner">
          <img
            src="/assets/photos/pinterest-project-workspace.webp"
            alt="A person using a laptop at a desk"
            width="1200"
            height="800"
            loading="lazy"
          />
          <div>
            <h2>How it works</h2>
            <ol>
              <li>Paste a link to a public Pinterest board.</li>
              <li>Choose a folder on your computer.</li>
              <li>Click <strong>Save my photos</strong> and follow the download progress.</li>
            </ol>
            <p>
              The app saves photos to your chosen folder and skips images already
              saved there. For video and story pins, it saves the available cover
              image. Only public boards are supported.
            </p>
            <p>Download only images you have permission to save and use.</p>
            <GitHubButton />
          </div>
        </div>
      </section>

      <section className="pinterest-project-technical">
        <h2>Behind the project</h2>
        <p>
          I built the app with Python and Tkinter for the front end. It validates the board link and destination folder, then
          retrieves public board data over HTTPS, including additional pages
          of pins when available.
        </p>
        <p>
          The downloader identifies each pin, skips duplicates and previously
          saved files, and tries to download the original image before falling
          back to an available preview. It checks the downloaded file type
          before saving it.
        </p>
        <p>
          Downloads run on a background thread so the interface stays
          responsive, while a queue sends progress updates back to the
          interface. The app reports failures and warns when it can't
          retrieve the entire board.
        </p>
        <GitHubButton />
      </section>
    </main>
  );
}
