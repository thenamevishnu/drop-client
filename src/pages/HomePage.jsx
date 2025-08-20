import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { CountrySelector } from "../components/CountrySelector";
import { CitySelector } from "../components/CitySelector";
import { NeighbourhoodSelector } from "../components/NeighbourhoodSelector";
import { ProductSelector } from "../components/ProductSelector";
import { Checkout } from "../components/Checkout";
import { useDropData } from "../providers/OrderContextProvider";

export const HomePage = () => {
    const {selectedDropData, setSelectedDropData} = useDropData();
    const [step, setStep] = useState(1);

    const resetSelections = (currentStep) => {
        if (currentStep <= 1) {
            setSelectedDropData(prev => ({...prev, country: null}));
        }
        if (currentStep <= 2) {
            setSelectedDropData(prev => ({...prev, city: null}));
        }
        if (currentStep <= 3) {
            setSelectedDropData(prev => ({...prev, neighbour: null}));
        }
        if (currentStep <= 4) {
            setSelectedDropData(prev => ({...prev, product: null}));
        }
        if (currentStep <= 5) {
            setSelectedDropData(prev => ({...prev, quantity: 1}));
        }
    };

    useEffect(() => {
        if (selectedDropData?.country) setStep(2);
        if (selectedDropData?.city) setStep(3);
        if (selectedDropData?.neighbour) setStep(4);
        if (selectedDropData?.product) setStep(5);
    }, [selectedDropData]);

    const renderStep = () => {
        switch(step) {
            case 1:
                return (
                    <CountrySelector 
                        selectedCountry={selectedDropData?.country}
                        setSelectedDropData={setSelectedDropData}
                    />
                );
            case 2:
                return (
                    <CitySelector 
                        selectedCountry={selectedDropData?.country}
                        selectedCity={selectedDropData?.city}
                        setSelectedDropData={setSelectedDropData}
                        selectedDropData={selectedDropData}
                        onBack={() => {
                            resetSelections(1);
                            setStep(1);
                        }}
                    />
                );
            case 3:
                return (
                    <NeighbourhoodSelector 
                        selectedCity={selectedDropData?.city}
                        selectedNeighbourhood={selectedDropData?.neighbour}
                        setSelectedDropData={setSelectedDropData}
                        onBack={() => {
                            resetSelections(2);
                            setStep(2);
                        }}
                    />
                );
            case 4:
                return (
                    <ProductSelector 
                        selectedProduct={selectedDropData?.product}
                        setSelectedDropData={setSelectedDropData}
                        onBack={() => {
                            resetSelections(3);
                            setStep(3);
                        }}
                    />
                );
            case 5:
                return (
                    <Checkout 
                        quantity={selectedDropData?.quantity || 1}
                        setSelectedDropData={setSelectedDropData}
                        selectedDropData={selectedDropData}
                        onBack={() => {
                            resetSelections(4);
                            setStep(4);
                        }}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-6">
            <div className="mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">Order Products</h1>
                <AnimatePresence mode="wait">
                    {renderStep()}
                </AnimatePresence>
            </div>
        </div>
    );
};
