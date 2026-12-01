
import './BrandSection.css';

function BrandSection() {
  return (
    <section className="brand-section">
      <div className="brand-content">

        <h1 className="brand-logo">
          <span className="brand-icon">&lt;/&gt;</span>
          DevConnect
        </h1>

        <div className="brand-message">
          <p className="brand-eyebrow">YOUR DEVELOPER COMMUNITY</p>

          <h2>
            Connect.
            <br />
            Collaborate.
            <br />
            Build Together.
          </h2>

          <p className="brand-description">
            Meet developers, share ideas, collaborate on
            projects, and grow together.
          </p>
        </div>

        <div className="developer-illustration">
          <div className="floating-card floating-card-top">
            <span> &lt;/&gt; </span>
            <p>Code. Create. Connect.</p>
          </div>

          <div className="laptop">
            <div className="laptop-screen">
              <div className="laptop-toolbar">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="code-content">
                <p><span>const</span> developer = {'{'}</p>
                <p>&nbsp; name: <span>"You"</span>,</p>
                <p>&nbsp; passion: <span>"Building"</span>,</p>
                <p>&nbsp; community: <span>"DevConnect"</span></p>
                <p>{'}'};</p>
              </div>
            </div>

            <div className="laptop-base"></div>
          </div>

          <div className="floating-card floating-card-bottom">
            <span className="online-dot"></span>
            Developers are building together
          </div>
        </div>

        <p className="brand-footer">
          Built for developers, by developers.
        </p>

      </div>
    </section>
  );
}

export default BrandSection;
