import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faLinkedin, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';

const Conatctus = () => {
  return (
    <div className='flex flex-col md:flex-row px-4 md:px-25 py-10 md:py-20 gap-10 md:gap-20 mb-13 mt-4'>
      
      {/* Left Section */}
      <div className='md:w-1/2 mt-10 md:mt-0'>
        <h1 className='mb-6 text-3xl font-semibold text-stone-950'>Contact</h1>
        <p className='text-base font-normal mt-4 text-stone-900 max-w-md'>
          I'm always open to discussing new projects or ideas. Feel free to reach out!
        </p>

        <div className='mt-8 max-w-md'>
          <p className='text-medium font-semibold text-stone-950 mt-5'>E-Mail:</p>
          <p className='text-base font-normal text-stone-800 mt-2'>prabhasgoud123@gmail.com</p>

          <p className='text-medium font-semibold text-stone-950 mt-5'>Phone No.:</p>
          <p className='text-base font-normal text-stone-800 mt-2'>+91 9032358297</p>

          <p className='text-medium font-semibold text-stone-950 mt-5'>Connect with me:</p>
          <div className='flex gap-5 text-3xl mt-3 text-stone-950 cursor-pointer'>
            <FontAwesomeIcon icon={faGithub} />
            <FontAwesomeIcon icon={faLinkedin} />
            <FontAwesomeIcon icon={faInstagram} />
            <FontAwesomeIcon icon={faEnvelope} />
          </div>
        </div>
      </div>

      {/* Right Section - Form */}
      <div className='md:w-1/2 max-w-md'>
        <label className='block text-stone-800 mb-2 font-semibold text-sm'>Your Name</label>
        <input
          type='text'
          placeholder='Enter your name'
          className='border-1  border-stone-300 rounded-lg p-2 w-full mb-4'
        />

        <label className='block text-stone-900 mb-2 font-semibold text-sm'>Your Email</label>
        <input
          type='email'
          placeholder='Enter your e-mail'
          className='border-1  border-stone-300 rounded-lg p-2 w-full mb-4'
        />

        <label className='block text-stone-900 mb-2 font-semibold text-sm'>Your Message</label>
        <textarea
          placeholder='Enter your message'
          className='border-1  border-stone-300 rounded-lg p-2 w-full h-32 resize-y text-left mb-4'
        />

        <button
          type='submit'
          className='rounded-2xl w-full h-12 flex items-center justify-center mt-5 font-semibold bg-stone-300 text-stone-900 hover:bg-stone-400 transition cursor-pointer'
        >
          Submit
        </button>
      </div>

    </div>
  );
}

export default Conatctus;
