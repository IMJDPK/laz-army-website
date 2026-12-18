import Image from 'next/image'

export default function Hero() {
  return (
    <section className='overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 shadow-2xl shadow-black/50 xl:relative xl:min-h-[620px]'>
      <div className='relative h-[300px] sm:h-[420px] md:h-[500px] xl:absolute xl:inset-0 xl:h-auto'>
        <Image
          src='/assets/New Banner1.JPG'
          alt='Lazarus - Hip Hop Artist and Physician'
          fill
          priority
          className='object-cover'
          sizes='(max-width: 1279px) 100vw, 1280px'
        />
      </div>

      <div className='hidden xl:block absolute inset-0 bg-gradient-to-r from-black via-black/55 to-black/10' />
      <div className='hidden xl:block absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20' />

      <div className='relative z-10 p-5 sm:p-10 xl:absolute xl:inset-0 xl:flex xl:items-end xl:p-14'>
        <div className='max-w-3xl xl:text-left'>
          <p className='mb-4 text-sm sm:text-base uppercase tracking-[0.32em] text-yellow-300'>
            Detroit rapper · Physician · Founder
          </p>
          <h2 className='text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-black leading-[0.9] tracking-tight'>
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