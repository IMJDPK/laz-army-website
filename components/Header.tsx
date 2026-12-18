'use client'

export default function Header({ siteTitle }: { siteTitle: string }) {
  const navLinks = [
    { name: 'Music', href: '#music' },
    { name: 'News', href: '#blog' },
    { name: 'Tour', href: '#tour' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Gear', href: '#gear' },
    { name: 'Contact', href: '#contact' },
  ]

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className='sticky top-0 z-50 bg-black/95 backdrop-blur-sm border-b border-neutral-800'>
      {/* Skip to main content link for accessibility */}
      <a 
        href='#main-content' 
        className='sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:bg-yellow-400 focus:text-black focus:px-4 focus:py-2 focus:rounded focus:font-bold'
      >
        Skip to main content
      </a>
      
      <nav className='max-w-7xl mx-auto px-6 py-4' aria-label='Main navigation'>
        <div className='flex items-center justify-center lg:justify-between'>
          {/* Logo */}
          <a href='/' className='group text-center lg:text-left'>
            <h1 className='text-xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent'>
              {siteTitle}
            </h1>
          </a>

          {/* Desktop Navigation */}
          <div className='hidden lg:flex items-center gap-8'>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className='text-neutral-300 hover:text-white font-medium transition-colors duration-300 relative group'
              >
                {link.name}
                <span className='absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300' />
              </a>
            ))}
            <a
              href='#join'
              onClick={(e) => handleNavClick(e, '#join')}
              className='bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold px-6 py-2 rounded-full transition-all duration-300'
            >
              Join Now
            </a>
          </div>

        </div>
      </nav>
    </header>
  )
}