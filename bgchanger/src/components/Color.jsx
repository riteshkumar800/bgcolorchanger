const Color = ({ colr, setClr }) => {
  return (
    <div
      className="h-5 w-8 border-2 rounded-full cursor-pointer"
      style={{ backgroundColor: colr }}
      onClick={() => setClr(colr)}
    ></div>
  )
}

export default Color
