import React from 'react'

function About() {
  return (
    <div className='py-20 md:px-[80px] px-[20px]'>
        <h1 className='text-4xl font-bold leading-10 py-[40px]'>Welcome to Jones & Brown Legal</h1>
        <div className='flex flex-col md:flex-row gap-[80px]'>
            <p className='leading-7 text-xl'>
                Andrew and James Legal stands as a respected and dependable presence within the Los Angeles legal landscape, delivering high-quality legal representation across a broad range of practice areas. More than a law firm, we serve as reliable advisors, committed advocates, and strategic allies focused on protecting our clients’ interests and securing favorable results.
            </p>
            <p className='leading-7 text-xl'>
                Backed by decades of collective experience and a strong command of California law, our attorneys bring clarity and confidence to even the most complex legal matters. Our accomplished trial lawyers have consistently demonstrated success in courts throughout Los Angeles and beyond. With extensive knowledge spanning multiple areas of law, Andrew and James Legal is equipped to provide trusted guidance and effective solutions for virtually any legal challenge.
            </p>
        </div>

        <button className='rounded-4xl font-bold bg-[#31110F] py-5 text-white px-5 text-xl my-[40px]'>
            Schedule a Consult
        </button>

    </div>
  )
}

export default About