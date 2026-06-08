import React from 'react'

const Footer = () => {
  return (
<footer className="py-12 px-6 border-t border-white/10">
  <div className="max-w-6xl mx-auto text-center">
    <h3 className="text-2xl font-bold mb-2">Kunj Amin</h3>

    <p className="text-gray-400 mb-4">
      MERN Stack Developer
    </p>

    <p className="text-sm text-gray-500 flex items-center justify-center gap-2 flex-wrap">
      Built with React, Tailwind CSS, Framer Motion, and

      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4 text-[#8B5CF6] inline"
      >
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>

      for creating great user experiences.
    </p>

    <p className="text-xs text-gray-600 mt-6">
      © 2025 Kunj Amin. All rights reserved.
    </p>
  </div>
</footer>
  )
}

export default Footer
