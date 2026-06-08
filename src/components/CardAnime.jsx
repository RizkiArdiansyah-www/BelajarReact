function CardAnime({ title, image, score, episodes }) {
    return (
        <div className="bg-blue-950/60 border border-blue-800/30 rounded-xl overflow-hidden shadow-md hover:scale-105 transition duration-300">
            <img src={image} alt={title} className="w-full h-48 object-cover" />
            <div className="p-4">
                <h2 className="text-white font-bold text-sm mb-2 line-clamp-2">{title}</h2>
                <div className="flex justify-between text-xs text-blue-300/70">
                    <span>⭐ {score}</span>
                    <span>📺 {episodes} eps</span>
                </div>
            </div>
        </div>
    )
}

export default CardAnime