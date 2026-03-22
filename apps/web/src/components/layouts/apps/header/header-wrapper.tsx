export function HeaderWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div className="sticky top-0 right-0 left-0 z-15 flex min-h-14 shrink-0 grow-0 basis-auto flex-col border-b border-white/8 bg-[#1D1D20]">
        {children}
      </div>
    </div>
  )
}
