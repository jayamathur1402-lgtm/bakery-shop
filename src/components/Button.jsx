function Button(){
  return(
    <button
    onClick={onClick}
    className="bg-[#6B4226] text-white px-6 py-3 rounded-full hover:bg-pink-500 transition-duration-300 shadow-lg">
      {text}
    </button>
  )
}
export default Button