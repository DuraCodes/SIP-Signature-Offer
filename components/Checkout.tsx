import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, CreditCard, Lock, ArrowLeft, CheckCircle2, Loader2, Wifi, ArrowRight, ChevronDown, AlertCircle, X } from 'lucide-react';
import { useFlutterwave, closePaymentModal } from 'flutterwave-react-v3';
import gsap from 'gsap';

// PASTE YOUR PUBLIC KEY BELOW
const FLUTTERWAVE_PUBLIC_KEY = "FLWPUBK_TEST-2178f89ccd3b03c858efbc247131fe17-X";

interface CheckoutProps {
  onBack: () => void;
}

const COUNTRIES = [
  { code: '+234', flag: '🇳🇬', name: 'Nigeria', minLen: 10, maxLen: 11 },
  { code: '+233', flag: '🇬🇭', name: 'Ghana', minLen: 9, maxLen: 10 },
  { code: '+254', flag: '🇰🇪', name: 'Kenya', minLen: 9, maxLen: 10 },
  { code: '+27',  flag: '🇿🇦', name: 'South Africa', minLen: 9, maxLen: 10 },
  { code: '+256', flag: '🇺🇬', name: 'Uganda', minLen: 9, maxLen: 10 },
  { code: '+255', flag: '🇹🇿', name: 'Tanzania', minLen: 9, maxLen: 10 },
  { code: '+250', flag: '🇷🇼', name: 'Rwanda', minLen: 9, maxLen: 10 },
  { code: '+260', flag: '🇿🇲', name: 'Zambia', minLen: 9, maxLen: 10 },
  { code: '+44',  flag: '🇬🇧', name: 'United Kingdom', minLen: 10, maxLen: 11 },
  { code: '+1',   flag: '🇺🇸', name: 'United States', minLen: 10, maxLen: 10 },
];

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
    countryCode: '+234',
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // GSAP Refs
  const headerRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<(HTMLDivElement | null)[]>([]);
  const summaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial States
    gsap.set(headerRef.current, { y: -20, opacity: 0 });
    gsap.set(sectionsRef.current, { y: 20, opacity: 0 });
    gsap.set(summaryRef.current, { x: 20, opacity: 0 });

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.to(headerRef.current, { y: 0, opacity: 1, duration: 0.6 })
      .to(sectionsRef.current, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 }, "-=0.4")
      .to(summaryRef.current, { x: 0, opacity: 1, duration: 0.8 }, "-=0.6");

  }, []);

  const addToSectionsRef = (el: HTMLDivElement | null) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el);
    }
  };


  // Centralized validation logic
  const getFieldError = (name: string, value: string, currentFormData: typeof formData) => {
    let error = '';
    const cleanValue = value ? value.trim() : '';

    switch (name) {
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!cleanValue) {
          error = 'Email is required';
        } else if (!emailRegex.test(cleanValue)) {
          error = 'Please enter a valid email address';
        }
        break;
      
      case 'phone':
        const code = currentFormData.countryCode;
        const country = COUNTRIES.find(c => c.code === code);
        const cleanPhone = cleanValue.replace(/\D/g, ''); // Remove non-digits
        
        if (!cleanValue) {
          error = 'Phone number is required';
        } else if (country) {
          if (cleanPhone.length < country.minLen || cleanPhone.length > country.maxLen) {
             error = `Expected ${country.minLen}-${country.maxLen} digits (Current: ${cleanPhone.length})`;
          }
        }
        break;

      case 'firstName':
        if (!cleanValue) error = 'First name is required';
        break;
      case 'lastName':
        if (!cleanValue) error = 'Last name is required';
        break;
      case 'address':
        if (!cleanValue) error = 'Address is required';
        break;
      case 'city':
        if (!cleanValue) error = 'City is required';
        break;
      case 'state':
        if (!cleanValue) error = 'State is required';
        break;
    }
    return error;
  };

  const validateField = (name: string, value: string, currentFormData = formData) => {
    // If validating countryCode, we actually update the phone error based on the new code
    if (name === 'countryCode') {
       const error = getFieldError('phone', currentFormData.phone, { ...currentFormData, countryCode: value });
       setErrors(prev => ({ ...prev, phone: error }));
       return;
    }

    const error = getFieldError(name, value, currentFormData);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // Update form data
    const updatedFormData = { ...formData, [name]: value };
    setFormData(updatedFormData);

    // Clear error immediately when user types
    if (name !== 'countryCode' && errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    // Clear global errors if user interacts
    if (formError) setFormError(null);
    if (submissionError) setSubmissionError(null);

    // Special case: if changing country code, re-validate existing phone number immediately to show/hide error
    if (name === 'countryCode') {
      validateField('countryCode', value, updatedFormData);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    validateField(name, value);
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
      phone_number: `${formData.countryCode}${formData.phone}`,
      name: `${formData.firstName} ${formData.lastName}`,
    },
    customizations: {
      title: 'Stuckinprofit Academy',
      description: 'Signature Offer Access',
      logo: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', // Transparent placeholder to satisfy type requirements
    },
  };

  const handleFlutterwavePayment = useFlutterwave(config);

  const scrollToTop = () => {
    const formElement = document.getElementById('checkout-form');
    if (formElement) {
       formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Helper function to send data to Google Sheet
  const saveToGoogleSheet = async (transactionData: any) => {
    const payload = {
      // User Data Fields
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: `${formData.countryCode} ${formData.phone}`,
      streetAddress: formData.address, // Updated key to match "Street Address" column
      city: formData.city,
      state: formData.state,
      zipCode: formData.zip, // Updated key to match "ZIP Code" column
      
      // Transaction Metadata
      productName: "Signature offer", // Updated key to match "Product Name" column
      totalAmount: "50000",
      currency: "NGN",
      timestamp: new Date().toISOString(),
      transaction_id: transactionData.transaction_id,
      flw_ref: transactionData.flw_ref,
      status: transactionData.status
    };

    try {
      await fetch("https://script.google.com/macros/s/AKfycbyg5ID6shskpsxTSvzvJ1gITPtwhJ0YGuP-UorTF5xuTPtAf64ukMxUmo7TDeP73ZOQ/exec", {
        method: "POST",
        mode: "no-cors", 
        keepalive: true, // Ensures request completes even if page unloads
        headers: {
          "Content-Type": "text/plain",
        },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      console.error("Background save failed:", error);
      // We do not stop the success flow here because payment was already successful
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmissionError(null);
    
    // Validate all fields strictly before submission
    const formFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state'];
    let hasErrors = false;
    const newErrors: Record<string, string> = {};

    formFields.forEach(field => {
      const value = formData[field as keyof typeof formData];
      const error = getFieldError(field, value, formData);
      if (error) {
        newErrors[field] = error;
        hasErrors = true;
      }
    });

    if (hasErrors) {
      setErrors(newErrors);
      setFormError("Please correct the errors in the highlighted fields below.");
      scrollToTop();
      return;
    }

    setIsSubmitting(true);

    // Trigger Flutterwave Payment Modal
    handleFlutterwavePayment({
      callback: (response) => {
        console.log("Flutterwave Payment Response:", response);
        closePaymentModal();
        
        // Check for 'successful' OR 'completed' status to be safe
        if (response && (response.status === "successful" || response.status === "completed")) {
          
          // Payment Successful: Now save to Google Sheet
          // This executes ONLY after payment is confirmed
          saveToGoogleSheet(response);
          
          setShowSuccess(true);
          setTimeout(() => {
              onBack(); // Navigate back to the Hero section
          }, 3000);
        } else {
            // Only set error if payment was actually attempted but failed/cancelled with an unsuccessful status
            console.warn("Payment status not successful:", response?.status);
            setIsSubmitting(false);
            setSubmissionError("Payment failed. Please try again or use a different payment method.");
            scrollToTop();
        }
      },
      onClose: () => {
        // Reset submitting state if user closes modal without success
        setIsSubmitting(false);
      },
    });
  };

  const getInputClass = (fieldName: string) => {
    const baseClass = "w-full bg-transparent border-b px-1 py-3 text-lg text-white placeholder-gray-400 focus:outline-none transition-colors rounded-t-md";
    if (errors[fieldName]) {
      return `${baseClass} border-red-500 focus:border-red-500 bg-red-500/10`;
    }
    return `${baseClass} border-white/20 focus:border-brand-pink hover:bg-white/5`;
  };

  return (
    <div className="min-h-screen bg-transparent text-white pt-28 pb-12 px-4 md:px-8 font-sans">
      
      {/* Success Overlay */}
      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md animate-fade-in"></div>
          <div className="relative bg-[#0A0C16] border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl text-center max-w-lg w-full transform transition-all scale-100 opacity-100 animate-fade-in-up">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-brand-pink/20 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-brand-purple/20 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="relative mb-6 inline-flex">
               <div className="absolute inset-0 bg-green-500/20 rounded-full animate-pulse"></div>
               <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center border border-green-500/20">
                  <CheckCircle2 size={40} className="text-green-400" />
               </div>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Welcome Aboard!</h2>
            <p className="text-gray-400 text-lg mb-8">Payment successful. You are now part of the Stuckinprofit Academy.</p>
            
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
               <Loader2 size={16} className="animate-spin text-brand-pink" />
               <span>Redirecting you to the dashboard...</span>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        <div ref={headerRef}>
          <button 
            onClick={onBack}
            className="mb-8 text-gray-400 hover:text-white transition-colors flex items-center gap-2 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Back to Academy
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          {/* LEFT COLUMN - FORM */}
          <div className="lg:col-span-7">
            <div ref={headerRef}>
              <h1 className="text-4xl md:text-5xl font-bold mb-2 tracking-tight">Checkout</h1>
              <p className="text-gray-400 mb-12">Secure your lifetime access to the academy.</p>
            </div>

            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-12" noValidate>
              
              {/* Form Validation Error Summary */}
              {formError && (
                <div className="mb-8 bg-red-500/10 border border-red-500/50 rounded-xl p-4 flex items-start justify-between animate-fade-in-up">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-red-500/20 rounded-full shrink-0 mt-0.5">
                      <AlertCircle className="text-red-500" size={20} />
                    </div>
                    <div>
                      <h3 className="text-white font-medium text-lg">There are errors in your form</h3>
                      <p className="text-red-200 text-sm mt-1">{formError}</p>
                    </div>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => setFormError(null)}
                    className="p-2 hover:bg-red-500/20 rounded-lg text-red-300 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              )}

              {/* Submission Error Summary */}
              {submissionError && (
                <div className="mb-8 bg-red-500/10 border border-red-500/50 rounded-xl p-4 flex items-start justify-between animate-fade-in-up">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-red-500/20 rounded-full shrink-0 mt-0.5">
                      <Wifi className="text-red-500" size={20} />
                    </div>
                    <div>
                      <h3 className="text-white font-medium text-lg">Submission Failed</h3>
                      <p className="text-red-200 text-sm mt-1">{submissionError}</p>
                    </div>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => setSubmissionError(null)}
                    className="p-2 hover:bg-red-500/20 rounded-lg text-red-300 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              )}
              
              {/* 1. Contact Information */}
              <div ref={addToSectionsRef}>
                <h2 className="text-xl font-medium mb-6 flex items-center gap-3">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-xs text-white">1</span>
                  Contact information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-gray-500 font-semibold pl-1">First Name</label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={isSubmitting}
                      className={`${getInputClass('firstName')} ${errors.firstName ? 'input-error' : ''}`}
                      placeholder="John"
                    />
                    {errors.firstName && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle size={10} /> {errors.firstName}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-gray-500 font-semibold pl-1">Last Name</label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={isSubmitting}
                      className={`${getInputClass('lastName')} ${errors.lastName ? 'input-error' : ''}`}
                      placeholder="Doe"
                    />
                    {errors.lastName && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle size={10} /> {errors.lastName}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-gray-500 font-semibold pl-1">Phone Number</label>
                    <div className="flex">
                       {/* Country Code Select */}
                       <div className={`relative border-b mr-4 min-w-[100px] ${errors.phone ? 'border-red-500 bg-red-500/10' : 'border-white/20'}`}>
                          <select
                            name="countryCode"
                            value={formData.countryCode}
                            onChange={handleChange}
                            disabled={isSubmitting}
                            className="w-full h-full bg-transparent py-3 pr-6 text-lg text-white appearance-none focus:outline-none cursor-pointer"
                          >
                            {COUNTRIES.map((c) => (
                              <option key={c.code} value={c.code} className="bg-[#020410] text-white">
                                {c.flag} {c.code}
                              </option>
                            ))}
                          </select>
                          <ChevronDown size={14} className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                       </div>
                       <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        disabled={isSubmitting}
                        className={`${getInputClass('phone')} ${errors.phone ? 'input-error' : ''}`}
                        placeholder="800 000 0000"
                      />
                    </div>
                    {errors.phone && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle size={10} /> {errors.phone}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-wider text-gray-500 font-semibold pl-1">Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={isSubmitting}
                      className={`${getInputClass('email')} ${errors.email ? 'input-error' : ''}`}
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle size={10} /> {errors.email}</p>}
                  </div>
                </div>
              </div>

              {/* 2. Billing Details */}
              <div ref={addToSectionsRef}>
                <h2 className="text-xl font-medium mb-6 flex items-center gap-3">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-xs text-white">2</span>
                  Billing details
                </h2>

                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-wider text-gray-500 font-semibold pl-1">Address</label>
                        <input
                        type="text"
                        name="address"
                        required
                        value={formData.address}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        disabled={isSubmitting}
                        className={`${getInputClass('address')} ${errors.address ? 'input-error' : ''}`}
                        placeholder="Street Address"
                        />
                         {errors.address && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle size={10} /> {errors.address}</p>}
                    </div>
                    
                    <div className="grid grid-cols-3 gap-6">
                         <div className="space-y-2">
                            <label className="text-xs uppercase tracking-wider text-gray-500 font-semibold pl-1">City</label>
                            <input
                            type="text"
                            name="city"
                            required
                            value={formData.city}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={`${getInputClass('city')} ${errors.city ? 'input-error' : ''}`}
                            />
                            {errors.city && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle size={10} /> {errors.city}</p>}
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-wider text-gray-500 font-semibold pl-1">State</label>
                            <input
                            type="text"
                            name="state"
                            required
                            value={formData.state}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={`${getInputClass('state')} ${errors.state ? 'input-error' : ''}`}
                            />
                            {errors.state && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle size={10} /> {errors.state}</p>}
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-wider text-gray-500 font-semibold pl-1">Zip</label>
                            <input
                            type="text"
                            name="zip"
                            value={formData.zip}
                            onChange={handleChange}
                            className="w-full bg-transparent border-b border-white/20 px-1 py-3 text-lg text-white placeholder-gray-400 focus:outline-none focus:border-brand-pink transition-colors rounded-t-md hover:bg-white/5"
                            />
                        </div>
                    </div>
                </div>
              </div>

              {/* 3. Payment Method */}
              <div ref={addToSectionsRef}>
                <h2 className="text-xl font-medium mb-6 flex items-center gap-3">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-xs text-white">3</span>
                  Payment method
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <button type="button" className="relative p-4 rounded-xl border border-brand-pink bg-brand-pink/10 flex items-center justify-center gap-2 transition-all hover:bg-brand-pink/20">
                    <span className="font-bold text-white">Flutterwave</span>
                    <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-brand-pink"></div>
                  </button>
                  <button type="button" disabled className="p-4 rounded-xl border border-white/10 bg-white/5 opacity-50 cursor-not-allowed flex items-center justify-center gap-2">
                    <span className="font-bold text-gray-400">Card</span>
                  </button>
                   <button type="button" disabled className="p-4 rounded-xl border border-white/10 bg-white/5 opacity-50 cursor-not-allowed flex items-center justify-center gap-2">
                    <span className="font-bold text-gray-400">Bank</span>
                  </button>
                </div>
              </div>

            </form>
          </div>

          {/* RIGHT COLUMN - SUMMARY */}
          <div ref={summaryRef} className="lg:col-span-5">
            <div className="bg-[#0A0C16]/60 backdrop-blur-xl rounded-3xl p-8 border border-white/10 sticky top-24 shadow-2xl shadow-brand-purple/5">
              
              {/* Card Visual */}
              <div className="w-full aspect-[1.58] rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] p-6 relative overflow-hidden mb-10 text-white shadow-lg transform transition-transform hover:scale-[1.02] duration-500">
                 {/* Decorative circles */}
                 <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
                 <div className="absolute bottom-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                 
                 <div className="relative z-10 h-full flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                       <div className="w-12 h-9 bg-yellow-400/80 rounded-md opacity-90 backdrop-blur-sm">
                           <div className="w-full h-full border border-black/10 rounded-md relative overflow-hidden">
                               <div className="absolute top-1/2 left-0 w-full h-[1px] bg-black/20"></div>
                               <div className="absolute top-0 left-1/2 h-full w-[1px] bg-black/20"></div>
                           </div>
                       </div>
                       <Wifi className="rotate-90 opacity-80" size={24} />
                    </div>
                    
                    <div className="space-y-4">
                       <div className="font-mono text-xl tracking-widest opacity-90 text-shadow-sm">
                         •••• •••• •••• 4242
                       </div>
                       <div className="flex justify-between items-end">
                          <div>
                             <div className="text-[10px] uppercase tracking-wider opacity-70 mb-1">Card Holder</div>
                             <div className="font-medium tracking-wide uppercase truncate max-w-[150px]">
                                {formData.firstName && formData.lastName ? `${formData.firstName} ${formData.lastName}` : 'YOUR NAME'}
                             </div>
                          </div>
                          <div className="text-right">
                             <div className="text-[10px] uppercase tracking-wider opacity-70 mb-1">Expires</div>
                             <div className="font-medium">12/28</div>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Order Details */}
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-medium">Order Summary</h3>
                <span className="bg-white/10 px-3 py-1 rounded-full text-xs font-medium text-gray-300">1 Item</span>
              </div>

              <div className="space-y-4 mb-8">
                 <div className="flex justify-between items-center py-4 border-b border-white/5">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-lg bg-brand-pink/20 flex items-center justify-center text-brand-pink">
                          <ShieldCheck size={24} />
                       </div>
                       <div>
                          <p className="font-medium">Signature Offer</p>
                          <p className="text-sm text-gray-400">Full Access + Signals</p>
                       </div>
                    </div>
                    <span className="font-medium">₦50,000</span>
                 </div>
              </div>

              <div className="space-y-3 text-gray-400 text-sm mb-8">
                 <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-white">₦50,000</span>
                 </div>
                 <div className="flex justify-between">
                    <span>Discount</span>
                    <span className="text-white">₦0.00</span>
                 </div>
                 <div className="flex justify-between items-center pt-4 mt-4 border-t border-white/10 text-white text-lg font-bold">
                    <span>Total</span>
                    <span className="text-2xl">₦50,000</span>
                 </div>
              </div>

              <button 
                type="submit"
                form="checkout-form"
                disabled={isSubmitting}
                className="w-full bg-[#4F46E5] hover:bg-[#4338ca] text-white py-4 rounded-xl font-medium text-lg transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 flex items-center justify-center gap-2 group relative overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                   <>
                     <Loader2 size={20} className="animate-spin" />
                     Processing...
                   </>
                ) : (
                   <>
                    <span className="relative z-10">Pay ₦50,000</span>
                    <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                   </>
                )}
              </button>
              
              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
                <Lock size={12} />
                Payments are secure and encrypted
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;