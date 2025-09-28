import Image from 'next/image';
import { CenteredHeroGalleryProps } from '@/types';

export default function CenteredHeroGallery({
  title,
  subtitle,
  images,
  className = ''
}: CenteredHeroGalleryProps) {

  // Split images into two rows of 3 images each
  const topRowImages = images.slice(0, 3);
  const bottomRowImages = images.slice(3, 6);

  return (
    // Maximize whitespace with pure white background
    <div className={`relative w-full h-screen bg-white overflow-hidden ${className}`}>
      
      {/* Background set to white */}
      <div className="absolute inset-0 bg-white"></div>
      
      {/* Desktop/Gallery Layout (hidden on mobile) */}
      <div className="hidden lg:block">
        {/* Top row of 3 images */}
        <div className="absolute top-8 left-0 right-0 flex justify-center items-center gap-8 px-8">
          <div className="flex justify-center items-center gap-8 max-w-5xl">
            {topRowImages.map((image, index) => (
              <div 
                key={image?.id || index}
                className="group cursor-pointer transition-all duration-500 hover:scale-105 hover:z-40"
                style={{ zIndex: 10 + index }}
              >
                {image && (
                  <div className="relative w-150 h-150 overflow-hidden rounded-lg shadow-xl transition-all duration-300 bg-white p-2">
                    <div className="relative w-full h-full rounded-md overflow-hidden">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row of 3 images */}
        <div className="absolute bottom-20 left-0 right-0 flex justify-center items-center gap-8 px-8">
          <div className="flex justify-center items-center gap-8 max-w-5xl">
            {bottomRowImages.map((image, index) => (
              <div 
                key={image?.id || index}
                className="group cursor-pointer transition-all duration-500 hover:scale-105 hover:z-40"
                style={{ zIndex: 20 + index }}
              >
                {image && (
                  <div className="relative w-150 h-150 overflow-hidden rounded-lg shadow-xl transition-all duration-300 bg-white p-2">
                    <div className="relative w-full h-full rounded-md overflow-hidden">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RESTORED ORIGINAL Text block location, size, and style (Large, Frosted Glass) - Desktop Only */}
      <div className="hidden lg:flex absolute inset-0 items-center justify-center z-30 pointer-events-none">
        <div className="text-center bg-white/80 backdrop-blur-xl rounded-3xl px-12 py-8 shadow-xl border border-white/20 max-w-2xl mx-4 relative pointer-events-auto">
          
          {/* Backdrop for the frosted glass effect from the original version */}
          <div className="absolute inset-0 bg-white/40 rounded-3xl backdrop-blur-sm -z-10"></div>
          
          {/* Main title - Restored original large size and spacing */}
          <div className="flex justify-center items-center mb-4">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-[0.2em] text-gray-800 drop-shadow-lg text-center">
              {title}
            </h1>
          </div>
          
          {/* Subtitle - Restored original size */}
          {subtitle && (
            <p className="text-lg md:text-xl text-gray-600 font-light drop-shadow-sm mb-4 text-center">
              {subtitle}
            </p>
          )}
          
          {/* Instagram handle component - Restored original style with icon */}
          <div className="flex justify-center items-center mt-4">
            <a 
              href="https://instagram.com/sipsipdesign" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-all duration-300 bg-white/30 px-4 py-2 rounded-full hover:bg-white/50 backdrop-blur-sm text-sm"
            >
              <svg 
                className="w-4 h-4 transition-transform group-hover:scale-110" 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span className="font-medium">@sipsipdesign</span>
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Layout (Retained from original for responsiveness) */}
      <div className="block lg:hidden absolute inset-0 bg-white p-4 pt-24 overflow-y-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-light tracking-[0.15em] text-gray-800 mb-4">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg text-gray-600 font-light mb-6">
              {subtitle}
            </p>
          )}
          
          {/* Mobile Instagram handle */}
          <a 
            href="https://instagram.com/sipsipdesign" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors bg-white/60 px-4 py-2 rounded-full"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            <span className="font-medium">@sipsipdesign</span>
          </a>
        </div>
        
        <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
          {images.map((image) => (
            <div 
              key={image.id}
              className="group cursor-pointer overflow-hidden rounded-2xl bg-white p-2 shadow-lg hover:shadow-xl transition-all duration-300 aspect-square"
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 40vw"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Added absolute positioned footer text as seen in the reference image */}
      <p className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-xs text-gray-400 z-50 hidden lg:block">
        © 2025 sipsipdesign. All rights reserved.
      </p>
    </div>
  );
}