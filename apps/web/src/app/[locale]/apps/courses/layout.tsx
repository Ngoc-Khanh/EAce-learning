export default function CoursesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-0 grow overflow-hidden">
      {children}
    </div>
  )
}
