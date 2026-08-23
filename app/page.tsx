import {
  ArrowRight,
  Barcode,
  Check,
  ChevronRight,
  CircleCheck,
  Clock3,
  Download,
  ExternalLink,
  MapPin,
  PackageCheck,
  ScanLine,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
} from 'lucide-react'

const playUrl = 'https://play.google.com/store/apps/details?id=com.itsz.trackhub'

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <PackageCheck className="size-5" strokeWidth={2.5} />
    </span>
  )
}

function PhonePreview() {
  return (
    <div className="phone-wrap" aria-label="TrackHub app preview">
      <div className="phone-shadow" />
      <div className="phone">
        <div className="phone-speaker" />
        <div className="phone-screen">
          <div className="app-status"><span>9:41</span><span>● ● ▰</span></div>
          <div className="app-topbar"><div className="mini-logo"><PackageCheck className="size-4" /></div><strong>TrackHub</strong><span className="menu-dots">•••</span></div>
          <div className="app-welcome"><span>Good morning</span><strong>Track your parcel</strong></div>
          <div className="scan-card"><div className="scan-icon"><ScanLine className="size-6" /></div><div><strong>Scan barcode</strong><span>Use your camera to track</span></div><ChevronRight className="size-4 ml-auto text-muted-foreground" /></div>
          <div className="or-line"><span>or enter manually</span></div>
          <div className="barcode-input"><Barcode className="size-4 text-primary" /><span>Enter tracking number</span><ArrowRight className="size-4 ml-auto text-muted-foreground" /></div>
          <div className="recent-head"><strong>Recent parcels</strong><span>See all</span></div>
          <div className="parcel-item"><div className="parcel-icon"><Truck className="size-4" /></div><div><strong>CPR123456789</strong><span>In transit · Toronto, ON</span></div><CircleCheck className="size-4 ml-auto text-primary" /></div>
          <div className="parcel-item"><div className="parcel-icon soft"><MapPin className="size-4" /></div><div><strong>CPR987654321</strong><span>Delivered · Mississauga, ON</span></div><CircleCheck className="size-4 ml-auto text-primary" /></div>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand" aria-label="TrackHub home"><BrandMark /><span>Track<span>Hub</span></span></a>
          <nav className="desktop-nav" aria-label="Main navigation"><a href="#features">Features</a><a href="#how-it-works">How it works</a><a href="#privacy">Privacy</a></nav>
          <a className="header-download" href={playUrl} target="_blank" rel="noreferrer">Get the app <ExternalLink className="size-3.5" /></a>
        </div>
      </header>

      <section id="top" className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> Simple parcel tracking for Canada</div>
            <h1>Know where your parcel is. <em>Right now.</em></h1>
            <p className="hero-lede">TrackHub makes Purolator tracking simple. Check your Purolator package, parcel, or shipment status from the moment it leaves to the moment it arrives.</p>
            <div className="hero-actions"><a className="play-button" href={playUrl} target="_blank" rel="noreferrer"><span className="play-icon">▶</span><span><small>Available on</small><strong>Google Play</strong></span><ArrowRight className="size-4 ml-3" /></a><a className="text-link" href="#how-it-works">See how it works <ArrowRight className="size-4" /></a></div>
            <div className="hero-note"><ShieldCheck className="size-4" /> Your tracking history stays on your device.</div>
          </div>
          <div className="hero-visual"><div className="visual-label label-one"><ScanLine className="size-4" /><span>Scan & track</span></div><div className="visual-label label-two"><Clock3 className="size-4" /><span>Stay up to date</span></div><PhonePreview /></div>
        </div>
        <div className="hero-bottom container"><span>Built for everyday deliveries</span><div className="mini-trust"><Check className="size-3.5" /> Fast to use</div><div className="mini-trust"><Check className="size-3.5" /> No account required</div><div className="mini-trust"><Check className="size-3.5" /> Privacy-minded</div></div>
      </section>

      <section id="features" className="section features-section"><div className="container"><div className="section-intro"><span className="section-kicker">A clearer delivery day</span><h2>Everything you need to stay in the loop.</h2><p>One focused app for checking a parcel, saving a barcode, and getting on with your day.</p></div><div className="feature-grid"><article className="feature-card feature-main"><div className="feature-icon"><ScanLine /></div><h3>Scan it. Find it.</h3><p>Point your camera at a Purolator barcode and get tracking information without typing a long Purolator tracking number.</p><div className="scan-visual"><span className="scan-corner tl" /><span className="scan-corner tr" /><span className="scan-corner bl" /><span className="scan-corner br" /><Barcode className="size-28" /></div></article><article className="feature-card"><div className="feature-icon"><Clock3 /></div><h3>Keep an eye on every update.</h3><p>See your Purolator delivery status and follow your shipment journey in one calm, uncluttered view.</p><div className="status-line"><span className="status-pulse" /><span>In transit</span><span className="status-line-fill" /><span className="status-time">Just now</span></div></article><article className="feature-card"><div className="feature-icon"><ShieldCheck /></div><h3>Your history, your device.</h3><p>Saved barcodes remain locally on your phone. You are in control of what stays and what goes.</p><div className="privacy-stamp"><ShieldCheck className="size-5" /><span>Local-first<br /><strong>by design</strong></span></div></article></div></div></section>

      <section id="how-it-works" className="section steps-section"><div className="container steps-layout"><div className="section-intro"><span className="section-kicker">Three easy steps</span><h2>From barcode to doorstep.</h2><p>No sign-up, no clutter, no guesswork. Just the information you need.</p><a className="outline-button" href={playUrl} target="_blank" rel="noreferrer">Download TrackHub <Download className="size-4" /></a></div><div className="steps-list"><div className="step"><span className="step-number">01</span><div><h3>Open TrackHub</h3><p>Launch the app whenever you want to check a delivery.</p></div><Smartphone className="step-icon" /></div><div className="step"><span className="step-number">02</span><div><h3>Scan or enter your barcode</h3><p>Use your camera or type in the tracking number manually.</p></div><Barcode className="step-icon" /></div><div className="step"><span className="step-number">03</span><div><h3>See the latest status</h3><p>Get the current tracking details directly from Purolator&apos;s public service.</p></div><MapPin className="step-icon" /></div></div></div></section>

      <section className="trust-section"><div className="container trust-box"><div className="trust-mark"><Sparkles className="size-5" /></div><div><h2>Made to be useful, not noisy.</h2><p>TrackHub is an independent Purolator parcel tracker built for quick, straightforward shipment tracking. No account is needed, and your saved barcode history stays on your device.</p></div><a href="#privacy" className="text-link">Read our privacy policy <ArrowRight className="size-4" /></a></div></section>

      <section className="download-section"><div className="container download-inner"><div><span className="section-kicker">Ready when your parcel is</span><h2>Track less anxiously.<br /><em>Download TrackHub.</em></h2></div><a className="play-button light" href={playUrl} target="_blank" rel="noreferrer"><span className="play-icon">▶</span><span><small>Available on</small><strong>Google Play</strong></span><ArrowRight className="size-4 ml-3" /></a></div></section>

      <section id="privacy" className="privacy-section"><div className="container privacy-layout"><div className="privacy-heading"><span className="section-kicker">Privacy & consent</span><h2>Clear by design.</h2><p>Last updated August 12, 2026</p></div><div className="privacy-copy"><p><strong>TrackHub – Purolator Tracking</strong> is an independent application designed to help users track Purolator shipments.</p><h3>App usage & privacy</h3><p>TrackHub does not collect, store on its own servers, or share your tracking history or personal information with third parties. Your tracking barcode history is stored locally on your device only and you can delete saved barcodes at any time from within the app. Tracking information is retrieved directly from publicly available Purolator tracking services each time you search; TrackHub does not cache or store tracking results on its servers.</p><h3>Independent application</h3><p>TrackHub is unofficial and is not affiliated with, endorsed by, sponsored by, or otherwise associated with Purolator Inc.</p><h3>Advertising & user consent</h3><p>To support development and maintenance, TrackHub displays advertisements provided by Google AdMob. Google and its advertising partners may collect and process certain information, including device identifiers, IP address, approximate location, advertising identifiers, and other information necessary to provide, measure, and improve advertising services.</p><div className="privacy-callout"><ShieldCheck className="size-5" /><span>TrackHub is not affiliated with Purolator Inc. Purolator® is a registered trademark of Purolator Inc. All trademarks and brand names belong to their respective owners.</span></div></div></div></section>

      <footer className="site-footer"><div className="container footer-inner"><a href="#top" className="brand"><BrandMark /><span>Track<span>Hub</span></span></a><p>Independent parcel tracking for everyday deliveries.</p><div className="footer-links"><a href="#privacy">Privacy policy</a><a href="/app-ads.txt">app-ads.txt</a><a href={playUrl} target="_blank" rel="noreferrer">Google Play <ExternalLink className="size-3" /></a></div><small>© 2026 TrackHub. An independent application.</small></div></footer>
    </main>
  )
}
