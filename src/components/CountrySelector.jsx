import { motion } from "framer-motion"
import { useState, useMemo, useEffect } from "react"
import { FaSearch, FaHome, FaTimes, FaCheck } from "react-icons/fa"
import { useDropData } from "../providers/OrderContextProvider";

const countries = [
    { code: "US", name: "United States", continent: "North America" },
    { code: "GB", name: "United Kingdom", continent: "Europe" },
    { code: "CA", name: "Canada", continent: "North America" },
    { code: "AU", name: "Australia", continent: "Oceania" },
    { code: "FR", name: "France", continent: "Europe" },
    { code: "DE", name: "Germany", continent: "Europe" }
];

const cardVariants = {
    enter: { opacity: 0 },
    center: { opacity: 1 },
    exit: { opacity: 0 }
};

export const CountrySelector = ({ setSelectedDropData }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const { selectedDropData } = useDropData();
    
    const filteredCountries = useMemo(() => {
        const searchTermLower = searchTerm.trim().toLowerCase();
        if (!searchTermLower) return countries;
        
        return countries.filter(country => 
            country.name.toLowerCase().includes(searchTermLower) ||
            country.continent.toLowerCase().includes(searchTermLower) ||
            country.code.toLowerCase().includes(searchTermLower)
        );
    }, [searchTerm]);

    const handleSearchChange = (e) => {
        const value = e.target.value;
        const sanitizedValue = value.replace(/[^\w\s]/gi, '');
        setSearchTerm(sanitizedValue);
    };

    const handleCountrySelect = (country) => {
        setSelectedDropData(prev => ({...prev, country}));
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
            key="country"
            initial="enter"
            animate="center"
            exit="exit"
            variants={cardVariants}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="bg-white p-8 rounded-lg shadow-sm"
        >
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
                <div className="flex items-center justify-between w-full md:w-auto">
                    <h2 className="text-2xl md:text-3xl font-medium text-slate-900 flex items-center">
                        <FaHome className="mr-4 text-slate-700" />
                        Select Country
                    </h2>
                </div>
                <div className="relative w-full md:w-auto flex items-center gap-4">
                    <div className="relative flex-1 md:w-96">
                        <input
                            type="text"
                            placeholder="Search countries..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                            onFocus={() => setIsSearchFocused(true)}
                            onBlur={() => setIsSearchFocused(false)}
                            className={`pl-12 pr-12 py-3 border rounded-lg ${
                                isSearchFocused 
                                    ? 'border-slate-900' 
                                    : 'border-slate-200'
                            } outline-none w-full transition-all duration-200`}
                            aria-label="Search countries"
                            role="searchbox"
                        />
                        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm('')}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                                aria-label="Clear search"
                            >
                                <FaTimes />
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {filteredCountries.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredCountries.map((country) => (
                        <motion.button
                            key={country.code}
                            onClick={() => handleCountrySelect(country)}
                            className={`group flex flex-col items-center cursor-pointer p-4 rounded-lg transition-all duration-200
                                ${selectedDropData?.country?.code === country.code
                                    ? 'bg-slate-50 border-2 border-slate-900'
                                    : 'bg-white border border-slate-200 hover:border-slate-900'
                                }
                            `}
                        >
                            <div className="relative w-14 h-10 mb-4 overflow-hidden rounded-md">
                                <img
                                    src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`}
                                    alt={`Flag of ${country.name}`}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                            </div>
                            <div className="flex flex-col flex-1 items-center">
                                <h3 className="text-base font-medium text-slate-900 mb-1 text-center">{country.name}</h3>
                                <p className="text-sm text-slate-600">{country.continent}</p>
                                {selectedDropData?.country?.code === country.code && (
                                    <motion.div 
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="mt-2"
                                    >
                                        <div className="bg-slate-900 text-white p-1.5 rounded-full">
                                            <FaCheck className="text-sm" />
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
                    className="text-center py-16 text-slate-500"
                >
                    <FaSearch className="text-4xl mb-4 mx-auto text-slate-300" />
                    <button
                        onClick={() => setSearchTerm('')}
                        className="px-6 py-2 rounded-lg border border-slate-200 text-slate-600 hover:border-slate-900 hover:text-slate-900 font-medium transition-all duration-200"
                    >
                        Clear search
                    </button>
                </motion.div>
            )}
        </motion.div>
    );
};
