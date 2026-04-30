/* global React, IconButton */

function Footer() {
  return (
    <footer className="uc-footer">
      <div className="uc-footer__inner">
        <div className="uc-footer__by">
          <img src="../../assets/bas.jpeg" alt="Bas Berkhout" />
          <div>
            <div className="uc-footer__name">Bas Berkhout</div>
            <div className="uc-footer__role">Senior Cloud Engineer · Co-founder, IPMHub.io</div>
          </div>
        </div>
        <div className="uc-footer__channels">
          <IconButton icon="github"   label="GitHub" />
          <IconButton icon="linkedin" label="LinkedIn" />
          <IconButton icon="rss"      label="RSS" />
          <IconButton icon="mail"     label="Email" />
        </div>
      </div>
    </footer>
  );
}

window.Footer = Footer;
