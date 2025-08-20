import { motion } from "framer-motion"
import { useState, useMemo, useEffect } from "react"
import { FaSearch, FaHome, FaTimes, FaCheck } from "react-icons/fa"

const cities = {
    "US": [
        { id: "us1", name: "New York", region: "Northeast", description: "The Big Apple - Cultural and financial hub" },
        { id: "us2", name: "Los Angeles", region: "West Coast", description: "Entertainment capital of the world" },
        { id: "us3", name: "Chicago", region: "Midwest", description: "The Windy City with stunning architecture" }
    ],
    "GB": [
        { id: "gb1", name: "London", region: "England", description: "Historic capital with modern charm" },
        { id: "gb2", name: "Manchester", region: "England", description: "Industrial heritage meets modern culture" },
        { id: "gb3", name: "Birmingham", region: "England", description: "Britain's second city with rich diversity" }
    ],
    "CA": [
        { id: "ca1", name: "Toronto", region: "Ontario", description: "Multicultural metropolis by Lake Ontario" },
        { id: "ca2", name: "Vancouver", region: "British Columbia", description: "Pacific gem surrounded by nature" },
        { id: "ca3", name: "Montreal", region: "Quebec", description: "French-Canadian culture and history" }
    ],
    "AU": [
        { id: "au1", name: "Sydney", region: "New South Wales", description: "Harbor city with iconic landmarks" },
        { id: "au2", name: "Melbourne", region: "Victoria", description: "Cultural capital with European flair" },
        { id: "au3", name: "Brisbane", region: "Queensland", description: "Sunshine state's vibrant capital" }
    ],
    "FR": [
        { id: "fr1", name: "Paris", region: "Île-de-France", description: "City of Light and romance" },
        { id: "fr2", name: "Lyon", region: "Auvergne-Rhône-Alpes", description: "Gastronomic capital of France" },
        { id: "fr3", name: "Marseille", region: "Provence-Alpes", description: "Historic Mediterranean port city" }
    ],
    "DE": [
        { id: "de1", name: "Berlin", region: "Berlin", description: "Dynamic capital with rich history" },
        { id: "de2", name: "Munich", region: "Bavaria", description: "Traditional charm meets modernity" },
        { id: "de3", name: "Hamburg", region: "Hamburg", description: "Maritime gateway to the world" }
    ]
};

const cardVariants = {
    enter: { opacity: 0 },
    center: { opacity: 1 },
    exit: { opacity: 0 }
};

export const CitySelector = ({ selectedCountry, selectedDropData, setSelectedDropData, onBack }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    
    const filteredCities = useMemo(() => {
        if (!cities[selectedCountry?.code]) return [];
        
        const searchTermLower = searchTerm.trim().toLowerCase();
        if (!searchTermLower) return cities[selectedCountry.code];
        
        return cities[selectedCountry.code].filter(city => 
            city.name.toLowerCase().includes(searchTermLower) ||
            city.region.toLowerCase().includes(searchTermLower) ||
            city.description.toLowerCase().includes(searchTermLower)
        );
    }, [searchTerm, selectedCountry?.code]);

    const handleSearchChange = (e) => {
        const value = e.target.value;
        const sanitizedValue = value.replace(/[^\w\s.]/gi, '');
        setSearchTerm(sanitizedValue);
    };

    const handleCitySelect = (city) => {
        setSelectedDropData(prev => ({...prev, city}));
    };

    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                setSearchTerm('');
                setIsSearchFocused(false);
            }
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, []);

    return (
        <motion.div
            key="city"
            initial="enter"
            animate="center"
            exit="exit"
            variants={cardVariants}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="bg-white p-4 sm:p-6 md:p-8 rounded-none border-b border-slate-200 mx-auto"
        >
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 sm:mb-8 md:mb-10 gap-4 sm:gap-5 md:gap-6">
                <div className="flex items-center justify-between w-full md:w-auto">
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-slate-900 flex items-center">
                        <FaHome className="mr-2 sm:mr-3 md:mr-4 text-slate-700" />
                        Select City
                    </h2>
                    <button 
                        onClick={onBack}
                        className="text-slate-600 hover:text-slate-900 md:hidden transition-colors duration-200"
                    >
                        Back
                    </button>
                </div>
                <div className="relative w-full md:w-auto flex items-center gap-2 sm:gap-3 md:gap-4">
                    <div className="relative flex-1 md:w-72 lg:w-96">
                        <input
                            type="text"
                            placeholder="Search cities..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                            onFocus={() => setIsSearchFocused(true)}
                            onBlur={() => setIsSearchFocused(false)}
                            className={`pl-8 sm:pl-10 md:pl-12 pr-8 sm:pr-10 md:pr-12 py-2 sm:py-2.5 md:py-3 border ${
                                isSearchFocused 
                                    ? 'border-slate-900' 
                                    : 'border-slate-200'
                            } outline-none w-full transition-all duration-200`}
                            aria-label="Search cities"
                            role="searchbox"
                        />
                        <FaSearch className="absolute left-3 sm:left-3.5 md:left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm('')}
                                className="absolute right-3 sm:right-3.5 md:right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                                aria-label="Clear search"
                            >
                                <FaTimes />
                            </button>
                        )}
                    </div>
                    <button 
                        onClick={onBack}
                        className="hidden md:block px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 text-slate-600 hover:text-slate-900 font-medium transition-colors duration-200"
                    >
                        Back
                    </button>
                </div>
            </div>

            {filteredCities.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
                    {filteredCities.map((city) => (
                        <motion.button
                            key={city.id}
                            onClick={() => handleCitySelect(city)}
                            className={`group flex flex-col cursor-pointer p-3 sm:p-3.5 md:p-4 transition-all duration-200
                                ${selectedDropData?.city?.id === city.id
                                    ? 'bg-slate-50 border border-slate-900'
                                    : 'bg-white border border-slate-200 hover:border-slate-900'
                                }
                            `}
                        >
                            <div className="flex flex-col flex-1">
                                <p className="text-xs sm:text-sm text-slate-500 mb-1">{city.region}</p>
                                <h3 className="text-sm sm:text-base font-medium text-slate-900 mb-1">{city.name}</h3>
                                <p className="text-xs sm:text-sm text-slate-600">{city.description}</p>
                                {selectedDropData?.city?.id === city.id && (
                                    <motion.div 
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="self-end mt-2"
                                    >
                                        <div className="bg-slate-900 text-white p-1 sm:p-1.5 rounded-full">
                                            <FaCheck className="text-xs sm:text-sm" />
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        </motion.button>
                    ))}
                </div>
            ) : (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12 sm:py-14 md:py-16 text-slate-500"
                >
                    <FaSearch className="text-3xl sm:text-3xl md:text-4xl mb-3 sm:mb-3.5 md:mb-4 mx-auto text-slate-300" />
                    <p className="text-base sm:text-lg mb-3 sm:mb-3.5 md:mb-4">
                        {searchTerm 
                            ? `No cities found matching "${searchTerm}"`
                            : "No cities available for this country"
                        }
                    </p>
                    {searchTerm && (
                        <button
                            onClick={() => setSearchTerm('')}
                            className="px-4 sm:px-5 md:px-6 py-1.5 sm:py-2 border border-slate-200 text-slate-600 hover:border-slate-900 hover:text-slate-900 font-medium transition-all duration-200"
                        >
                            Clear search
                        </button>
                    )}
                </motion.div>
            )}
        </motion.div>
    );
};
