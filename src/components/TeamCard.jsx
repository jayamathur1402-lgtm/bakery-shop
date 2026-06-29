function TeamCard({image, name, role}){
    return(
        <div className="bg-white rounded-3xl shadow-lg text-center p-6 hover:scale-105 transition">
            <img
            src={image}
            alt={name}
            className="w-40 h-40 rounded-full max-auto object-cover"
            />
            <h2 className="text-2xl font-bold mt-5 text-[#6B4226]">
                {name}
            </h2>
            <p className="text-pink-600">
                {role}
            </p>
        </div>
    )
}
export default TeamCard