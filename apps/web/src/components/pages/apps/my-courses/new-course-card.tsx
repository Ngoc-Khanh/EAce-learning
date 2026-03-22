'use client'

import { FileInput, FilePlus, FilePlus2 } from 'lucide-react'

const NewCourseCard = () => {
  return (
    <div className="relative col-span-1 inline-flex h-40 flex-col rounded-xl border border-dashed border-[#2A2A2E] bg-[#212124] transition-all duration-300 hover:border-[#3A3A3E] hover:bg-[#252528]">
      <div className="grow p-3">
        <div className="px-4 pt-1 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#5A5A63]">
          Tạo khoá học
        </div>
        <button
          type="button"
          className="mb-0.5 flex w-full items-center rounded-lg px-4 py-1.5 text-[13px] font-medium text-[#8B8B95] transition-colors duration-150 hover:bg-white/4 hover:text-[#C8C8CD]"
        >
          <FilePlus className="mr-2.5 size-4 shrink-0 opacity-70" />
          Tạo mới
        </button>
        <button
          type="button"
          className="mb-0.5 flex w-full items-center rounded-lg px-4 py-1.5 text-[13px] font-medium text-[#8B8B95] transition-colors duration-150 hover:bg-white/4 hover:text-[#C8C8CD]"
        >
          <FilePlus2 className="mr-2.5 size-4 shrink-0 opacity-70" />
          Tạo từ mẫu
        </button>
        <button
          type="button"
          className="flex w-full items-center rounded-lg px-4 py-1.5 text-[13px] font-medium text-[#8B8B95] transition-colors duration-150 hover:bg-white/4 hover:text-[#C8C8CD]"
        >
          <FileInput className="mr-2.5 size-4 shrink-0 opacity-70" />
          Nhập file
        </button>
      </div>
    </div>
  )
}

export default NewCourseCard
