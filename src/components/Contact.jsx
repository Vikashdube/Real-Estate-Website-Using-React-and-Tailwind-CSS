import React from 'react'

const Contact = () => {
  return (

    <div className='text-center p-6 py-20 lg:px-32 w-full overflow-hidden' id='Contect'>
          <h1 className='text-2xl sm:text-4xl font-bold mb-2 ' >Contact <span className='underline underline-offset-4 decoration-1 under font-light'>With Us</span></h1>
          <p className='text-gray-500   mb-8'> Ex nisi exercitationem repudiandae expedita ea architecto reprehenderit similique, itaque laboriosam aperiam</p>
    
        <form className='max-w-2xl mx-auto text-gray-600 pt-8'>
            <div className="flex flex-wrap">
               <div className='w-full md:w-1/2 text-left'>Your Name
                  <input name='name' className='w-full border border-gray-300 rounded py-3 px-4 mt-2' type="text" placeholder='Your Name'  required />
                </div>

               <div className='w-full md:w-1/2 text-left md:pl-4'>Your Email
                  <input name='email' className='w-full border border-gray-300 rounded py-3 px-4 mt-2' type="email" placeholder='Your Email'  required />
                </div>
             </div>   


             <div className='mt-4 text-left'>
                Message 
                 <textarea className='w-full border border-gray-300 rounded py-3 px-4 mt-2 h-48 resize-none' name='Message' placeholder='Message'></textarea>
             </div>

             <button className='bg-blue-600 text-white py-2 px-12 mb-10 mt-5 rounded'>Send Message</button>



        </form>
    </div>
  )
}

export default Contact