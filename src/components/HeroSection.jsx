function HeroSection({ title, subtitle, onExplore }) {
    return (
        <section className="bg-gradient-to-br from-blue-900 via-blue-950 to-black text-white py-24 px-8 text-center">
            <h1 className="text-5xl font-extrabold mb-4 text-blue-200">{title}</h1>
            <p className="text-lg text-blue-100/70 mb-8 max-w-xl mx-auto">{subtitle}</p>
            <button
                onClick={onExplore}
                className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3 rounded-full transition duration-300"
            >
                Explore Anime
            </button>
        </section>
    )
}

export default HeroSection