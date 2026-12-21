export default function SectionHeading({ title, children }) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{title}</h2>
      {children && <p className="mt-4 text-pretty text-base leading-relaxed text-muted sm:text-lg">{children}</p>}
    </div>
  )
}
