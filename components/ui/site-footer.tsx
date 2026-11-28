export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="footer-logo" href="/" aria-label="R V Maritime home">
              <img src="/assets/rv-maritime-logo.jpeg" alt="R V Maritime Private Limited logo" />
            </a>
            <p>Single-window marine services, engineering assistance, ship recycling coordination, spares, chandling, and vessel support across Indian ports.</p>
          </div>
          <div className="footer-links" aria-label="Footer navigation">
            <div>
              <h2>Company</h2>
              <a href="/about">About R V Maritime</a>
              <a href="/#certifications">Certifications</a>
              <a href="/#services">Services</a>
              <a href="/#coverage">Coverage</a>
              <a href="/#contact">Contact</a>
            </div>
            <div>
              <h2>Services</h2>
              <a href="/#services">Ship agency</a>
              <a href="/#recycling">Ship recycling</a>
              <a href="/#services">Marine spares</a>
              <a href="/#services">Ship chandling</a>
            </div>
          </div>
          <div className="footer-contact">
            <span>Need vessel support?</span>
            <p>Share the vessel name, port, ETA, and scope of work for a quick service plan.</p>
            <a className="footer-cta" href="/#contact">Send Enquiry</a>
            <div className="footer-social-links">
              <a href="https://www.linkedin.com/company/r-v-maritime/" target="_blank" rel="noopener noreferrer" aria-label="R V Maritime on LinkedIn">
                LinkedIn
              </a>
              <a href="https://wa.me/919099181515" target="_blank" rel="noopener noreferrer" aria-label="Contact R V Maritime on WhatsApp">
                WhatsApp
              </a>
              <a href="mailto:rvm@rvmaritime.com">Email</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 R V Maritime Private Limited. First draft website content for review.</p>
          <p>ISO 9001 · ISO 14001 · ISO 45001 · Marine agency · Ship recycling</p>
        </div>
      </div>
    </footer>
  );
}
