import Image from 'next/image'

export default function Hero() {
  return (
    <section className='relative min-h-[480px] sm:min-h-[540px] md:min-h-[620px] rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl shadow-black/50'>
      {/* Background Image */}
      <Image
        src='/assets/New Banner1.JPG'
        alt='Lazarus - Hip Hop Artist and Physician'
        fill
        priority
        className='object-cover'
        sizes='(max-width: 1280px) 100vw, 1280px'
      />
      
      {/* Gradient Overlay */}
      <div className='absolute inset-0 bg-gradient-to-r from-black via-black/55 to-black/10' />
      <div className='absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20' />

      <div className='relative z-10 flex min-h-[480px] sm:min-h-[540px] md:min-h-[620px] items-end p-5 sm:p-10 md:p-14'>
        <div className='max-w-3xl'>
          <p className='mb-4 text-sm sm:text-base uppercase tracking-[0.32em] text-yellow-300'>
            Detroit rapper · Physician · Founder
          </p>
          <h2 className='text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tight'>
            Lazarus
          </h2>
          <p className='mt-5 max-w-2xl text-base sm:text-lg md:text-xl text-neutral-200 leading-relaxed'>
            Music, medicine, and movement—crafted from Detroit for a global audience.
          </p>
          <div className='mt-6 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3'>
            <a
              href='#music'
              className='rounded-full bg-yellow-400 px-6 py-3 text-center font-bold text-black hover:bg-yellow-300 transition-colors'
            >
              Explore music
            </a>
            <a
              href='#join'
              className='rounded-full border border-white/40 bg-black/30 px-6 py-3 text-center font-bold text-white backdrop-blur-sm hover:bg-white hover:text-black transition-colors'
            >
              Join the Laz Army
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}