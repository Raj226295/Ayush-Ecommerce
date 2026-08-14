import { useEffect, useRef, useState } from 'react'
import './App.css'

const assets = {
  logo: '/ayush-assets/logo-2026.png',
  wordmark: '/ayush-assets/ayush-wordmark.png',
  ribbon: '/ayush-assets/ribbon.png',
  heroBanner: '/ayush-assets/hero-banner.png',
  introShowcase: '/ayush-assets/intro-showcase-2026.png',
  showcaseBg: '/ayush-assets/showcase-bg.png',
  bhujiaPack: '/ayush-assets/bhujia-pack-2026.png',
  balloonPack: '/ayush-assets/balloon-pack-2026.png',
  paneerBhujia: '/ayush-assets/paneer-bhujia.png',
  kurseelaChanachur: '/ayush-assets/kurseela-chanachur.png',
  mixturePack: '/ayush-assets/mixture-pack.png',
  nimbuBhujia: '/ayush-assets/nimbu-bhujia.png',
  matarPack: '/ayush-assets/matar-pack.png',
  sattuPack: '/ayush-assets/sattu-pack.png',
  aboutSection: '/ayush-assets/about-section.png',
  modeCards: '/ayush-assets/mode-cards.png',
  storyBanner: '/ayush-assets/story-banner.png',
  footerReference: '/ayush-assets/footer-reference.png',
  socialFacebook: '/ayush-assets/social-facebook.png',
  socialInstagram: '/ayush-assets/social-instagram.png',
  socialWhatsapp: '/ayush-assets/social-whatsapp.png',
  socialYoutube: '/ayush-assets/social-youtube.png',
}

const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const featuredProducts = [
  {
    id: 'matar',
    name: 'Katarrr Matar',
    size: '150g',
    price: 25,
    image: assets.matarPack,
  },
  {
    id: 'bhujia',
    name: 'Bhujia',
    size: '150g',
    price: 25,
    image: assets.bhujiaPack,
  },
  {
    id: 'mixture',
    name: 'Mixture',
    size: '150g',
    price: 25,
    image: assets.mixturePack,
  },
  {
    id: 'sattu',
    name: 'Ayush Sattu',
    size: '500g',
    price: 65,
    image: assets.sattuPack,
  },
]

const showcaseDesktopRegions = [
  {
    product: { left: 6.4, top: 47.9, width: 18.8, height: 31.4 },
    heart: { left: 23.2, top: 53.3 },
    cart: { left: 10.2, top: 77.7, width: 9.4, height: 3.5 },
  },
  {
    product: { left: 27.4, top: 47.9, width: 18.6, height: 31.4 },
    heart: { left: 46.4, top: 53.3 },
    cart: { left: 33.0, top: 77.7, width: 9.4, height: 3.5 },
  },
  {
    product: { left: 50.3, top: 47.9, width: 18.6, height: 31.4 },
    heart: { left: 72.8, top: 53.3 },
    cart: { left: 56.0, top: 77.7, width: 9.4, height: 3.5 },
  },
  {
    product: { left: 74.0, top: 47.9, width: 19.8, height: 31.4 },
    heart: { left: 95.5, top: 53.3 },
    cart: { left: 79.5, top: 77.7, width: 9.4, height: 3.5 },
  },
]

const showcaseFeatureRegion = { left: 36.4, top: 18.8, width: 27.2, height: 25.5 }
const showcaseExploreRegion = { left: 41.2, top: 81.8, width: 17.4, height: 5 }

const getShowcaseRegionStyle = (region) => ({
  '--left': `${region.left}%`,
  '--top': `${region.top}%`,
  ...(region.width ? { '--width': `${region.width}%` } : {}),
  ...(region.height ? { '--height': `${region.height}%` } : {}),
})

const bestsellerProducts = [
  featuredProducts[3],
  featuredProducts[0],
  {
    id: 'nimbu-bhujia',
    name: 'Nimbu Bhujia',
    size: '200g',
    price: 35,
    image: assets.nimbuBhujia,
  },
  featuredProducts[2],
  {
    id: 'kurseela-chanachur',
    name: 'Kursela Chanachur',
    size: '200g',
    price: 35,
    image: assets.kurseelaChanachur,
  },
  {
    id: 'paneer-bhujia',
    name: 'Paneer Bhujia',
    size: '200g',
    price: 35,
    image: assets.paneerBhujia,
  },
]

const trustBenefits = [
  {
    icon: 'leaf',
    title: '100% Pure Ingredients',
    text: 'No artificial colors & flavors',
  },
  {
    icon: 'shield',
    title: 'Hygienically Processed',
    text: 'Clean & safe production',
  },
  {
    icon: 'droplet',
    title: 'No Added Preservatives',
    text: '0% maida & harmful chemicals',
  },
  {
    icon: 'truck',
    title: 'Pan India Delivery',
    text: 'Fast & reliable shipping',
  },
]

