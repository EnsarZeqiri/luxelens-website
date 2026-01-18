
import React, { useState } from 'react';
import { SERVICE_PACKAGES } from '../constants';
import { CheckCircle, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import emailjs from "@emailjs/browser";


const Order: React.FC = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    serviceId: '',
    address: '',
    preferredDate: '',
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    notes: '',
    honeypot: '' // Anti-spam field
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => {
    setError(null);
    setStep(step + 1);
  };
  const prevStep = () => {
    setError(null);
    setStep(step - 1);
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setError(null);
  setLoading(true);

  try {
    if (formData.honeypot) return;

    if (!formData.clientEmail || !formData.clientName || !formData.serviceId) {
      throw new Error("Please complete required fields.");
    }

    const pkg = SERVICE_PACKAGES.find(p => p.id === formData.serviceId);

   const templateParams = {
  to_email: "ensarzeqiri89@gmail.com",     // emaili yt ku vjen porosia
  from_name: formData.clientName,         // emri i klientit
  reply_to: formData.clientEmail,         // kur ti reply, shkon te klienti

  service_name: pkg?.name ?? formData.serviceId,
  service_price: pkg?.price ?? "",
  address: formData.address,
  preferred_date: formData.preferredDate,
  client_name: formData.clientName,
  client_email: formData.clientEmail,
  client_phone: formData.clientPhone,
  notes: formData.notes,
};


    await emailjs.send(
      "service_trfkqt9",
      "template_4jl9t3k",
      templateParams,
      "Pj2o4mx1zJ0QN21o7"
    );

    setSubmitted(true);
  } catch (err: any) {
  console.log("EMAILJS ERROR FULL:", err);
  const msg =
    err?.text ||
    err?.message ||
    err?.response?.text ||
    err?.response?.message ||
    JSON.stringify(err);
  setError(msg);
} finally {
  setLoading(false);
}
};


  if (submitted) {
    return (
      
      <div className="pt-32 pb-24 px-6 min-h-[70vh] flex items-center justify-center animate-in zoom-in-95 duration-500">
        <div className="max-w-xl w-full bg-white p-12 text-center shadow-xl border-t-4 border-[#D4AF37]">
          <CheckCircle className="mx-auto text-[#D4AF37] mb-8" size={64} />
          <h1 className="text-4xl font-serif mb-6">Reservation Received</h1>
          <p className="text-gray-500 mb-10 leading-relaxed">
            Thank you for choosing LuxeLens. Our scheduling coordinator will contact you at <strong>{formData.clientEmail}</strong> within 2 business hours to confirm your shoot details.
          </p>
          <button 
            onClick={() => window.location.href = '#/'}
            className="bg-[#1A1A1A] text-white px-8 py-4 uppercase tracking-widest text-xs font-bold hover:bg-[#333]"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 animate-in fade-in duration-700">
      <div className="max-w-4xl mx-auto">
        <header className="mb-16 text-center">
          <span className="text-[#D4AF37] uppercase tracking-widest text-xs font-bold mb-4 block">Reservation</span>
          <h1 className="text-5xl font-serif mb-8">Secure Your Session</h1>
          
          {/* Progress Bar */}
          <div className="flex justify-center items-center space-x-4 mt-8">
            <div className={`w-3 h-3 rounded-full ${step >= 1 ? 'bg-[#D4AF37]' : 'bg-gray-200'}`}></div>
            <div className={`h-px w-12 ${step >= 2 ? 'bg-[#D4AF37]' : 'bg-gray-200'}`}></div>
            <div className={`w-3 h-3 rounded-full ${step >= 2 ? 'bg-[#D4AF37]' : 'bg-gray-200'}`}></div>
            <div className={`h-px w-12 ${step >= 3 ? 'bg-[#D4AF37]' : 'bg-gray-200'}`}></div>
            <div className={`w-3 h-3 rounded-full ${step >= 3 ? 'bg-[#D4AF37]' : 'bg-gray-200'}`}></div>
          </div>
        </header>

        {error && (
          <div className="mb-8 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 flex items-center space-x-3 animate-in fade-in">
            <AlertCircle size={20} />
            <span className="text-sm font-medium">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white p-8 md:p-16 shadow-sm border border-gray-100">
          {/* Honeypot field (hidden from users) */}
          <div className="hidden">
            <input 
              type="text" 
              name="honeypot" 
              value={formData.honeypot} 
              onChange={handleInputChange} 
              tabIndex={-1} 
              autoComplete="off" 
            />
          </div>

          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-serif mb-8">Select Your Collection</h2>
              <div className="space-y-4">
                {SERVICE_PACKAGES.map((pkg) => (
                  <label 
                    key={pkg.id} 
                    className={`flex items-center justify-between p-6 border cursor-pointer transition-all ${
                      formData.serviceId === pkg.id ? 'border-[#D4AF37] bg-[#FAFAFA]' : 'border-gray-100 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center">
                      <input 
                        type="radio" 
                        name="serviceId" 
                        value={pkg.id} 
                        checked={formData.serviceId === pkg.id}
                        onChange={handleInputChange}
                        className="hidden"
                      />
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center mr-4 ${
                        formData.serviceId === pkg.id ? 'border-[#D4AF37]' : 'border-gray-300'
                      }`}>
                        {formData.serviceId === pkg.id && <div className="w-2.5 h-2.5 bg-[#D4AF37] rounded-full"></div>}
                      </div>
                      <div>
                        <p className="font-serif text-lg">{pkg.name}</p>
                        <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">{pkg.price}</p>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
              <div className="mt-12 flex justify-end">
                <button 
                  type="button"
                  disabled={!formData.serviceId}
                  onClick={nextStep}
                  className="flex items-center space-x-2 bg-[#1A1A1A] text-white px-8 py-4 uppercase tracking-widest text-xs font-bold disabled:opacity-50"
                >
                  <span>Property Details</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-serif mb-8">Property & Timing</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-gray-500 mb-2">Property Address</label>
                  <input 
                    type="text" 
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="123 Luxury Way, Beverly Hills, CA"
                    className="w-full border-b border-gray-300 py-3 focus:border-[#D4AF37] outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-gray-500 mb-2">Preferred Shoot Date</label>
                  <input 
                    type="date" 
                    name="preferredDate"
                    required
                    value={formData.preferredDate}
                    onChange={handleInputChange}
                    className="w-full border-b border-gray-300 py-3 focus:border-[#D4AF37] outline-none transition-colors"
                  />
                </div>
              </div>
              <div className="mt-12 flex justify-between">
                <button type="button" onClick={prevStep} className="text-gray-400 uppercase tracking-widest text-xs font-bold hover:text-black">Back</button>
                <button 
                  type="button"
                  disabled={!formData.address || !formData.preferredDate}
                  onClick={nextStep}
                  className="flex items-center space-x-2 bg-[#1A1A1A] text-white px-8 py-4 uppercase tracking-widest text-xs font-bold disabled:opacity-50"
                >
                  <span>Client Information</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <h2 className="text-2xl font-serif mb-8">Final Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-gray-500 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    name="clientName"
                    required
                    value={formData.clientName}
                    onChange={handleInputChange}
                    className="w-full border-b border-gray-300 py-3 focus:border-[#D4AF37] outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-gray-500 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    name="clientEmail"
                    required
                    value={formData.clientEmail}
                    onChange={handleInputChange}
                    className="w-full border-b border-gray-300 py-3 focus:border-[#D4AF37] outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-gray-500 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    name="clientPhone"
                    value={formData.clientPhone}
                    onChange={handleInputChange}
                    className="w-full border-b border-gray-300 py-3 focus:border-[#D4AF37] outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest font-bold text-gray-500 mb-2">Special Notes</label>
                  <input 
                    type="text" 
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Gate codes, specific shots..."
                    className="w-full border-b border-gray-300 py-3 focus:border-[#D4AF37] outline-none transition-colors"
                  />
                </div>
              </div>
              <div className="mt-12 flex justify-between items-center">
                <button type="button" onClick={prevStep} className="text-gray-400 uppercase tracking-widest text-xs font-bold hover:text-black">Back</button>
                <button 
                  type="submit"
                  disabled={loading || !formData.clientName || !formData.clientEmail}
                  className="bg-[#D4AF37] text-black px-12 py-4 uppercase tracking-widest text-xs font-bold flex items-center space-x-3 hover:bg-[#C49F27] transition-all disabled:opacity-50 shadow-lg shadow-[#D4AF37]/20"
                >
                  {loading ? (
                    <><Loader2 className="animate-spin" size={16} /> <span>Processing...</span></>
                  ) : (
                    <span>Confirm Order</span>
                  )}
                </button>
              </div>
            </div>
          )}

        </form>
      </div>
    </div>
  );
};

export default Order;
