export const Error404 = () => {
    return (
        <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 px-4 py-8">
            <div className="relative">
                <h1 className="text-7xl md:text-9xl font-extrabold text-gray-800">404</h1>
                <div className="bg-red-500 px-3 py-1 md:px-4 md:py-2 text-xs md:text-sm rounded-lg rotate-12 absolute -right-4 md:-right-8 top-0 text-white shadow-lg">
                    Page Not Found
                </div>
            </div>
            
            <p className="text-gray-600 text-lg md:text-xl mt-6 md:mt-8 text-center max-w-md px-4">
                Oops! The page you're looking for seems to have wandered off into the digital wilderness.
            </p>

            <div className="mt-8 md:mt-12 flex flex-col sm:flex-row gap-4">
                <button className="group relative w-full sm:w-auto">
                    <a href="/"
                        className="relative inline-block text-sm font-medium text-white group focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 rounded-lg overflow-hidden w-full">
                        <span className="absolute inset-0 transition-transform translate-x-1 translate-y-1 bg-red-500 group-hover:translate-y-0 group-hover:translate-x-0 duration-200"></span>
                        <span className="relative block px-6 md:px-8 py-3 bg-gray-800 border border-current rounded-lg hover:bg-gray-700 transition-colors duration-200">
                            Return Home
                        </span>
                    </a>
                </button>

                <button 
                    onClick={() => window.history.back()}
                    className="w-full sm:w-auto px-6 md:px-8 py-3 text-sm font-medium text-gray-700 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                    Go Back
                </button>
            </div>

            <div className="mt-12 md:mt-16 text-gray-400 text-xs md:text-sm">
                Lost in space...
            </div>
        </div>
    )
}