import { greatVibes } from "@/app/layout";
import { cn } from "@/lib/utils";
import { ArrowRight, Github, Linkedin, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  const vibes = greatVibes?.className;

  return (
    <section className='relative z-10 max-w-7xl mx-auto px-8 pt-20 pb-32'>
      <div
        className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 transition-all duration-1000`}
      >
        {/* Text Content */}
        <div className='flex-1'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6'>
            <Sparkles className='w-4 h-4 text-blue-400' />
            <span className='text-sm text-blue-400'>
              Available for freelance work
            </span>
          </div>

          <h1 className='font-bold mb-4 leading-tight'>
            <span className='block text-2xl text-foreground mb-3'>
              Hi, I&apos;m{" "}
            </span>
            <span
              className={cn(
                vibes,
                "text-5xl md:text-7xl bg-linear-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent"
              )}
            >
              Zakaria Bin Nizam
            </span>
          </h1>

          <h2 className='text-2xl md:text-3xl text-muted-foreground font-semibold mb-6'>
            Full-Stack Web Developer
          </h2>

          <p
            className={cn(
              "text-lg text-accent-foreground mb-8 max-w-xl leading-relaxed"
            )}
          >
            I&apos;m a passionate web developer with 5+ years of experience
            building modern, scalable web applications. I specialize in Next.js,
            React, and creating seamless user experiences that make a
            difference.
          </p>

          <div className='flex items-center gap-4'>
            {/*  */}
            <Link
              href='/project'
              className={cn(
                vibes,
                "group px-8 py-2 text-2xl custom-btn-color rounded-lg font-semibold flex items-center gap-2 transition-all"
              )}
            >
              view my work
              <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
            </Link>

            {/* cv download btn */}
            <Link
              href='/zakaria_bn_CV.pdf'
              target='_blank'
              download
              className={cn(
                vibes,
                "px-8 py-2 border text-2xl text-secondary-foreground border-gray-700 hover:border-gray-600 rounded-lg font-semibold transition-all"
              )}
            >
              download cv
            </Link>
          </div>

          {/* Social Links */}
          <div className='flex items-center gap-4 mt-2'>
            <Link
              href='#'
              className='w-10 h-10 rounded-full bg-gray-900 border-2 border-secondary/40 hover:bg-gray-800 hover:border-secondary flex items-center justify-center transition-all hover:scale-110'
            >
              <Github className='w-5 h-5' />
            </Link>
            <Link
              href='#'
              className='w-10 h-10 rounded-full bg-gray-900 border-2 border-secondary/40 hover:bg-gray-800 hover:border-secondary flex items-center justify-center transition-all hover:scale-110'
            >
              <Linkedin className='w-5 h-5' />
            </Link>
          </div>
        </div>

        {/* Profile Image */}
        <div className='relative'>
          <div className='absolute inset-0 bg-linear-to-r from-blue-500 to-cyan-500 rounded-full blur-2xl opacity-20 animate-pulse' />
          <div className='relative w-80 h-80 rounded-full bg-linear-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 flex items-center justify-center overflow-hidden'>
            {/* Placeholder - replace with your image */}
            <div className='text-center'>
              <div className='w-45 h-45 mx-auto mb-4 rounded-full bg-linear-to-br from-blue-600 to-cyan-600 flex items-center justify-center text-6xl font-bold overflow-hidden'>
                <Image
                  src='/profile_image.png'
                  alt={"Profile image of zakaria"}
                  width={350}
                  height={200}
                />
              </div>
              {/* <p className='text-gray-400 text-sm'>Your Photo Here</p> */}
            </div>
          </div>
          {/* Decorative elements */}
          <div className='absolute -top-4 -right-4 w-24 h-24 bg-blue-500/10 rounded-full border border-blue-500/20' />
          <div className='absolute -bottom-4 -left-4 w-32 h-32 bg-cyan-500/10 rounded-full border border-cyan-500/20' />
        </div>
      </div>
    </section>
  );
}
