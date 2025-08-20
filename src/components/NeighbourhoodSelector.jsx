import { motion } from "framer-motion"
import { useState, useMemo, useEffect } from "react"
import { FaSearch, FaHome, FaTimes, FaCheck } from "react-icons/fa"

const neighbourhoods = {
    "us1": [
        { id: "ny1", name: "Manhattan", area: "Downtown", description: "Vibrant downtown area with iconic skyscrapers" },
        { id: "ny2", name: "Brooklyn", area: "North Side", description: "Historic district with diverse culture" },
        { id: "ny3", name: "Queens", area: "Eastern District", description: "Family-friendly neighborhood with parks" }
    ],
    "gb1": [
        { id: "ld1", name: "Westminster", area: "Central London", description: "Historic center with famous landmarks" },
        { id: "ld2", name: "Camden", area: "North London", description: "Cultural hub with vibrant markets" },
        { id: "ld3", name: "Greenwich", area: "South East London", description: "Maritime history and royal heritage" }
    ]
};

const cardVariants = {
    enter: { opacity: 0 },
    center: { opacity: 1 },
    exit: { opacity: 0 }
};

export const NeighbourhoodSelector = ({ selectedCity, selectedNeighbourhood, setSelectedDropData, onBack }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    
    const filteredNeighbourhoods = useMemo(() => {
        const searchTermLower = searchTerm.trim().toLowerCase();
        if (!searchTermLower) return neighbourhoods[selectedCity.id];
        
        return neighbourhoods[selectedCity.id]?.filter(hood => 
            hood.name.toLowerCase().includes(searchTermLower) ||
            hood.area.toLowerCase().includes(searchTermLower) ||
            hood.description.toLowerCase().includes(searchTermLower)
        );
    }, [searchTerm, selectedCity.id]);

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleNeighbourhoodSelect = (hood) => {
        setSelectedDropData(prev => ({...prev, neighbour: hood}));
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
            key="neighbourhood"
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
                        Select Neighbourhood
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
                            placeholder="Search neighbourhoods..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                            onFocus={() => setIsSearchFocused(true)}
                            onBlur={() => setIsSearchFocused(false)}
                            className={`pl-8 sm:pl-10 md:pl-12 pr-8 sm:pr-10 md:pr-12 py-2 sm:py-2.5 md:py-3 border ${
                                isSearchFocused 
                                    ? 'border-slate-900' 
                                    : 'border-slate-200'
                            } outline-none w-full transition-all duration-200`}
                            aria-label="Search neighbourhoods"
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

            {filteredNeighbourhoods && filteredNeighbourhoods.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
                    {filteredNeighbourhoods.map((hood) => (
                        <motion.button
                            key={hood.id}
                            onClick={() => handleNeighbourhoodSelect(hood)}
                            className={`group flex flex-col cursor-pointer p-3 sm:p-3.5 md:p-4 transition-all duration-200
                                ${selectedNeighbourhood?.id === hood.id
                                    ? 'bg-slate-50 border border-slate-900'
                                    : 'bg-white border border-slate-200 hover:border-slate-900'
                                }
                            `}
                        >
                            <div className="flex flex-col flex-1">
                                <p className="text-xs sm:text-sm text-slate-500 mb-1">{hood.area}</p>
                                <h3 className="text-sm sm:text-base font-medium text-slate-900 mb-1">{hood.name}</h3>
                                <p className="text-xs sm:text-sm text-slate-600">{hood.description}</p>
                                {selectedNeighbourhood?.id === hood.id && (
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
                            ? `No neighbourhoods found matching "${searchTerm}"`
                            : "No neighbourhoods available for this city"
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