const footerSections = [
  {
    key: 'quick-links',
    title: 'Quick Links',
    items: [
      { label: 'Home', href: '#home' },
      { label: 'Products', href: '#products', kind: 'section', target: 'products' },
      { label: 'About Us', href: '/about', kind: 'route', target: '/about' },
      { label: 'Quality', href: '#story', kind: 'section', target: 'story' },
      { label: 'Retail Mode', href: '#modes', kind: 'mode', target: 'retail' },
      { label: 'Wholesale Mode', href: '#modes', kind: 'mode', target: 'wholesale' },
      { label: 'Contact Us', href: '#contact', kind: 'section', target: 'contact' },
    ],
  },
  {
    key: 'our-products',
    title: 'Our Products',
    items: [
      { label: 'Sattu', href: '#products', kind: 'product', target: 'sattu' },
      { label: 'Paneer Bhujia', href: '#bestsellers', kind: 'product', target: 'paneer-bhujia' },
      { label: 'Nimbu Bhujia', href: '#bestsellers', kind: 'product', target: 'nimbu-bhujia' },
      { label: 'Katarr Matar', href: '#products', kind: 'product', target: 'matar' },
      {
        label: 'Kursela Chanachur',
        href: '#bestsellers',
        kind: 'product',
        target: 'kurseela-chanachur',
      },
      { label: 'Mixture', href: '#products', kind: 'product', target: 'mixture' },
      { label: 'Bhujia', href: '#products', kind: 'product', target: 'bhujia' },
      { label: 'Diet Chidwa', href: '#products', kind: 'coming-soon' },
    ],
  },
  {
    key: 'customer-care',
    title: 'Customer Care',
    items: [
      { label: 'Help Center', href: '#contact', kind: 'support' },
      { label: 'Shipping Policy', href: '#contact', kind: 'support' },
      { label: 'Return Policy', href: '#contact', kind: 'support' },
      { label: 'Terms & Conditions', href: '#contact', kind: 'support' },
      { label: 'Privacy Policy', href: '#contact', kind: 'support' },
      { label: 'Order Tracking', href: '#contact', kind: 'order-tracking' },
    ],
  },
]

const contactDetails = [
  {
    icon: 'phone',
    line1: '+91 12345 67890',
    line2: 'Mon - Sat: 9AM to 6PM',
    href: 'tel:+911234567890',
  },
  {
    icon: 'mail',
    line1: 'info@ayushkursela.com',
    line2: 'We reply within 24hrs',
    href: 'mailto:info@ayushkursela.com',
  },
  {
    icon: 'pin',
    line1: 'Ayush Kursela, India',
    line2: 'Bihar, India - 852123',
    href: 'https://www.google.com/maps/search/?api=1&query=Ayush%20Kursela%20Bihar%20852123',
    newTab: true,
  },
]

const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/search/top?q=Ayush%20Kursela',
    image: assets.socialFacebook,
    className: 'social-link--facebook',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/explore/tags/ayushkursela/',
    image: assets.socialInstagram,
    className: 'social-link--instagram',
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/911234567890?text=Hello%20Ayush%20Kursela',
    image: assets.socialWhatsapp,
    className: 'social-link--whatsapp',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/results?search_query=Ayush+Kursela',
    image: assets.socialYoutube,
    className: 'social-link--youtube',
  },
]

const paymentMethods = [
  { key: 'upi', label: 'UPI', className: 'payment-card--upi' },
  { key: 'visa', label: 'VISA', className: 'payment-card--visa' },
  { key: 'mastercard', label: 'Mastercard', className: 'payment-card--mastercard' },
  { key: 'rupay', label: 'RuPay', className: 'payment-card--rupay' },
  { key: 'paytm', label: 'Paytm', className: 'payment-card--paytm' },
]

const productCatalog = [
  ...new Map(
    [...featuredProducts, ...bestsellerProducts].map((product) => [product.id, product]),
  ).values(),
]

const wishlistStorageKey = 'ayush-kursela-wishlist'
const newsletterStorageKey = 'ayush-kursela-newsletter'

const formatPrice = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)

