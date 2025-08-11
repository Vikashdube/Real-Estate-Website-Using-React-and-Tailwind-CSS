import React from 'react'
import {assets, testimonialsData} from '../assets/assets'

const Testimonails = () => {
  return (
    <div className='container mx-auto  lg:px-32 w-full overflow-hidden' id='Testimonails' >
        <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Customer <span className='underline underline-offset-4 decoration-1 under font-light'>Testimonials</span></h1>
        <p className='text-center text-gray-500 mb-12  '>Real Stories from Those who Found Home with Us</p>
    
    <div className='flex flex-wrap justify-center gap-8' >
            {testimonialsData.map((testimonial,index)=>(
          <div key={index} className='max-w-[320px] border shadow-lg rounded px-4 py-12 text-center'>
               <img className='w-20 h-20 rounded-full mx-auto mb-4' src={testimonial.image} alt={testimonial.alt} />
               
               <h2>{testimonial.name}</h2>
               <p>{testimonial.title}</p>
              
              <div className='flex justify-center gap-1 text-red-500 mb-4'>
                {Array.from({length:testimonial.rating},(item,index)=>(
                    <img key={index} src={assets.star_icon} />

                ))}
              </div>

              <p className='text-gray-600' >{testimonial.text}</p>


            </div>
       ))}
    </div>
      
    </div>
  )
}

export default Testimonails