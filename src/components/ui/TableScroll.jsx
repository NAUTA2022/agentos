export default function TableScroll({ children }) {
  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0">
      <div className="min-w-[640px] px-4 sm:px-0">
        {children}
      </div>
    </div>
  )
}
