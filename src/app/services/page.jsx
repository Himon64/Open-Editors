import Link from 'next/link';
import React from 'react'

export default function ServicesPage() {
  const data = [
  {
    _id: 's1a2b3c4d5e6f7g8h9i0',
    service_name: 'EcoClean',
    service_image: '/imag-1.jpg',
    service_description: 'EcoClean provides eco-friendly home cleaning services using natural products.'
  },
  {
    _id: 's2b3c4d5e6f7g8h9i1j0',
    service_name: 'QuickFix Plumbing',
    service_image: '/imag-2.jpg',
    service_description: 'QuickFix Plumbing offers fast and reliable plumbing solutions for residential needs.'
  },
  {
    _id: 's3c4d5e6f7g8h9i2j1k0',
    service_name: 'GreenGardening',
    service_image: '/imag-3.jpg',
    service_description: 'GreenGardening creates and maintains beautiful gardens with sustainable methods.'
  }
];

  return (
    <div>
      <p className='font-bold text-3xl text-center py-3.5'>ServicesPage</p>
      <div className='flex space-x-3'>
        {
        data.map((d) => {
          return(
            <div key={d._id}>
              <Link href={`/services/${d._id}`}>
              <img src={d.service_image} alt="image" />
              </Link>
            </div>
          )
        })
      }
      </div>
    </div>
  )
}
