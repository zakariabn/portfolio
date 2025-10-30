"use client";
import { ArrowRight } from "lucide-react";

export default function ContactForm() {
  return (
    <div className='shadow-lg shadow-foreground/50 rounded-2xl p-8'>
      <form
        className='space-y-6'
        onSubmit={(e) => {
          e.preventDefault();
          alert("Form submitted! (Connect to your backend)");
        }}
      >
        <div>
          <label htmlFor='name' className='block text-sm font-semibold mb-2'>
            Your Name
          </label>
          <input
            type='text'
            id='name'
            name='name'
            required
            placeholder='John Doe'
            className='w-full px-4 py-3 bg-sky-50 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-white placeholder-gray-500'
          />
        </div>

        <div>
          <label htmlFor='email' className='block text-sm font-semibold mb-2'>
            Email Address
          </label>
          <input
            type='email'
            id='email'
            name='email'
            required
            placeholder='john@example.com'
            className='w-full px-4 py-3 bg-sky-50 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-white placeholder-gray-500'
          />
        </div>

        <div>
          <label htmlFor='subject' className='block text-sm font-semibold mb-2'>
            Subject
          </label>
          <input
            type='text'
            id='subject'
            name='subject'
            required
            placeholder='Project Inquiry'
            className='w-full px-4 py-3 bg-sky-50 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-white placeholder-gray-500'
          />
        </div>

        <div>
          <label htmlFor='message' className='block text-sm font-semibold mb-2'>
            Message Details
          </label>
          <textarea
            id='message'
            name='message'
            required
            rows={5}
            placeholder='Tell me about your project...'
            className='w-full px-4 py-3 bg-sky-50 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-white placeholder-gray-500 resize-none'
          />
        </div>

        <button
          type='submit'
          className='w-full px-8 py-4 text-white custom-btn-color rounded-lg font-semibold transition-all flex items-center justify-center gap-2 group'
        >
          Send Message
          <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
        </button>

        <p className='text-xs text-gray-500 text-center'>
          I&apos;ll get back to you within 24 hours
        </p>
      </form>
    </div>
  );
}
