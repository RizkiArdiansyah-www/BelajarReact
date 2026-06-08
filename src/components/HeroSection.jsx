function HeroSection({ title, subtitle, onExplore }) {
    return (
        <section className="bg-gradient-to-br from-purple-900 via-gray-900 to-black text-white py-24 px-8 text-center">
            <h1 className="text-5xl font-extrabold mb-4 text-purple-300">{title}</h1>
            <p className="text-lg text-gray-300 mb-8 max-w-xl mx-auto">{subtitle}</p>
            <button
                onClick={onExplore}
                className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-8 py-3 rounded-full transition duration-300"
            >
                Explore Anime
            </button>
        </section>
    )
}

export default HeroSection