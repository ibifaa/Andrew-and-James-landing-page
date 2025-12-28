import React from 'react'

function Footer() {
  return (
  <footer className="bg-gray-900 text-gray-300 py-10 px-12">
<div className=" mx-auto  grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-sm ">
<div>
<h4 className="font-semibold text-white mb-3">Andrew & James Legal</h4>
<p>Professional legal services you can trust.</p>
</div>
<div>
<h4 className="font-semibold text-white mb-3">Contact</h4>
<p>Email: info@andrewjameslegal.com</p>
<p>Phone: +234 800 000 0000</p>
</div>
<div>
<h4 className="font-semibold text-white mb-3">Office</h4>
<p>Port Harcourt, Nigeria</p>
</div>
</div>
</footer>
  )
}

export default Footer