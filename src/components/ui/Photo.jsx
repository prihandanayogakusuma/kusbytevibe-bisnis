import { PHOTOS } from '../../data/photos.js'

export default function Photo({ name, className, ...props }) {
  const { src, width, height, alt } = PHOTOS[name]
  return <img src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" className={`object-cover ${className}`} {...props} />
}
