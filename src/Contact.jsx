import gsap from "gsap";
import { useRef, useState, useEffect } from "react";


export function Contact() {
  const ref = useRef(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact__label,.contact__heading,.contact__sub", {
        scrollTrigger: { trigger: ".contact", start: "top 70%" },
        y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: "power4"
      });
      gsap.from(".contact__form-wrap", {
        scrollTrigger: { trigger: ".contact__form-wrap", start: "top 75%" },
        y: 60, opacity: 0, duration: 1, ease: "power4"
      });
      gsap.from(".contact__info-item", {
        scrollTrigger: { trigger: ".contact__info", start: "top 75%" },
        x: -40, opacity: 0, stagger: 0.12, duration: 0.9, ease: "power4"
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="contact section" ref={ref}>
      <div className="contact__blob contact__blob--1" />
      <div className="contact__blob contact__blob--2" />
      <div className="container">
        <div className="contact__label section-label">Get In Touch</div>
        <h2 className="contact__heading section-heading">Let's build something <em>great</em></h2>
        <p className="contact__sub">Have a project in mind? I'd love to hear about it.</p>
        <div className="contact__grid">
          <div className="contact__info">
            <div className="contact__info-item">
              <span className="contact__info-icon">✉</span>
              <div>
                <strong>Email</strong>
                <a href="mailto:praveenptf@gmail.com">praveenptf@gmail.com</a>
              </div>
            </div>
            <div className="contact__info-item">
              <span className="contact__info-icon">⚡</span>
              <div>
                <strong>Response Time</strong>
                <span>Within 24 hours</span>
              </div>
            </div>
            <div className="contact__info-item">
              <span className="contact__info-icon">◉</span>
              <div>
                <strong>Status</strong>
                <span className="contact__available">Available for work</span>
              </div>
            </div>
            <div className="contact__socials">
              {["GitHub", "LinkedIn", "Twitter", "Dribbble"].map(s => (
                <a key={s} href="#" className="contact__social">{s}</a>
              ))}
            </div>
          </div>
          <div className="contact__form-wrap">
            {sent ? (
              <div className="contact__success">
                <span>✦</span>
                <h3>Message sent!</h3>
                <p>I'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label>Name</label>
                    <input type="text" placeholder="Your name" required />
                  </div>
                  <div className="contact__field">
                    <label>Email</label>
                    <input type="email" placeholder="your@email.com" required />
                  </div>
                </div>
                <div className="contact__field">
                  <label>Subject</label>
                  <input type="text" placeholder="What's this about?" required />
                </div>
                <div className="contact__field">
                  <label>Message</label>
                  <textarea rows={5} placeholder="Tell me about your project..." required />
                </div>
                <button type="submit" className="btn btn--primary btn--full">
                  <span>Send Message</span><i>→</i>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
