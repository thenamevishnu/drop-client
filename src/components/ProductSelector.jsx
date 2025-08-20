import { motion } from "framer-motion"
import { useState, useMemo, useEffect } from "react"
import { FaSearch, FaHome, FaTimes, FaCheck } from "react-icons/fa"

const products = [
    {
        id: 1,
        name: "Premium Coffee",
        price: 29.99,
        image: "https://example.com/coffee.jpg",
        description: "Rich and aromatic premium coffee blend",
        category: "Beverages"
    },
    {
        id: 2,
        name: "Organic Tea",
        price: 19.99,
        image: "https://example.com/tea.jpg",
        description: "Pure organic tea leaves",
        category: "Beverages"
    },
    {
        id: 3,
        name: "Chocolate Bar",
        price: 9.99,
        image: "https://example.com/chocolate.jpg",
        description: "Smooth dark chocolate",
        category: "Confectionery"
    }
];

const cardVariants = {
    enter: { opacity: 0, y: 20 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
};

export const ProductSelector = ({ selectedProduct, setSelectedDropData, onBack }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    
    const filteredProducts = useMemo(() => {
        const searchTermLower = searchTerm.trim().toLowerCase();
        if (!searchTermLower) return products;
        
        return products.filter(product => 
            product.name.toLowerCase().includes(searchTermLower) ||
            product.description.toLowerCase().includes(searchTermLower) ||
            product.category.toLowerCase().includes(searchTermLower) ||
            product.price.toString().includes(searchTermLower)
        );
    }, [searchTerm]);

    const handleSearchChange = (e) => {
        const value = e.target.value;
        const sanitizedValue = value.replace(/[^\w\s.]/gi, '');
        setSearchTerm(sanitizedValue);
    };

    const handleProductSelect = (product) => {
        setSelectedDropData(prev => ({...prev, product}));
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
            key="product"
            initial="enter"
            animate="center"
            exit="exit"
            variants={cardVariants}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="bg-white p-2 sm:p-4 md:p-8 rounded-none border-b border-slate-200 overflow-x-hidden"
        >
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 sm:mb-6 md:mb-10 gap-2 sm:gap-4 md:gap-6">
                <div className="flex items-center justify-between w-full md:w-auto">
                    <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium text-slate-900 flex items-center">
                        <FaHome className="mr-2 sm:mr-3 md:mr-4 text-slate-700" />
                        Select Product
                    </h2>
                    <button 
                        onClick={onBack}
                        className="text-slate-600 hover:text-slate-900 md:hidden transition-colors duration-200 text-sm sm:text-base"
                    >
                        Back
                    </button>
                </div>
                <div className="relative w-full md:w-auto flex items-center gap-2 sm:gap-3 md:gap-4">
                    <div className="relative flex-1 md:w-80 lg:w-96">
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={handleSearchChange}
                            onFocus={() => setIsSearchFocused(true)}
                            onBlur={() => setIsSearchFocused(false)}
                            className={`pl-8 sm:pl-10 md:pl-12 pr-8 sm:pr-10 md:pr-12 py-2 sm:py-2.5 md:py-3 border text-sm sm:text-base ${
                                isSearchFocused 
                                    ? 'border-slate-900' 
                                    : 'border-slate-200'
                            } outline-none w-full transition-all duration-200 rounded-sm`}
                            aria-label="Search products"
                            role="searchbox"
                        />
                        <FaSearch className="absolute left-2 sm:left-3 md:left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm sm:text-base" />
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm('')}
                                className="absolute right-2 sm:right-3 md:right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                                aria-label="Clear search"
                            >
                                <FaTimes className="text-sm sm:text-base" />
                            </button>
                        )}
                    </div>
                    <button 
                        onClick={onBack}
                        className="hidden md:block px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 text-slate-600 hover:text-slate-900 font-medium transition-colors duration-200 text-sm sm:text-base"
                    >
                        Back
                    </button>
                </div>
            </div>

            {filteredProducts && filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-4 md:gap-6">
                    {filteredProducts.map((product) => (
                        <motion.button
                            key={product.id}
                            onClick={() => handleProductSelect(product)}
                            className={`group flex flex-col xs:flex-row cursor-pointer p-2 sm:p-3 md:p-4 transition-all duration-200
                                ${selectedProduct?.id === product.id
                                    ? 'bg-slate-50 border border-slate-900'
                                    : 'bg-white border border-slate-200 hover:border-slate-900'
                                }
                            `}
                        >
                            <div className="w-full xs:w-16 sm:w-20 md:w-24 h-16 sm:h-20 md:h-24 mb-2 xs:mb-0 xs:mr-2 sm:mr-3 md:mr-4 flex-shrink-0">
                                <img 
                                    src={product.image} 
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                            </div>
                            <div className="flex flex-col flex-1 min-w-0">
                                <p className="text-xs text-slate-500 mb-0.5 sm:mb-1">{product.category}</p>
                                <h3 className="text-sm sm:text-base font-medium text-slate-900 mb-0.5 sm:mb-1 truncate">{product.name}</h3>
                                <p className="text-xs sm:text-sm text-slate-600 line-clamp-2">{product.description}</p>
                                <p className="text-base sm:text-lg font-bold text-slate-900 mt-1 sm:mt-2">${product.price}</p>
                                {selectedProduct?.id === product.id && (
                                    <motion.div 
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="self-end mt-1 sm:mt-2"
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
            ) : searchTerm ? (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-8 sm:py-12 md:py-16 text-slate-500"
                >
                    <FaSearch className="text-2xl sm:text-3xl md:text-4xl mb-2 sm:mb-3 md:mb-4 mx-auto text-slate-300" />
                    <p className="text-base sm:text-lg mb-2 sm:mb-3 md:mb-4">No products found matching "{searchTerm}"</p>
                    <button
                        onClick={() => setSearchTerm('')}
                        className="px-4 sm:px-5 md:px-6 py-1.5 sm:py-2 border border-slate-200 text-slate-600 hover:border-slate-900 hover:text-slate-900 font-medium transition-all duration-200 text-sm sm:text-base"
                    >
                        Clear search
                    </button>
                </motion.div>
            ) : (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-8 sm:py-12 md:py-16 text-slate-500"
                >
                    <p className="text-base sm:text-lg">No products available</p>
                </motion.div>
            )}
        </motion.div>
    );
};
