function ProductCard({name, image, price}){

    const buyNow = () =>{
            alert("Item added to your cart")
        }
    return(
       <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:-translate-y-2-transition">
        <img 
         src={image}
         alt={name}
         className="h-64 w-full object-cover"
         />
         <div className="p-6">
            <h2 className="text-xl font-bold text-[#6B4226]">
                {name}
            </h2>
            <p className="text-pink-600 font-bold my-3">
                RS{price}
            </p>
            <button 
            onClick={buyNow}
            className="bg-[#6B4226] text-white w-full py-3 rounded-full hover:bg-pink-500 transition"
            >
                Buy Now
            </button>
         </div>
       </div> 
    )
}
export default ProductCard;