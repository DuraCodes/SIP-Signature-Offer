import React, { useState } from 'react';
import { ShieldCheck, CreditCard, Lock, ArrowLeft, CheckCircle2, Loader2 } from 'lucide-react';
import { useFlutterwave, closePaymentModal } from 'flutterwave-react-v3';

// PASTE YOUR PUBLIC KEY BELOW
const FLUTTERWAVE_PUBLIC_KEY = "FLWPUBK_TEST-2178f89ccd3b03c858efbc247131fe17-X";

interface CheckoutProps {
  onBack: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Flutterwave Configuration
  const config = {
    public_key: FLUTTERWAVE_PUBLIC_KEY,
    tx_ref: `stuckinprofit_${Date.now()}`,
    amount: 50000,
    currency: 'NGN',
    payment_options: 'card,mobilemoney,ussd',
    customer: {
      email: formData.email,
      phone_number: formData.phone,
      name: `${formData.firstName} ${formData.lastName}`,
    },
    customizations: {
      title: 'Stuckinprofit Academy',
      description: 'Lifetime Mentorship Access',
      logo: 'https://drive.google.com/uc?export=view&id=1KnHN3UYd6sKFfhWDmS39AVJ-AsDahozK',
    },
  };

  const handleFlutterwavePayment = useFlutterwave(config);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // 1. Prepare data for Google Sheets
    const payload = {
      ...formData,
      product: "Lifetime Mentorship",
      totalAmount: "50000",
      currency: "NGN",
      timestamp: new Date().toISOString()
    };

    try {
      // 2. Send data to Google Script Webhook first (keep records)
      await fetch("https://script.google.com/macros/s/AKfycbyg5ID6shskpsxTSvzvJ1gITPtwhJ0YGuP-UorTF5xuTPtAf64ukMxUmo7TDeP73ZOQ/exec", {
        method: "POST",
        mode: "no-cors", 
        headers: {
          "Content-Type": "text/plain",
        },
        body: JSON.stringify(payload),
      });

      // 3. Trigger Flutterwave Payment Modal
      handleFlutterwavePayment({
        callback: (response) => {
          console.log(response);
          closePaymentModal();
          
          if (response.status === "successful") {
            alert("Payment Successful! Welcome to the Academy.");
            onBack(); // Navigate back to the Hero section
          } else {
             alert("Payment Failed. Please try again.");
          }
          setIsSubmitting(false);
        },
        onClose: () => {
          setIsSubmitting(false);
        },
      });

    } catch (error) {
      console.error("Error submitting order data:", error);
      setIsSubmitting(false);
      alert("Something went wrong. Please check your connection and try again.");
    }
  };

  return (
    <div className="container mx-auto px-4 pt-28 pb-12 animate-fade-in-up min-h-screen">
      <button 
        onClick={onBack}
        className="mb-8 text-gray-400 hover:text-white transition-colors flex items-center gap-2 group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        Back to Academy
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Left Column: Form */}
        <div className="lg:col-span-2">
          <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-3 mb-8 border-b border-white/10 pb-6">
              <div className="h-10 w-10 rounded-full bg-brand-pink/20 flex items-center justify-center text-brand-pink">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Student Enrollment</h2>
                <p className="text-gray-400 text-sm">Secure your spot in the academy</p>
              </div>
            </div>

            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-pink transition-colors focus:ring-1 focus:ring-brand-pink/50 disabled:opacity-50"
                    placeholder="John"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-pink transition-colors focus:ring-1 focus:ring-brand-pink/50 disabled:opacity-50"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-pink transition-colors focus:ring-1 focus:ring-brand-pink/50 disabled:opacity-50"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-pink transition-colors focus:ring-1 focus:ring-brand-pink/50 disabled:opacity-50"
                  placeholder="+234 800 000 0000"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Full Address</label>
                <input
                  type="text"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-pink transition-colors focus:ring-1 focus:ring-brand-pink/50 disabled:opacity-50"
                  placeholder="Street Address"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">City</label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-pink transition-colors focus:ring-1 focus:ring-brand-pink/50 disabled:opacity-50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">State</label>
                  <input
                    type="text"
                    name="state"
                    required
                    value={formData.state}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-pink transition-colors focus:ring-1 focus:ring-brand-pink/50 disabled:opacity-50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">ZIP Code</label>
                  <input
                    type="text"
                    name="zip"
                    value={formData.zip}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-brand-pink transition-colors focus:ring-1 focus:ring-brand-pink/50 disabled:opacity-50"
                  />
                </div>
              </div>
            </form>
          </div>
        </div>
        
        {/* Right Column: Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 sticky top-24">
            <h3 className="text-xl font-bold text-white mb-6">Order Summary</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-start pb-4 border-b border-white/10">
                <div>
                  <h4 className="font-medium text-white">Lifetime Mentorship</h4>
                  <p className="text-xs text-gray-400 mt-1">Full access to academy & signals</p>
                </div>
                <span className="text-brand-pink font-semibold">₦50,000</span>
              </div>
              
              <div className="flex justify-between items-center text-lg font-bold">
                <span className="text-white">Total</span>
                <span className="text-white">₦50,000</span>
              </div>
            </div>

            <div className="bg-brand-pink/5 border border-brand-pink/20 rounded-lg p-4 mb-6">
              <div className="flex gap-3">
                 <CheckCircle2 size={20} className="text-brand-pink shrink-0" />
                 <div className="text-sm text-gray-300">
                   <p className="mb-1 text-white font-medium">One-time Payment</p>
                   No hidden fees or monthly subscriptions.
                 </div>
              </div>
            </div>

            <button 
              type="submit"
              form="checkout-form"
              disabled={isSubmitting}
              className="w-full relative group overflow-hidden rounded-lg disabled:opacity-75 disabled:cursor-not-allowed"
            >
               <div className="absolute inset-0 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-orange transition-all duration-300 group-hover:scale-105"></div>
               <div className="relative px-6 py-4 flex items-center justify-center gap-2 text-white font-bold">
                 {isSubmitting ? (
                   <>
                     <Loader2 size={18} className="animate-spin" />
                     Processing...
                   </>
                 ) : (
                   <>
                     <Lock size={18} />
                     Pay with Flutterwave
                   </>
                 )}
               </div>
            </button>

            <div className="mt-4 flex justify-center gap-4 text-gray-500 opacity-60">
              <CreditCard size={24} />
              <span className="text-xs self-center">Secure SSL Encryption</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;