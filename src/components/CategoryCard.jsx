import { Link } from "react-router-dom";

function CategoryCard({title, image, description, link}){
    return(
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:scale-105 transition">
        <img 
        src={image}
        alt={title}
        className="h-60 w-full object-cover"
        />
        <div className="p-6">
            <h2 className="text-2xl font-bold text-[#6B4226]">
                {title}
            </h2>
            <p className="my-4">{description}</p>

            <Link to={link}>
            <button className="bg-[#6B4226] text-white px-6 py-2 rounded-full hover:bg-pink-500">
                Explore
            </button>
            </Link>
        </div>
    </div>
    )
}
export default CategoryCard;