const scrollToSection = (sectionId) => {
  document.getElementById(sectionId)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [wishlist, setWishlist] = useState([])
  const [cart, setCart] = useState({})
  const [cartPulse, setCartPulse] = useState(false)
  const [lastAddedId, setLastAddedId] = useState('')
  const [toastMessage, setToastMessage] = useState('')
  const [activePanel, setActivePanel] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterMessage, setNewsletterMessage] = useState('')
  const [newsletterMessageTone, setNewsletterMessageTone] = useState('neutral')
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false)
  const [subscribedEmails, setSubscribedEmails] = useState([])
  const [openFooterSection, setOpenFooterSection] = useState('')
  const [pendingFooterAction, setPendingFooterAction] = useState('')
  const [activeMode, setActiveMode] = useState('retail')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentPath, setCurrentPath] = useState(() =>
    window.location.pathname === '/about' ? '/about' : '/',
  )
  const showcaseCarouselRef = useRef(null)
  const [showcaseCarouselState, setShowcaseCarouselState] = useState({
    canScrollLeft: false,
    canScrollRight: true,
  })
  const cartItems = productCatalog
    .filter((product) => cart[product.id])
    .map((product) => ({ ...product, quantity: cart[product.id] }))

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cartItems.reduce((total, item) => total + item.quantity * item.price, 0)
  const isAboutPage = currentPath === '/about'

  const syncShowcaseCarouselState = () => {
    const carousel = showcaseCarouselRef.current
    if (!carousel) return

    const maxScrollLeft = Math.max(0, carousel.scrollWidth - carousel.clientWidth)
    const nextState = {
      canScrollLeft: carousel.scrollLeft > 8,
      canScrollRight: carousel.scrollLeft < maxScrollLeft - 8,
    }

    setShowcaseCarouselState((current) =>
      current.canScrollLeft === nextState.canScrollLeft &&
      current.canScrollRight === nextState.canScrollRight
        ? current
        : nextState,
    )
  }

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname === '/about' ? '/about' : '/')
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    const carousel = showcaseCarouselRef.current
    if (isAboutPage || !carousel) return undefined

    const sync = () => syncShowcaseCarouselState()
    const timerId = window.setTimeout(sync, 220)

    sync()
    carousel.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)

    return () => {
      window.clearTimeout(timerId)
      carousel.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [isAboutPage])

  useEffect(() => {
    try {
      const storedWishlist = window.localStorage.getItem(wishlistStorageKey)
      if (!storedWishlist) return

      const parsedWishlist = JSON.parse(storedWishlist)
      if (!Array.isArray(parsedWishlist)) return

      const validIds = new Set(productCatalog.map((product) => product.id))
      setWishlist(parsedWishlist.filter((id) => validIds.has(id)))
    } catch {
      window.localStorage.removeItem(wishlistStorageKey)
    }
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(wishlistStorageKey, JSON.stringify(wishlist))
    } catch {
      // Ignore storage errors and keep the in-memory wishlist working.
    }
  }, [wishlist])

  useEffect(() => {
    try {
      const storedSubscriptions = window.localStorage.getItem(newsletterStorageKey)
      if (!storedSubscriptions) return

      const parsedSubscriptions = JSON.parse(storedSubscriptions)
      if (!Array.isArray(parsedSubscriptions)) return

      setSubscribedEmails(
        parsedSubscriptions.filter((email) => typeof email === 'string' && email.includes('@')),
      )
    } catch {
      window.localStorage.removeItem(newsletterStorageKey)
    }
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(newsletterStorageKey, JSON.stringify(subscribedEmails))
    } catch {
      // Ignore storage errors and keep newsletter signup available for this session.
    }
  }, [subscribedEmails])

  useEffect(() => {
    if (!cartPulse) return undefined
    const timeoutId = setTimeout(() => setCartPulse(false), 650)
    return () => clearTimeout(timeoutId)
  }, [cartPulse])

  useEffect(() => {
    if (!lastAddedId) return undefined
    const timeoutId = setTimeout(() => setLastAddedId(''), 950)
    return () => clearTimeout(timeoutId)
  }, [lastAddedId])

  useEffect(() => {
    if (!toastMessage) return undefined
    const timeoutId = setTimeout(() => setToastMessage(''), 1800)
    return () => clearTimeout(timeoutId)
  }, [toastMessage])

  useEffect(() => {
    if (!isLoggedIn || pendingFooterAction !== 'order-tracking') return

    setPendingFooterAction('')
    setActivePanel('')
    setToastMessage('Order tracking support is ready. Contact our team to continue.')
    scrollToSection('contact')
  }, [isLoggedIn, pendingFooterAction])

  const toggleWishlist = (productId) => {
    setWishlist((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    )
  }

  const addToCart = (product) => {
    setCart((current) => ({
      ...current,
      [product.id]: (current[product.id] ?? 0) + 1,
    }))
    setCartPulse(true)
    setLastAddedId(product.id)
    setToastMessage(`${product.name} added to cart`)
  }

  const removeFromCart = (productId) => {
    setCart((current) => {
      const nextQuantity = (current[productId] ?? 0) - 1
      if (nextQuantity <= 0) {
        const updated = { ...current }
        delete updated[productId]
        return updated
      }

      return {
        ...current,
        [productId]: nextQuantity,
      }
    })
  }

  const openProductDetail = (product) => {
    setSelectedProduct(product)
    setActivePanel('product')
  }

  const handleNewsletterSubmit = (event) => {
    event.preventDefault()
    if (newsletterSubmitting) return

    const email = newsletterEmail.trim()

    if (!email) {
      setNewsletterMessageTone('error')
      setNewsletterMessage('Please enter your email address.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNewsletterMessageTone('error')
      setNewsletterMessage('Please enter a valid email address.')
      return
    }

    const normalizedEmail = email.toLowerCase()

    if (subscribedEmails.includes(normalizedEmail)) {
      setNewsletterMessageTone('error')
      setNewsletterMessage('This email is already subscribed.')
      return
    }

    setNewsletterSubmitting(true)
    setNewsletterMessage('')

    window.setTimeout(() => {
      setSubscribedEmails((current) => [...current, normalizedEmail])
      setNewsletterSubmitting(false)
      setNewsletterMessageTone('success')
      setNewsletterMessage('Thank you for subscribing!')
      setNewsletterEmail('')
    }, 550)
  }

  const handleModeAction = (mode) => {
    setActiveMode(mode)
    setToastMessage(mode === 'retail' ? 'Retail mode selected' : 'Wholesale mode selected')
    scrollToSection(mode === 'retail' ? 'products' : 'contact')
  }

  const navigateToPath = (path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path)
    }

    setCurrentPath(path === '/about' ? '/about' : '/')
    setMenuOpen(false)
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }

  const handleLogoNavigation = (event) => {
    event.preventDefault()

    if (isAboutPage) {
      navigateToPath('/')
      return
    }

    scrollToSection('home')
    setMenuOpen(false)
  }

  const handleSectionNavigation = (href) => {
    const targetId = href.replace('#', '')

    if (isAboutPage) {
      navigateToPath('/')
      window.requestAnimationFrame(() => {
        window.setTimeout(() => scrollToSection(targetId), 80)
      })
      return
    }

    scrollToSection(targetId)
    setMenuOpen(false)
  }

  const navigateToAboutPage = () => {
    navigateToPath('/about')
  }

  const scrollShowcaseCarousel = (direction) => {
    const carousel = showcaseCarouselRef.current
    if (!carousel) return

    const scrollAmount = Math.max(carousel.clientWidth * 0.78, 280)
    carousel.scrollBy({
      left: direction === 'next' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    })
  }

  const handleExploreProductsFromAbout = () => {
    navigateToPath('/')
    window.requestAnimationFrame(() => {
      window.setTimeout(() => scrollToSection('products'), 80)
    })
  }

  const handleFooterAction = (item) => {
    if (item.kind === 'route' && item.target === '/about') {
      navigateToAboutPage()
      return
    }

    if (item.kind === 'section') {
      handleSectionNavigation(item.href)
      return
    }

    if (item.kind === 'mode') {
      handleModeAction(item.target)
      return
    }

    if (item.kind === 'product') {
      const product = productCatalog.find((entry) => entry.id === item.target)
      if (product) {
        openProductDetail(product)
        return
      }
    }

    if (item.kind === 'order-tracking') {
      if (!isLoggedIn) {
        setPendingFooterAction('order-tracking')
        setActivePanel('profile')
        setToastMessage('Please login first to continue to order tracking.')
        return
      }

      setToastMessage('Order tracking support is ready. Contact our team to continue.')
      scrollToSection('contact')
      return
    }

    if (item.kind === 'support') {
      setToastMessage(`${item.label} assistance is available via our contact team.`)
      handleSectionNavigation('#contact')
      return
    }

    if (item.kind === 'coming-soon') {
      setToastMessage(`${item.label} will be available soon.`)
      return
    }

    handleSectionNavigation(item.href)
  }

  return (
    <div className="site-shell">
      <div className="announcement-bar">
        <div className="container announcement-bar__inner">
          <p>Pure Ingredients, Authentic Taste, Ayush Quality.</p>
          <p className="announcement-bar__delivery">
            <Icon name="truck" />
            Delivering Happiness Across India
          </p>
        </div>
      </div>

      <header className="site-header" id="home">
        <div className="container site-header__inner">
          <a
            href={isAboutPage ? '/' : '#home'}
            className="site-logo"
            aria-label="Ayush Kursela home"
            onClick={handleLogoNavigation}
          >
            <img src={assets.logo} alt="Ayush Kursela logo" />
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>

          <nav id="main-navigation" className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`}>
            {navigationLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={link.href === '#home' ? 'is-active' : ''}
                onClick={(event) => {
                  event.preventDefault()
                  handleSectionNavigation(link.href)
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="site-actions">
            <button
              type="button"
              className="icon-button"
              aria-label="Profile"
              onClick={() => setActivePanel('profile')}
            >
              <Icon name="user" />
            </button>
            <button
              type="button"
              className={`icon-button icon-button--cart ${cartPulse ? 'is-pulsing' : ''}`}
              aria-label="Cart"
              onClick={() => setActivePanel('cart')}
            >
              <Icon name="cart" />
              {cartCount ? <span className="icon-badge">{cartCount}</span> : null}
            </button>
          </div>
        </div>
      </header>

      <main>
        {isAboutPage ? (
          <AboutPage
            onBackHome={() => navigateToPath('/')}
            onExploreProducts={handleExploreProductsFromAbout}
          />
        ) : (
          <>
        <section className="hero-section">
          <div className="container">
            <div className="hero-banner">
              <img src={assets.heroBanner} alt="Kursela Dalmot hero banner" />
            </div>
          </div>
        </section>

        <section className="showcase-section" id="products">
          <div className="showcase-section__desktop">
            <div className="showcase-desktop-reference">
              <img
                src={assets.introShowcase}
                alt="Ayush Taste of Royalty product showcase"
                className="showcase-desktop-reference__image"
              />

              <button
                type="button"
                className="showcase-desktop-hit showcase-desktop-hit--feature"
                style={getShowcaseRegionStyle(showcaseFeatureRegion)}
                onClick={() => openProductDetail(featuredProducts[1])}
              >
                <span className="sr-only">Open featured Bhujia product</span>
              </button>

              {featuredProducts.map((product, index) => (
                <button
                  key={`${product.id}-desktop-card`}
                  type="button"
                  className="showcase-desktop-hit showcase-desktop-hit--product"
                  style={getShowcaseRegionStyle(showcaseDesktopRegions[index].product)}
                  onClick={() => openProductDetail(product)}
                >
                  <span className="sr-only">Open {product.name}</span>
                </button>
              ))}

              {featuredProducts.map((product, index) => (
                <button
                  key={`${product.id}-desktop-heart`}
                  type="button"
                  className={`showcase-heart ${wishlist.includes(product.id) ? 'is-active' : ''}`}
                  style={getShowcaseRegionStyle(showcaseDesktopRegions[index].heart)}
                  aria-label={
                    wishlist.includes(product.id)
                      ? `Remove ${product.name} from favourites`
                      : `Add ${product.name} to favourites`
                  }
                  onClick={() => toggleWishlist(product.id)}
                >
                  <Icon name="heart" />
                </button>
              ))}

              {featuredProducts.map((product, index) => (
                <button
                  key={`${product.id}-desktop-cart`}
                  type="button"
                  className="showcase-desktop-hit showcase-desktop-hit--cart"
                  style={getShowcaseRegionStyle(showcaseDesktopRegions[index].cart)}
                  onClick={() => addToCart(product)}
                >
                  <span className="sr-only">Add {product.name} to cart</span>
                </button>
              ))}

              <button
                type="button"
                className="showcase-desktop-hit showcase-desktop-hit--explore"
                style={getShowcaseRegionStyle(showcaseExploreRegion)}
                onClick={() => scrollToSection('bestsellers')}
              >
                <span className="sr-only">Explore more products</span>
              </button>
            </div>
          </div>

          <div className="showcase-section__responsive">
            <div className="showcase-responsive__hero">
              <img src={assets.wordmark} alt="Ayush wordmark" className="showcase-responsive__wordmark" />
              <img src={assets.ribbon} alt="Taste of Royalty" className="showcase-responsive__ribbon" />
              <p className="showcase-responsive__copy">
                Crafting authentic flavours from the heart of Kursela, Ayush Kursela brings
                generations of tradition to every bite. Made with premium ingredients, our
                snacks are loved for their freshness, taste, and uncompromising quality.
              </p>
            </div>

            <div className="showcase-responsive__stage">
              <img
                src={assets.balloonPack}
                alt=""
                aria-hidden="true"
                className="showcase-responsive__balloon showcase-responsive__balloon--left"
              />
              <button
                type="button"
                className="showcase-responsive__feature-button"
                onClick={() => openProductDetail(featuredProducts[1])}
              >
                <img
                  src={assets.bhujiaPack}
                  alt="Ayush Kursela Bhujia"
                  className="showcase-responsive__feature"
                />
              </button>
            </div>

            <div className="showcase-responsive__products">
              <div className="showcase-responsive__carousel">
                <button
                  type="button"
                  className={`showcase-responsive__nav showcase-responsive__nav--left ${
                    showcaseCarouselState.canScrollLeft ? '' : 'is-disabled'
                  }`}
                  aria-label="Scroll products left"
                  aria-controls="showcase-product-carousel"
                  disabled={!showcaseCarouselState.canScrollLeft}
                  onClick={() => scrollShowcaseCarousel('prev')}
                >
                  <Icon name="arrow-left" />
                </button>

                <div
                  id="showcase-product-carousel"
                  ref={showcaseCarouselRef}
                  className="showcase-responsive__grid"
                  aria-label="Ayush product carousel"
                >
                  {productCatalog.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      showcase
                      isWishlisted={wishlist.includes(product.id)}
                      isAdded={lastAddedId === product.id}
                      onToggleWishlist={toggleWishlist}
                      onOpenDetail={openProductDetail}
                      onAddToCart={addToCart}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className={`showcase-responsive__nav showcase-responsive__nav--right ${
                    showcaseCarouselState.canScrollRight ? '' : 'is-disabled'
                  }`}
                  aria-label="Scroll products right"
                  aria-controls="showcase-product-carousel"
                  disabled={!showcaseCarouselState.canScrollRight}
                  onClick={() => scrollShowcaseCarousel('next')}
                >
                  <Icon name="arrow-right" />
                </button>
              </div>

              <div className="showcase-responsive__cta">
                <button
                  type="button"
                  className="button showcase-responsive__explore"
                  onClick={() => scrollToSection('bestsellers')}
                >
                  Explore more
                </button>
              </div>
            </div>

            <div className="showcase-responsive__promo">
              <p className="showcase-responsive__promo-title">
                PRESERVING THE AUTHENTIC TASTE OF BIHAR
                <span>WITH TRADITIONAL RECIPES</span>
              </p>
              <strong className="showcase-responsive__since">SINCE 1987</strong>
              <img
                src={assets.balloonPack}
                alt=""
                aria-hidden="true"
                className="showcase-responsive__balloon showcase-responsive__balloon--right"
              />
            </div>
          </div>
        </section>

        <section className="about-banner-section" id="about">
          <div className="about-banner">
            <div className="about-banner__content">
              <h2 className="about-banner__title">
                <span>ABOUT US</span>
                <strong> - AYUSH KURSELA</strong>
              </h2>
              <p className="about-banner__tagline">KURSELA KI PEHCHAAN, BIHAR KA SWAD</p>

              <div className="about-banner__description">
                <p>Crafting authentic flavours from the heart of Bihar.</p>
                <p>Ayush Kursela brings generations of tradition to every bite.</p>
                <p>
                  Made with premium ingredients expertly curated to bring you the true essence of
                  Bihar, our snacks are loved across India for their unmatched freshness, taste,
                  and quality.
                </p>
              </div>

              <div className="about-banner__divider" aria-hidden="true">
                <span className="about-banner__divider-mark" />
              </div>

              <button
                type="button"
                className="discover-more-btn"
                onClick={navigateToAboutPage}
              >
                DISCOVER MORE
              </button>
            </div>
          </div>
        </section>

        <section className="mode-section" id="modes">
          <div className="container">
            <div className="mode-section__desktop">
              <img
                src={assets.modeCards}
                alt="Retail mode and wholesale mode cards"
                className="section-reference-image"
                loading="lazy"
              />
              <button
                type="button"
                className="section-hotspot mode-section__hotspot mode-section__hotspot--retail"
                onClick={() => handleModeAction('retail')}
              >
                <span className="sr-only">Open retail mode</span>
              </button>
              <button
                type="button"
                className="section-hotspot mode-section__hotspot mode-section__hotspot--wholesale"
                onClick={() => handleModeAction('wholesale')}
              >
                <span className="sr-only">Open wholesale mode</span>
              </button>
            </div>

            <div className="mode-section__inner">
              <ModeCard
                title="Retail Mode"
                subtitle="For Individual Customers"
                features={['Packaged Products', 'Best for Home Use', 'Great Taste & Quality']}
                cta="Shop Now"
                tone="green"
                isActive={activeMode === 'retail'}
                onClick={() => handleModeAction('retail')}
              >
                <div className="retail-visual">
                  <img src={assets.paneerBhujia} alt="" className="retail-pack retail-pack--one" />
                  <img src={assets.bhujiaPack} alt="" className="retail-pack retail-pack--two" />
                  <img
                    src={assets.kurseelaChanachur}
                    alt=""
                    className="retail-pack retail-pack--three"
                  />
                  <div className="retail-cart" />
                </div>
              </ModeCard>

              <div className="mode-or">OR</div>

              <ModeCard
                title="Wholesale Mode"
                subtitle="For Business & Resellers"
                features={['Bulk Packaging', 'Best for Business', 'Competitive Prices']}
                cta="Enquire Now"
                tone="red"
                isActive={activeMode === 'wholesale'}
                onClick={() => handleModeAction('wholesale')}
              >
                <div className="wholesale-visual">
                  <div className="wholesale-box wholesale-box--one">Ayush</div>
                  <div className="wholesale-box wholesale-box--two">Ayush</div>
                  <div className="wholesale-box wholesale-box--three">Ayush</div>
                </div>
              </ModeCard>
            </div>
          </div>
        </section>

        <section className="bestsellers-section" id="bestsellers">
          <div className="container">
            <div className="section-heading">
              <div className="section-heading__icon">
                <Icon name="leaf" />
              </div>
              <h2>Our Bestsellers</h2>
              <p>Loved by Millions, Every Day!</p>
            </div>

            <div className="bestseller-rail">
              {bestsellerProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  compact
                  isAdded={lastAddedId === product.id}
                  onOpenDetail={openProductDetail}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="story-section" id="story">
          <div className="container story-section__inner">
            <img
              src={assets.storyBanner}
              alt="Authentic taste since generations banner"
              className="section-image"
              loading="lazy"
            />
          </div>
        </section>

        <section className="trust-strip trust-strip--mobile">
          <div className="container trust-strip__inner">
            {trustBenefits.map((benefit) => (
              <div key={benefit.title} className="trust-item">
                <div className="trust-item__icon">
                  <Icon name={benefit.icon} />
                </div>
                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
          </>
        )}
      </main>

      <footer className="site-footer" id="contact">
        <div className="container footer-reference-shell">
          <img
            src={assets.footerReference}
            alt="Ayush Kursela footer reference"
            className="footer-reference-image"
            loading="lazy"
          />

          <form className="footer-reference-form" onSubmit={handleNewsletterSubmit}>
            <label htmlFor="desktop-newsletter" className="sr-only">
              Enter your email address
            </label>
            <input
              id="desktop-newsletter"
              type="email"
              className="footer-reference-input"
              value={newsletterEmail}
              onChange={(event) => setNewsletterEmail(event.target.value)}
            />
            <button type="submit" className="footer-reference-button">
              <span className="sr-only">Subscribe</span>
            </button>
          </form>

          {newsletterMessage ? (
            <p className="footer-reference-message">{newsletterMessage}</p>
          ) : null}
        </div>

        <div className="container site-footer__mobile">
          <div className="footer-top">
            <div className="footer-brand">
              <img src={assets.logo} alt="Ayush Kursela logo" className="footer-brand__logo" />
              <h2>
                Pure Taste.
                <span> Trusted Quality.</span>
              </h2>
              <p>
                From our kitchen to your home, delicious snacks made with love and the finest
                ingredients since 1989.
              </p>
              <div className="social-list">
                {socialLinks.map((channel) => (
                  <a
                    key={channel.label}
                    className="social-button"
                    aria-label={channel.label}
                    href={channel.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img src={channel.image} alt="" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {footerSections.map((section) => {
              const isOpen = openFooterSection === section.key
              return (
                <div key={section.key} className="footer-column">
                  <button
                    type="button"
                    className="footer-column__toggle"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFooterSection((current) => (current === section.key ? '' : section.key))
                    }
                  >
                    {section.title}
                    <Icon name="chevron" />
                  </button>
                  <ul className={`footer-column__list ${isOpen ? 'is-open' : ''}`}>
                    {section.items.map((item) => (
                      <li key={`${section.key}-${item.label}`}>
                        <a href={item.href}>{item.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}

            <div className="footer-column footer-column--contact">
              <h3>Contact Us</h3>
              <div className="contact-list">
                {contactDetails.map((item) => (
                  <div key={item.line1} className="contact-item">
                    <span className="contact-item__icon">
                      <Icon name={item.icon} />
                    </span>
                    <div>
                      <strong>{item.line1}</strong>
                      <p>{item.line2}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="newsletter-panel">
            <div className="newsletter-copy">
              <div className="newsletter-copy__icon">
                <Icon name="mail" />
              </div>
              <div>
                <p className="section-kicker">Stay Updated</p>
                <h3>STAY UPDATED</h3>
                <p>Subscribe to get updates on new products, offers & exclusive deals.</p>
              </div>
            </div>

            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <label htmlFor="mobile-newsletter" className="sr-only">
                Enter your email address
              </label>
              <input
                id="mobile-newsletter"
                type="email"
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(event) => setNewsletterEmail(event.target.value)}
              />
              <button type="submit" className="button button--accent">
                Subscribe
              </button>
            </form>

            <div className="newsletter-products" aria-hidden="true">
              <img src={assets.sattuPack} alt="" />
              <img src={assets.mixturePack} alt="" />
              <img src={assets.bhujiaPack} alt="" />
              <img src={assets.paneerBhujia} alt="" />
              <img src={assets.matarPack} alt="" />
            </div>

            {newsletterMessage ? <p className="newsletter-message">{newsletterMessage}</p> : null}
          </div>

          <div className="footer-meta">
            <div className="footer-meta__trust">
              <div className="footer-meta__item">
                <strong>Trusted by Lakhs of Families</strong>
                <span>★★★★★</span>
              </div>
              <div className="footer-meta__item">
                <strong>Authentic Taste</strong>
                <span>Since 1989</span>
              </div>
              <div className="footer-meta__item">
                <strong>Made with Love</strong>
                <span>In Every Bite</span>
              </div>
            </div>

            <div className="footer-meta__payments">
              <span>We Accept</span>
              <div className="payment-list">
                {paymentMethods.map((method) => (
                  <span key={method.key} className={`payment-pill ${method.className}`}>
                    {method.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="footer-copy">© 2025 Ayush Kursela. All Rights Reserved.</div>
        </div>
      </footer>

      {activePanel ? (
        <div className="drawer-layer" role="presentation" onClick={() => setActivePanel('')}>
          <aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="drawer-close"
              aria-label="Close panel"
              onClick={() => setActivePanel('')}
            >
              <Icon name="close" />
            </button>

            {activePanel === 'cart' ? (
              <div className="drawer-content">
                <p className="section-kicker">Your Cart</p>
                <h2>{cartCount ? `${cartCount} item${cartCount > 1 ? 's' : ''} in cart` : 'Your cart is empty'}</h2>
                {cartItems.length ? (
                  <div className="cart-list">
                    {cartItems.map((item) => (
                      <article key={item.id} className="cart-item">
                        <img src={item.image} alt={item.name} className="cart-item__image" />
                        <div className="cart-item__copy">
                          <h3>{item.name}</h3>
                          <p>
                            {item.size} - {formatPrice(item.price)}
                          </p>
                        </div>
                        <div className="cart-item__actions">
                          <span>Qty {item.quantity}</span>
                          <button
                            type="button"
                            className="text-button"
                            onClick={() => removeFromCart(item.id)}
                          >
                            Remove one
                          </button>
                        </div>
                      </article>
                    ))}
                    <div className="cart-total">
                      <span>Subtotal</span>
                      <strong>{formatPrice(cartTotal)}</strong>
                    </div>
                  </div>
                ) : (
                  <p className="drawer-empty">
                    Add products from the featured section or bestsellers and they will appear here.
                  </p>
                )}
              </div>
            ) : null}

            {activePanel === 'product' && selectedProduct ? (
              <div className="drawer-content">
                <p className="section-kicker">Product Detail</p>
                <div className="product-detail">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="product-detail__image"
                  />
                  <div className="product-detail__copy">
                    <h2>{selectedProduct.name}</h2>
                    <p>{selectedProduct.size}</p>
                    <strong>{formatPrice(selectedProduct.price)}</strong>
                    <p className="drawer-empty">
                      Crafted for fresh flavour, premium texture and authentic Bihar-style taste.
                    </p>
                  </div>
                </div>
                <div className="drawer-actions">
                  <button
                    type="button"
                    className="button button--accent"
                    onClick={() => addToCart(selectedProduct)}
                  >
                    Add to Cart
                  </button>
                  <button
                    type="button"
                    className="button button--ghost"
                    onClick={() => toggleWishlist(selectedProduct.id)}
                  >
                    {wishlist.includes(selectedProduct.id) ? 'Remove Favourite' : 'Add Favourite'}
                  </button>
                </div>
              </div>
            ) : null}

            {activePanel === 'profile' ? (
              <div className="drawer-content">
                <p className="section-kicker">{isLoggedIn ? 'Your Profile' : 'Login Preview'}</p>
                <h2>
                  {isLoggedIn ? 'Welcome back to Ayush Kursela' : 'Login button is now interactive'}
                </h2>
                <p className="drawer-empty">
                  This demo project does not include a backend auth flow, so the profile button
                  opens this preview panel.
                </p>
                <div className="drawer-actions">
                  <button
                    type="button"
                    className="button button--accent"
                    onClick={() => setIsLoggedIn((current) => !current)}
                  >
                    {isLoggedIn ? 'Sign Out Preview' : 'Simulate Login'}
                  </button>
                  <button
                    type="button"
                    className="button button--ghost"
                    onClick={() => setActivePanel('')}
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      ) : null}

      {toastMessage ? <div className="toast-message">{toastMessage}</div> : null}
    </div>
  )
}

function AboutPage({ onBackHome, onExploreProducts }) {
  return (
    <div className="about-page">
      <section className="about-page__hero">
        <div className="container about-page__hero-inner">
          <div className="about-page__copy">
            <p className="section-kicker">About Us</p>
            <h1>Ayush Kursela</h1>
            <p className="about-page__tagline">Kursela Ki Pehchaan, Bihar Ka Swad</p>
            <p>
              Crafting authentic flavours from the heart of Bihar, Ayush Kursela brings
              generations of tradition to every bite. Our recipes honour the snacking culture of
              Bihar while staying focused on freshness, consistency and trust.
            </p>
            <p>
              From premium ingredients to hygienic preparation, every pack is made to carry the
              same warmth, taste and quality that families have loved for decades.
            </p>
            <div className="about-page__actions">
              <button type="button" className="button button--accent" onClick={onExploreProducts}>
                Explore Products
              </button>
              <button type="button" className="button button--ghost" onClick={onBackHome}>
                Back Home
              </button>
            </div>
          </div>

          <div className="about-page__visual">
            <img src={assets.aboutSection} alt="Ayush Kursela heritage visual" />
          </div>
        </div>
      </section>

      <section className="about-page__values">
        <div className="container about-page__values-grid">
          {trustBenefits.map((benefit) => (
            <article key={benefit.title} className="about-page__value-card">
              <span className="about-page__value-icon">
                <Icon name={benefit.icon} />
              </span>
              <div>
                <h2>{benefit.title}</h2>
                <p>{benefit.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

function ProductCard({
  product,
  compact = false,
  showcase = false,
  isWishlisted = false,
  isAdded = false,
  onToggleWishlist = () => {},
  onOpenDetail,
  onAddToCart,
}) {
  const cardClassName = [
    'product-card',
    compact ? 'product-card--compact' : '',
    isAdded ? 'product-card--added' : '',
    showcase ? 'product-card--showcase' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const cartButtonLabel = showcase ? 'Add to Cart' : isAdded ? 'Added' : 'Add to Cart'
  const cartButtonClassName = [
    'button',
    'button--mini',
    showcase ? 'button--showcase' : '',
    showcase ? 'add-cart-btn' : '',
    !showcase && isAdded ? 'button--success' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const visualClassName = ['product-card__visual', showcase ? 'product-image-wrapper' : '']
    .filter(Boolean)
    .join(' ')

  const infoClassName = ['product-card__copy', showcase ? 'product-info' : '']
    .filter(Boolean)
    .join(' ')

  const titleClassName = ['product-card__title', showcase ? 'product-name' : '']
    .filter(Boolean)
    .join(' ')

  const wishlistButtonClassName = [
    'wishlist-button',
    isWishlisted ? 'is-active active' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article className={cardClassName}>
      {showcase ? (
        <button
          type="button"
          className={wishlistButtonClassName}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={isWishlisted}
          onClick={(event) => {
            event.stopPropagation()
            onToggleWishlist(product.id)
          }}
        >
          <Icon name="heart" />
        </button>
      ) : null}

      <button type="button" className={visualClassName} onClick={() => onOpenDetail(product)}>
        <img src={product.image} alt={product.name} className={showcase ? 'product-image' : ''} />
      </button>

      <div className={infoClassName}>
        <button type="button" className={titleClassName} onClick={() => onOpenDetail(product)}>
          {product.name}
        </button>
        <p className={showcase ? 'product-weight' : ''}>{product.size}</p>
        <strong className={showcase ? 'product-price' : ''}>{formatPrice(product.price)}</strong>

        {showcase ? (
          <button
            type="button"
            className={cartButtonClassName}
            onClick={() => onAddToCart(product)}
          >
            <span className="product-card__button-icon">
              <Icon name="cart" />
            </span>
            <span>{cartButtonLabel}</span>
          </button>
        ) : null}
      </div>

      {!showcase ? (
        <button
          type="button"
          className={cartButtonClassName}
          onClick={() => onAddToCart(product)}
        >
          <span>{cartButtonLabel}</span>
        </button>
      ) : null}
    </article>
  )
}

function ModeCard({ title, subtitle, features, cta, tone, isActive, onClick, children }) {
  return (
    <article className={`mode-card mode-card--${tone} ${isActive ? 'is-active' : ''}`}>
      <div className="mode-card__copy">
        <p className="section-kicker">{subtitle}</p>
        <h3>{title}</h3>
        <ul>
          {features.map((feature) => (
            <li key={feature}>
              <Icon name="check" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <button type="button" className="button mode-card__button" onClick={onClick}>
          {cta}
        </button>
      </div>
      <div className="mode-card__visual">{children}</div>
    </article>
  )
}

function Icon({ name }) {
  const icons = {
    truck: (
      <>
        <path d="M3 7h11v7H3z" />
        <path d="M14 10h3l3 3v1h-6z" />
        <circle cx="7.5" cy="17.5" r="1.5" />
        <circle cx="17.5" cy="17.5" r="1.5" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="3.25" />
        <path d="M5.5 19c1.6-3 4-4.5 6.5-4.5s4.9 1.5 6.5 4.5" />
      </>
    ),
    cart: (
      <>
        <path d="M4 5h2l2.2 8.2h8.6l2.2-6.2H8.7" />
        <circle cx="10" cy="18" r="1.4" />
        <circle cx="17" cy="18" r="1.4" />
      </>
    ),
    leaf: (
      <>
        <path d="M6 14c0-5 4-8 10-8 0 5-3 10-8 10-1.2 0-2-.6-2-2Z" />
        <path d="M8 16c1.5-3 3.5-5 6-6.5" />
      </>
    ),
    shield: (
      <>
        <path d="M12 4l6 2v5c0 4.2-2.3 7.4-6 9-3.7-1.6-6-4.8-6-9V6z" />
        <path d="m9.5 11.5 1.8 1.8 3.2-3.6" />
      </>
    ),
    spark: (
      <>
        <path d="M12 3l1.8 5.6L19 10l-5.2 1.4L12 17l-1.8-5.6L5 10l5.2-1.4Z" />
      </>
    ),
    heart: (
      <>
        <path d="M12 19s-6.5-4.2-6.5-8.9A3.8 3.8 0 0 1 9.3 6c1.2 0 2.2.5 2.7 1.5.5-1 1.5-1.5 2.7-1.5a3.8 3.8 0 0 1 3.8 4.1C18.5 14.8 12 19 12 19Z" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
    mail: (
      <>
        <rect x="4" y="6" width="16" height="12" rx="2" />
        <path d="m5 8 7 5 7-5" />
      </>
    ),
    chevron: (
      <>
        <path d="m7 10 5 5 5-5" />
      </>
    ),
    'arrow-left': (
      <>
        <path d="m14 6-6 6 6 6" />
      </>
    ),
    'arrow-right': (
      <>
        <path d="m10 6 6 6-6 6" />
      </>
    ),
    check: (
      <>
        <path d="m6 12 3.2 3.2L18 6.5" />
      </>
    ),
    phone: (
      <>
        <path d="M7 4h3l1 4-2 1c1 2 2.5 3.5 4.5 4.5l1-2 4 1v3c0 1.1-.9 2-2 2A12 12 0 0 1 4 6c0-1.1.9-2 2-2Z" />
      </>
    ),
    pin: (
      <>
        <path d="M12 20s6-5.3 6-10a6 6 0 1 0-12 0c0 4.7 6 10 6 10Z" />
        <circle cx="12" cy="10" r="2.3" />
      </>
    ),
    facebook: (
      <>
        <path d="M13.6 20v-6.2h2.1l.3-2.6h-2.4V9.6c0-.8.2-1.4 1.4-1.4h1.1V6a13 13 0 0 0-1.9-.2c-1.9 0-3.2 1.2-3.2 3.4v2h-2v2.6h2V20" />
      </>
    ),
    instagram: (
      <>
        <rect x="5" y="5" width="14" height="14" rx="4" />
        <circle cx="12" cy="12" r="3.3" />
        <circle cx="16.4" cy="7.6" r="0.8" fill="currentColor" stroke="none" />
      </>
    ),
    whatsapp: (
      <>
        <path d="M18.2 16.2A8 8 0 1 0 6.3 17.7L4.6 20l2.7-.7A8 8 0 0 0 18.2 16.2Z" />
        <path d="M9.4 8.9c.2-.4.4-.5.7-.5h.5c.2 0 .4 0 .5.4l.7 1.7c.1.2 0 .4-.1.6l-.4.5c-.1.1-.1.3 0 .4.4.7 1 1.3 1.7 1.8.2.1.3.1.4 0l.5-.5c.2-.1.4-.2.6-.1l1.6.8c.3.1.4.3.4.5v.5c0 .3-.2.5-.5.7-.5.2-1.2.3-2-.1a8.2 8.2 0 0 1-4.4-4.5c-.3-.7-.2-1.4-.1-1.9Z" />
      </>
    ),
    youtube: (
      <>
        <path d="M19.4 8.2a2.4 2.4 0 0 0-1.7-1.7C16.2 6 12 6 12 6s-4.2 0-5.7.5a2.4 2.4 0 0 0-1.7 1.7C4 9.7 4 12 4 12s0 2.3.6 3.8a2.4 2.4 0 0 0 1.7 1.7C7.8 18 12 18 12 18s4.2 0 5.7-.5a2.4 2.4 0 0 0 1.7-1.7C20 14.3 20 12 20 12s0-2.3-.6-3.8Z" />
        <path d="m10.3 14.8 3.9-2.8-3.9-2.8Z" fill="currentColor" stroke="none" />
      </>
    ),
  }

  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  )
}

export default App
