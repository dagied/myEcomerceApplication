import React from 'react'

const Subscription = () => {

  const onSubbmitbtn = (evet) => {
    event.preventDefault();
  }


  return (
    <div className='flex items-center justify-center gap-3 mt-30 my-10'>
      <div className='flex flex-col text-center'>
        <p className='text-3xl mb-3'>Subscribe now & get 20% off</p>
        <p className='text-gray-500 text-sm mb-3'> Lorem siascio simply dummy text of the printing and typesetting industry. </p>
        <form onSubmit={onSubbmitbtn} action="#" className='w-full flex flex-col sm:flex-row  w-1/2 gap-3 justify-center items-center my-3'>
          <input type="email" className='w-full sm:flex-1 outline-none  p-4 border ' placeholder='Enter your email id'  />
          <button type='submit' className='py-4 px-8 bg-black text-white cursor-pointer border border-black-500'>Subscribe</button>
        </form>
      </div>
    </div>
  )
}

export default Subscription