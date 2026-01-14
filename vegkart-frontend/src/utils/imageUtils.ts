// Generate static SVG placeholder images based on product name/category
// This saves storage by using lightweight SVG data URIs instead of external images

const colors = [
  { bg: '#10b981', text: '#ffffff' }, // emerald
  { bg: '#059669', text: '#ffffff' }, // emerald dark
  { bg: '#34d399', text: '#1f2937' }, // emerald light
  { bg: '#16a34a', text: '#ffffff' }, // green
  { bg: '#22c55e', text: '#ffffff' }, // green light
  { bg: '#84cc16', text: '#1f2937' }, // lime
  { bg: '#65a30d', text: '#ffffff' }, // lime dark
]

const getColorForProduct = (name: string): { bg: string; text: string } => {
  const index = name.charCodeAt(0) % colors.length
  return colors[index]
}

export const getProductImage = (productName: string, category?: string): string => {
  const color = getColorForProduct(productName)
  const initials = productName
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  // Generate SVG data URI
  const svg = `
    <svg width="400" height="400" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="400" fill="${color.bg}"/>
      <text 
        x="50%" 
        y="50%" 
        font-family="Arial, sans-serif" 
        font-size="80" 
        font-weight="bold" 
        fill="${color.text}" 
        text-anchor="middle" 
        dominant-baseline="middle"
      >${initials}</text>
      ${category ? `
        <text 
          x="50%" 
          y="65%" 
          font-family="Arial, sans-serif" 
          font-size="24" 
          fill="${color.text}" 
          opacity="0.8"
          text-anchor="middle" 
          dominant-baseline="middle"
        >${category}</text>
      ` : ''}
    </svg>
  `.trim()

  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

// Vegetable category icons (simple SVG)
const categoryIcons: Record<string, string> = {
  'Vegetables': '🥬',
  'Leafy Greens': '🥗',
  'Fruits': '🍎',
  'Herbs': '🌿',
}

export const getProductImageWithIcon = (productName: string, category?: string): string => {
  const color = getColorForProduct(productName)
  const icon = category ? categoryIcons[category] || '🥕' : '🥕'
  
  const svg = `
    <svg width="400" height="400" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${color.bg};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${color.bg}dd;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="url(#grad)"/>
      <text 
        x="50%" 
        y="45%" 
        font-family="Arial, sans-serif" 
        font-size="120" 
        text-anchor="middle" 
        dominant-baseline="middle"
      >${icon}</text>
      <text 
        x="50%" 
        y="70%" 
        font-family="Arial, sans-serif" 
        font-size="32" 
        font-weight="bold"
        fill="${color.text}" 
        text-anchor="middle" 
        dominant-baseline="middle"
      >${productName}</text>
    </svg>
  `.trim()

  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

// Use icon-based images by default
export const getStaticProductImage = (productName: string, category?: string): string => {
  return getProductImageWithIcon(productName, category)
}
