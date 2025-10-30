import { Github, Linkedin } from "lucide-react";
import Link from "next/link";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section
      id='contact'
      className='relative z-10 max-w-7xl mx-auto px-8 py-32'
    >
      <div className='grid lg:grid-cols-2 gap-12 '>
        {/* Left side - Info */}
        <div className='flex flex-col'>
          {/* header */}
          <div>
            <h2 className='text-4xl md:text-5xl font-bold mb-6'>
              Let&apos;s Build Something
              <span className='block bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent'>
                Amazing Together
              </span>
            </h2>
            <p className='text-xl text-gray-400 mb-8'>
              Have a project in mind? I&apos;m always open to discussing new
              opportunities, creative ideas, or partnerships.
            </p>
          </div>

          {/* Stats */}
          <div className='mb-8 grow grid grid-cols-3 gap-4  pt-8 border-t border-gray-800'>
            <div>
              <p className='text-3xl font-bold text-blue-400'>5+</p>
              <p className='text-sm text-gray-500'>Years Experience</p>
            </div>
            <div>
              <p className='text-3xl font-bold text-cyan-400'>50+</p>
              <p className='text-sm text-gray-500'>Projects Completed</p>
            </div>
            <div>
              <p className='text-3xl font-bold text-purple-400'>30+</p>
              <p className='text-sm text-gray-500'>Happy Clients</p>
            </div>
          </div>

          {/* Contact Info */}
          <div className='flex gap-6'>
            {/* <div className='flex items-center gap-2 text-gray-300'>
              <div className='w-12 h-12 rounded-lg bg-gray-900 flex items-center justify-center'>
                <Mail className='w-5 h-5 text-blue-400' />
              </div>
              <div>
                <p className='text-sm text-gray-500'>Email</p>
                <p className='font-semibold'>zakaria.bn.dev@gmail.coim</p>
              </div>
            </div> */}

            <div className='flex items-center gap-2 text-gray-300'>
              <div className='w-12 h-12 rounded-lg bg-gray-200 flex items-center justify-center'>
                <Github className='w-5 h-5 text-blue-400' />
              </div>
              <div>
                <p className='text-sm text-gray-500'>GitHub</p>
                <Link
                  className='font-semibold'
                  href={"https://github.com/zakariabn"}
                  target='_blank'
                  replace
                >
                  @zakariabn
                </Link>
              </div>
            </div>

            <div className='flex items-center gap-2 text-gray-300'>
              <div className='w-12 h-12  rounded-lg bg-gray-200 flex items-center justify-center'>
                <Linkedin className='w-5 h-5 text-blue-400' />
              </div>
              <div>
                <p className='text-sm text-gray-500'>LinkedIn</p>
                <Link
                  className='font-semibold'
                  href={"https://www.linkedin.com/in/zakaria-bn"}
                  target='_blank'
                  replace
                >
                  /in/zakaria-bn
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Contact Form */}
        <ContactForm />
      </div>
    </section>
  );
}
