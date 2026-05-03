import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AedifyHQ | AI-Powered Websites & Business Automation',
  description: 'AedifyHQ builds AI-powered websites, chatbots, and business automation for SMBs. Build. Automate. Elevate. Book a free consultation today.',
}

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-dark">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-dark-bg/80 backdrop-blur-md border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-text-primary">AedifyHQ</div>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#services" className="text-text-secondary hover:text-text-primary transition">Services</a>
            <a href="#how-it-works" className="text-text-secondary hover:text-text-primary transition">How It Works</a>
            <a href="#plans" className="text-text-secondary hover:text-text-primary transition">Plans</a>
            <a href="#about" className="text-text-secondary hover:text-text-primary transition">About</a>
            <a href="#contact" className="text-text-secondary hover:text-text-primary transition">Contact</a>
            <button className="bg-accent-blue hover:bg-accent-blue-hover text-white px-6 py-2 rounded-lg transition">
              Book a Free Consultation
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Build. Automate.<br />
            <span className="text-accent-blue">Elevate.</span>
          </h1>
          <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
            AI-powered websites, automation, and intelligent solutions that grow with your business.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button className="bg-accent-blue hover:bg-accent-blue-hover text-white px-8 py-3 rounded-lg font-semibold transition">
              Get Started
            </button>
            <button className="border border-text-primary hover:bg-dark-surface text-text-primary px-8 py-3 rounded-lg font-semibold transition">
              See Our Work
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="bg-dark-surface border border-dark-border p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-accent-blue mb-2">50+</div>
            <div className="text-text-secondary">Businesses Served</div>
          </div>
          <div className="bg-dark-surface border border-dark-border p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-accent-blue mb-2">5x</div>
            <div className="text-text-secondary">Average ROI</div>
          </div>
          <div className="bg-dark-surface border border-dark-border p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-accent-blue mb-2">24/7</div>
            <div className="text-text-secondary">AI Availability</div>
          </div>
          <div className="bg-dark-surface border border-dark-border p-6 rounded-lg text-center">
            <div className="text-3xl font-bold text-accent-blue mb-2">Days</div>
            <div className="text-text-secondary">Not Months to Deploy</div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center">
          We Build Systems That<br />
          <span className="text-accent-blue">Automate, Scale, and Win.</span>
        </h2>
        <p className="text-lg text-text-secondary text-center max-w-3xl mx-auto mb-12">
          AedifyHQ is an AI-powered business technology company on a mission to make intelligent automation accessible to every business. From AI-powered websites to full workflow automation — we Build your digital presence, Automate your operations, and Elevate your growth.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-dark-surface border border-dark-border p-8 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Production-Grade, Not Proof-of-Concept</h3>
            <p className="text-text-secondary">
              Every solution is battle-tested, monitored, and built for scale — not a demo that stalls when it matters most.
            </p>
          </div>
          <div className="bg-dark-surface border border-dark-border p-8 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Weeks, Not Quarters</h3>
            <p className="text-text-secondary">
              Rapid deployment, transparent timelines, and zero disruption — from kickoff to live in record time.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
          Three Pillars.<br />
          <span className="text-accent-blue">One Powerful Platform.</span>
        </h2>
        <p className="text-lg text-text-secondary text-center max-w-2xl mx-auto mb-12">
          Every service we offer is built around your specific business needs — from first impression to full automation.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Build Card */}
          <div className="bg-dark-surface border border-dark-border hover:border-accent-blue p-8 rounded-lg transition">
            <div className="text-4xl mb-4">🏗️</div>
            <h3 className="text-2xl font-bold mb-2">Build</h3>
            <p className="text-text-secondary mb-4">AI-Powered Websites & Digital Presence</p>
            <p className="text-text-secondary mb-6">
              Modern, responsive websites with built-in AI assistants, lightning-fast AWS hosting, free SSL, and rapid delivery.
            </p>
            <ul className="space-y-2 mb-6">
              <li className="text-text-secondary">✓ Custom website design</li>
              <li className="text-text-secondary">✓ Built-in AI assistant</li>
              <li className="text-text-secondary">✓ AWS S3 + CloudFront hosting</li>
              <li className="text-text-secondary">✓ Free SSL certificate</li>
              <li className="text-text-secondary">✓ Mobile responsive</li>
            </ul>
            <a href="#" className="text-accent-blue hover:text-accent-blue-hover font-semibold">Learn more →</a>
          </div>

          {/* Automate Card */}
          <div className="bg-dark-surface border border-dark-border hover:border-accent-blue p-8 rounded-lg transition">
            <div className="text-4xl mb-4">⚙️</div>
            <h3 className="text-2xl font-bold mb-2">Automate</h3>
            <p className="text-text-secondary mb-4">AI Agents, Chatbots & Workflow Automation</p>
            <p className="text-text-secondary mb-6">
              Replace repetitive manual work with intelligent AI agents that handle customer communication, lead capture, CRM updates, and business workflows — 24/7.
            </p>
            <ul className="space-y-2 mb-6">
              <li className="text-text-secondary">✓ AI chatbots & voice assistants</li>
              <li className="text-text-secondary">✓ CRM integration</li>
              <li className="text-text-secondary">✓ Email & workflow automation</li>
              <li className="text-text-secondary">✓ Lead capture & nurturing</li>
              <li className="text-text-secondary">✓ Google Workspace setup</li>
            </ul>
            <a href="#" className="text-accent-blue hover:text-accent-blue-hover font-semibold">Learn more →</a>
          </div>

          {/* Elevate Card */}
          <div className="bg-dark-surface border border-dark-border hover:border-accent-blue p-8 rounded-lg transition">
            <div className="text-4xl mb-4">📈</div>
            <h3 className="text-2xl font-bold mb-2">Elevate</h3>
            <p className="text-text-secondary mb-4">Business Optimization & AI Strategy</p>
            <p className="text-text-secondary mb-6">
              Go beyond the basics. Get AI-driven insights, SEO optimization, analytics dashboards, and custom AI solutions tailored to your unique business goals.
            </p>
            <ul className="space-y-2 mb-6">
              <li className="text-text-secondary">✓ SEO optimization</li>
              <li className="text-text-secondary">✓ Analytics & reporting</li>
              <li className="text-text-secondary">✓ Custom AI agent development</li>
              <li className="text-text-secondary">✓ Business process optimization</li>
              <li className="text-text-secondary">✓ Ongoing AI strategy</li>
            </ul>
            <a href="#" className="text-accent-blue hover:text-accent-blue-hover font-semibold">Learn more →</a>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
          From Idea to Live<br />
          <span className="text-accent-blue">in Days — Not Months.</span>
        </h2>
        <div className="grid md:grid-cols-4 gap-8 mt-12">
          <div className="text-center">
            <div className="text-4xl font-bold text-accent-blue mb-4">01</div>
            <h3 className="text-xl font-bold mb-2">Tell Us What You Need</h3>
            <p className="text-text-secondary">One conversation. Tell us your goals, your industry, and what you want to automate.</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-accent-blue mb-4">02</div>
            <h3 className="text-xl font-bold mb-2">We Plan & Design</h3>
            <p className="text-text-secondary">Our AI platform generates your custom plan — website design, automation architecture, and deployment strategy.</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-accent-blue mb-4">03</div>
            <h3 className="text-xl font-bold mb-2">We Build & Deploy</h3>
            <p className="text-text-secondary">Your website and automation systems go live on enterprise-grade AWS infrastructure.</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-accent-blue mb-4">04</div>
            <h3 className="text-xl font-bold mb-2">You Grow</h3>
            <p className="text-text-secondary">Your custom AI assistant handles customer questions 24/7 while your automated workflows run silently.</p>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
          Flexible Plans for<br />
          <span className="text-accent-blue">Every Business.</span>
        </h2>
        <p className="text-lg text-text-secondary text-center max-w-2xl mx-auto mb-12">
          No hidden fees. No one-size-fits-all packages. Just the right solution for your specific needs.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-dark-surface border border-dark-border p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-2">Get Online Fast</h3>
            <p className="text-text-secondary mb-6">For businesses ready to establish their digital presence</p>
            <ul className="space-y-3 mb-8">
              <li className="text-text-secondary">✓ Template website</li>
              <li className="text-text-secondary">✓ AWS hosting + SSL</li>
              <li className="text-text-secondary">✓ Custom AI assistant</li>
              <li className="text-text-secondary">✓ Mobile responsive</li>
              <li className="text-text-secondary">✓ Monthly maintenance</li>
            </ul>
            <button className="w-full border border-text-primary hover:bg-dark-bg text-text-primary px-6 py-2 rounded-lg transition">
              Get a Quote
            </button>
          </div>

          <div className="bg-dark-surface border-2 border-accent-blue p-8 rounded-lg relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-accent-amber text-dark-bg px-4 py-1 rounded-full text-sm font-bold">
              Most Popular
            </div>
            <h3 className="text-2xl font-bold mb-2">Grow Your Business</h3>
            <p className="text-text-secondary mb-6">For businesses ready to automate and scale</p>
            <ul className="space-y-3 mb-8">
              <li className="text-text-secondary">✓ Custom website design</li>
              <li className="text-text-secondary">✓ AWS hosting + SSL</li>
              <li className="text-text-secondary">✓ Custom AI assistant</li>
              <li className="text-text-secondary">✓ CRM integration</li>
              <li className="text-text-secondary">✓ Priority support</li>
              <li className="text-text-secondary">✓ Monthly maintenance</li>
            </ul>
            <button className="w-full bg-accent-blue hover:bg-accent-blue-hover text-white px-6 py-2 rounded-lg transition font-semibold">
              Get a Quote
            </button>
          </div>

          <div className="bg-dark-surface border border-dark-border p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-2">Full AI Transformation</h3>
            <p className="text-text-secondary mb-6">For businesses ready for complete AI-powered operations</p>
            <ul className="space-y-3 mb-8">
              <li className="text-text-secondary">✓ Custom design + advanced AI</li>
              <li className="text-text-secondary">✓ AWS hosting + SSL</li>
              <li className="text-text-secondary">✓ Advanced AI assistant</li>
              <li className="text-text-secondary">✓ Full CRM + automation</li>
              <li className="text-text-secondary">✓ SEO optimization</li>
              <li className="text-text-secondary">✓ Analytics dashboard</li>
              <li className="text-text-secondary">✓ Priority support</li>
            </ul>
            <button className="w-full border border-text-primary hover:bg-dark-bg text-text-primary px-6 py-2 rounded-lg transition">
              Get a Quote
            </button>
          </div>
        </div>
        <p className="text-center text-text-secondary mt-12">
          Every plan is customized to your business. Book a free 15-minute consultation and get a transparent quote — no pressure, no surprises.
        </p>
        <div className="text-center mt-8">
          <button className="bg-accent-blue hover:bg-accent-blue-hover text-white px-8 py-3 rounded-lg font-semibold transition">
            Book My Free Consultation →
          </button>
        </div>
      </section>

      {/* Trust Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold mb-12 text-center">Why Businesses Choose AedifyHQ</h2>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="bg-dark-surface border border-dark-border p-8 rounded-lg">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-bold mb-2">Enterprise-Grade Security</h3>
            <p className="text-text-secondary">AWS-hosted infrastructure with SSL, CloudFront CDN, and enterprise security baked in.</p>
          </div>
          <div className="bg-dark-surface border border-dark-border p-8 rounded-lg">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-2">Lightning-Fast Delivery</h3>
            <p className="text-text-secondary">Your website can be live in days — not weeks or months. We move at the speed of your ambition.</p>
          </div>
          <div className="bg-dark-surface border border-dark-border p-8 rounded-lg">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold mb-2">AI-First by Design</h3>
            <p className="text-text-secondary">Every solution is built with AI at its core — not added as an afterthought or a plugin.</p>
          </div>
          <div className="bg-dark-surface border border-dark-border p-8 rounded-lg">
            <div className="text-4xl mb-4">📞</div>
            <h3 className="text-xl font-bold mb-2">Real Support</h3>
            <p className="text-text-secondary">You get Gerardo — the founder — not a ticket system. Direct access, real answers, real accountability.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
          Ready to Build Smarter?<br />
          <span className="text-accent-blue">Let's Talk.</span>
        </h2>
        <p className="text-lg text-text-secondary text-center max-w-2xl mx-auto mb-12">
          Book a free 15-minute consultation. No pressure, no sales pitch — just a real conversation about what AI can do for your business.
        </p>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6">Contact Info</h3>
            <div className="space-y-4 text-text-secondary">
              <p>📧 contact@aedifyhq.com</p>
              <p>🌐 aedifyhq.com</p>
              <p>📍 Kansas City, MO — Serving Businesses Nationwide</p>
              <div className="flex gap-4 mt-6">
                <a href="#" className="text-accent-blue hover:text-accent-blue-hover">Instagram</a>
                <a href="#" className="text-accent-blue hover:text-accent-blue-hover">LinkedIn</a>
                <a href="#" className="text-accent-blue hover:text-accent-blue-hover">TikTok</a>
                <a href="#" className="text-accent-blue hover:text-accent-blue-hover">YouTube</a>
              </div>
            </div>
          </div>
          <div className="bg-dark-surface border border-dark-border p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Book a Free 15-Minute Consultation</h3>
            <p className="text-text-secondary mb-6">
              Pick a time that works for you. We'll discuss your goals and show you exactly how AedifyHQ can help.
            </p>
            <button className="w-full bg-accent-blue hover:bg-accent-blue-hover text-white px-6 py-3 rounded-lg font-semibold transition">
              Book My Consultation
            </button>
            <p className="text-text-secondary text-sm mt-4">Usually responds within 1 business hour.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-surface border-t border-dark-border mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-text-secondary">
                <li><a href="#" className="hover:text-text-primary transition">About</a></li>
                <li><a href="#" className="hover:text-text-primary transition">Services</a></li>
                <li><a href="#" className="hover:text-text-primary transition">Plans</a></li>
                <li><a href="#" className="hover:text-text-primary transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-text-secondary">
                <li><a href="#" className="hover:text-text-primary transition">Websites</a></li>
                <li><a href="#" className="hover:text-text-primary transition">AI Automation</a></li>
                <li><a href="#" className="hover:text-text-primary transition">AI Assistants</a></li>
                <li><a href="#" className="hover:text-text-primary transition">Google Workspace</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2 text-text-secondary">
                <li><a href="#" className="hover:text-text-primary transition">Free Audit</a></li>
                <li><a href="#" className="hover:text-text-primary transition">Book Consultation</a></li>
                <li><a href="#" className="hover:text-text-primary transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-text-primary transition">Terms</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-text-secondary">
                <li><a href="mailto:contact@aedifyhq.com" className="hover:text-text-primary transition">contact@aedifyhq.com</a></li>
                <li><a href="#" className="hover:text-text-primary transition">aedifyhq.com</a></li>
                <li>Kansas City, MO</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-dark-border pt-8 flex justify-between items-center text-text-secondary text-sm">
            <p>© 2026 AedifyHQ LLC. All rights reserved.</p>
            <p>Powered by AWS | Built with AI</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
