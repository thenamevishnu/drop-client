import { motion } from "framer-motion"
import { FaShoppingCart, FaMinus, FaPlus, FaMapMarkerAlt, FaBitcoin } from "react-icons/fa"
import { useState, useEffect, useMemo } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { api } from "../axios"

const cardVariants = {
    enter: { opacity: 0 },
    center: { opacity: 1 },
    exit: { opacity: 0 }
};

export const Checkout = ({ quantity: initialQuantity, selectedDropData, setSelectedDropData, onBack }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [quantity, setQuantityState] = useState(initialQuantity);
    const [paymentStatus, setPaymentStatus] = useState(null);

    const calculatedTotal = useMemo(() => {
        if (!selectedDropData?.product?.price) return { subtotal: '0.00', total: '0.00' };
        
        const price = parseFloat(selectedDropData.product.price);
        if (isNaN(price)) return { subtotal: '0.00', total: '0.00' };

        const subtotal = price * quantity;
        return {
            subtotal: subtotal.toFixed(2),
            total: subtotal.toFixed(2)
        };
    }, [quantity, selectedDropData?.product?.price]);

    useEffect(() => {
        setSelectedDropData(prev => ({
            ...prev,
            calculatedTotal: calculatedTotal
        }));
    }, [calculatedTotal, setSelectedDropData]);

    const { subtotal, total } = calculatedTotal;

    const formatPrice = (price) => {
        if (!price) return '0.00';
        const numPrice = parseFloat(price);
        return isNaN(numPrice) ? '0.00' : numPrice.toFixed(2);
    };

    const initiateOxapayPayment = async () => {
        setIsLoading(true);
        try {
            const { data: { data: response } } = await api.post('/pay/invoice', {
                amount: total,
                user_id: 123
            });

            console.log(response)

            if(!response?.payment_url) throw new Error('Payment link not found.');
            window.open(response.payment_url, '_blank');
            setPaymentStatus('pending');
        } catch (error) {
            toast.error('Payment initiation failed. Please try again.');
            console.error('Payment error:', error);
            setPaymentStatus('failed');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCheckout = () => {
        if (!selectedDropData?.country?.name || !selectedDropData?.city?.name) {
            toast.error('Please select delivery location');
            return;
        }
        setShowConfirmation(true);
    };

    const handleQuantityChange = (newQuantity) => {
        const updatedQuantity = Math.max(1, newQuantity);
        setQuantityState(updatedQuantity);
        setSelectedDropData(prev => ({...prev, quantity: updatedQuantity}));
    };

    return (
        <>
            <motion.div
                key="checkout"
                initial="enter"
                animate="center"
                exit="exit"
                variants={cardVariants}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="bg-white p-4 sm:p-6 md:p-8 rounded-lg shadow-lg mx-auto max-w-7xl w-full"
            >
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold">Checkout</h2>
                        <FaShoppingCart className="text-2xl text-slate-600" />
                    </div>

                    <div className="border-t border-b py-4">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-lg">Quantity</span>
                            <div className="flex items-center gap-4">
                                <button 
                                    onClick={() => handleQuantityChange(quantity - 1)}
                                    className="p-2 rounded-full hover:bg-slate-100"
                                >
                                    <FaMinus />
                                </button>
                                <span className="text-xl font-medium">{quantity}</span>
                                <button 
                                    onClick={() => handleQuantityChange(quantity + 1)}
                                    className="p-2 rounded-full hover:bg-slate-100"
                                >
                                    <FaPlus />
                                </button>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>${subtotal}</span>
                            </div>
                            <div className="flex justify-between font-bold">
                                <span>Total</span>
                                <span>${total}</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-start gap-2">
                            <FaMapMarkerAlt className="text-slate-600 mt-1" />
                            <div>
                                <h3 className="font-medium">Delivery Location</h3>
                                <p className="text-slate-600">
                                    {selectedDropData?.country?.name && selectedDropData?.city?.name ? 
                                        `${selectedDropData.city.name}, ${selectedDropData.country.name}` :
                                        'Please select delivery location'
                                    }
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={handleCheckout}
                            disabled={isLoading}
                            className="w-full py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 disabled:bg-slate-400"
                        >
                            Proceed to Payment
                        </button>

                        <button
                            onClick={onBack}
                            className="w-full py-3 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50"
                        >
                            Back
                        </button>
                    </div>
                </div>
            </motion.div>

            {showConfirmation && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xl font-medium">Confirm Purchase</h3>
                            <FaBitcoin className="text-yellow-500 text-2xl" />
                        </div>
                        <div className="text-slate-600 mb-6 space-y-2">
                            <p>Product: {selectedDropData?.product?.name}</p>
                            <p>Quantity: {quantity}</p>
                            <p>Delivery to: {selectedDropData?.city?.name}, {selectedDropData?.country?.name}</p>
                            <p className="font-semibold">Total Amount: ${total}</p>
                            <div className="bg-slate-50 p-3 rounded mt-3">
                                <p className="text-sm text-slate-500">Payment will be processed securely via Oxapay Crypto Payment Gateway</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <button
                                onClick={() => {
                                    setShowConfirmation(false);
                                    setPaymentStatus(null);
                                }}
                                className="flex-1 px-4 py-2 border border-slate-300 rounded text-slate-700 hover:bg-slate-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={initiateOxapayPayment}
                                disabled={isLoading}
                                className="flex-1 px-4 py-2 bg-slate-900 text-white rounded hover:bg-slate-800 disabled:bg-slate-400 flex items-center justify-center gap-2"
                            >
                                {isLoading ? (
                                    'Processing...'
                                ) : (
                                    <>
                                        <FaBitcoin />
                                        Pay with Crypto
                                    </>
                                )}
                            </button>
                        </div>
                        {paymentStatus && (
                            <div className={`mt-4 p-3 rounded text-center ${
                                paymentStatus === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                            }`}>
                                {paymentStatus === 'success' ? 
                                    'Payment completed successfully!' : 
                                    'Payment failed. Please try again.'}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
};
