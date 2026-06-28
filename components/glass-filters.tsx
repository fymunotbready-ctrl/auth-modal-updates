'use client'

export function GlassFilters() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }}>
      <defs>
        {/* Displacement Mapping for Refraction Effect */}
        <filter id="glassRefraction">
          {/* Turbulence for organic displacement */}
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.02"
            numOctaves="3"
            result="noise"
            seed="2"
            stitchTiles="stitch"
          />
          {/* Animate the turbulence for living effect */}
          <animate
            attributeName="baseFrequency"
            values="0.02; 0.025; 0.02"
            dur="4s"
            repeatCount="indefinite"
          />
          
          {/* Displacement map with refraction */}
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="3"
            xChannelSelector="R"
            yChannelSelector="G"
            result="displaced"
          />
          
          {/* Color Matrix to prevent muddy appearance */}
          <feColorMatrix
            in="displaced"
            type="saturate"
            values="1.15"
            result="saturated"
          />
          
          {/* Brightness boost for clarity */}
          <feComponentTransfer in="saturated">
            <feFuncR type="linear" slope="1.08" intercept="0.02" />
            <feFuncG type="linear" slope="1.08" intercept="0.02" />
            <feFuncB type="linear" slope="1.08" intercept="0.02" />
          </feComponentTransfer>
        </filter>

        {/* Premium Gooey Morph Effect */}
        <filter id="glassGooey">
          {/* Blur to create smoothing */}
          <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="coloredBlur" />
          
          {/* Morphology to smooth edges */}
          <feMorphology
            in="coloredBlur"
            operator="dilate"
            radius="2"
            result="morphed"
          />
          
          {/* Blend with original for gooey effect */}
          <feBlend in="morphed" in2="SourceGraphic" mode="lighten" />
        </filter>

        {/* Enhanced Lensing/Refraction with SDF-like effect */}
        <filter id="glassLensing">
          {/* High-frequency noise for detail */}
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.08"
            numOctaves="4"
            result="detailNoise"
            seed="5"
          />
          
          {/* Displace for lens distortion */}
          <feDisplacementMap
            in="SourceGraphic"
            in2="detailNoise"
            scale="4"
            xChannelSelector="R"
            yChannelSelector="G"
            result="lensed"
          />
          
          {/* Enhance contrast for SDF-like appearance */}
          <feComponentTransfer in="lensed">
            <feFuncR type="linear" slope="1.12" intercept="0.01" />
            <feFuncG type="linear" slope="1.12" intercept="0.01" />
            <feFuncB type="linear" slope="1.12" intercept="0.01" />
            <feFuncA type="linear" slope="0.95" intercept="0.02" />
          </feComponentTransfer>
        </filter>

        {/* Signed Distance Field (SDF) Edge Enhancement */}
        <filter id="glassEdgeEnhance">
          {/* Subtle edge detection using morphology */}
          <feMorphology in="SourceGraphic" operator="erode" radius="1" result="eroded" />
          
          {/* Difference to highlight edges */}
          <feComposite
            in="SourceGraphic"
            in2="eroded"
            operator="arithmetic"
            k1="0"
            k2="1"
            k3="-1"
            k4="0"
            result="edges"
          />
          
          {/* Blur edges subtly */}
          <feGaussianBlur in="edges" stdDeviation="0.5" result="edgeBlur" />
          
          {/* Add back original with enhanced edges */}
          <feComposite
            in="SourceGraphic"
            in2="edgeBlur"
            operator="arithmetic"
            k1="0"
            k2="1"
            k3="0.15"
            k4="0"
          />
        </filter>

        {/* Color Matrix to maintain vibrancy during blur */}
        <filter id="glassColorMatrix">
          {/* Enhance contrast */}
          <feColorMatrix
            type="matrix"
            values="1.2  0    0    0  0
                    0    1.2  0    0  0
                    0    0    1.2  0  0
                    0    0    0    1  0"
            result="contrast"
          />
          
          {/* Increase saturation */}
          <feColorMatrix
            in="contrast"
            type="saturate"
            values="1.2"
            result="saturated"
          />
          
          {/* Slight brightness to prevent muddiness */}
          <feComponentTransfer in="saturated">
            <feFuncA type="linear" slope="0.98" intercept="0.01" />
          </feComponentTransfer>
        </filter>

        {/* Combined Ultra Premium Effect */}
        <filter id="glassPremium">
          {/* Base displacement */}
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.015"
            numOctaves="4"
            result="turbulence"
            seed="7"
          />
          
          {/* Animate turbulence */}
          <animate
            attributeName="baseFrequency"
            values="0.015; 0.018; 0.015"
            dur="6s"
            repeatCount="indefinite"
          />
          
          {/* Primary displacement for refraction */}
          <feDisplacementMap
            in="SourceGraphic"
            in2="turbulence"
            scale="3.5"
            xChannelSelector="R"
            yChannelSelector="G"
            result="displaced"
          />
          
          {/* Secondary high-freq displacement for detail */}
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.1"
            numOctaves="3"
            result="detailTurbulence"
            seed="3"
          />
          
          <feDisplacementMap
            in="displaced"
            in2="detailTurbulence"
            scale="1.5"
            xChannelSelector="R"
            yChannelSelector="B"
            result="detailed"
          />
          
          {/* Color enhancement triple-layer */}
          <feColorMatrix
            in="detailed"
            type="saturate"
            values="1.25"
            result="saturated"
          />
          
          <feComponentTransfer in="saturated">
            <feFuncR type="linear" slope="1.1" intercept="0.015" />
            <feFuncG type="linear" slope="1.1" intercept="0.015" />
            <feFuncB type="linear" slope="1.1" intercept="0.015" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>
  )
}
