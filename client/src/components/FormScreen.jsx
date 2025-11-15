import React from 'react';

const FormScreen = ({ formData, setFormData, role, setRole, language, setLanguage, onSubmit }) => {
  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in">
      <div className="bg-light/95 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-md border-2 border-light/30">
        <div className="bg-gradient-to-r from-accent to-dark-alt p-8 text-center text-light">
          <h2 className="text-3xl font-bold mb-2">
            {language === "hi" ? "अपनी जानकारी दर्ज करें" : "Enter Your Details"}
          </h2>
          <p className="text-base opacity-90">
            {language === "hi" ? "कृपया अपनी बुनियादी जानकारी भरें" : "Please fill in your basic information"}
          </p>
        </div>
        <form className="p-10" onSubmit={onSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <div className="flex flex-col">
              <label htmlFor="name" className="text-dark font-semibold mb-2 text-sm">
                {language === "hi" ? "नाम" : "Full Name"} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                className="form-input"
                placeholder={language === "hi" ? "आपका पूरा नाम" : "Your full name"}
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="email" className="text-dark font-semibold mb-2 text-sm">
                {language === "hi" ? "ईमेल" : "Email"} <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                className="form-input"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <div className="flex flex-col">
              <label htmlFor="phone" className="text-dark font-semibold mb-2 text-sm">
                {language === "hi" ? "फोन नंबर" : "Phone Number"}
              </label>
              <input
                type="tel"
                id="phone"
                className="form-input"
                placeholder={language === "hi" ? "+91 1234567890" : "+1 234 567 8900"}
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="experience" className="text-dark font-semibold mb-2 text-sm">
                {language === "hi" ? "अनुभव (वर्ष)" : "Experience (Years)"}
              </label>
              <input
                type="text"
                id="experience"
                className="form-input"
                placeholder={language === "hi" ? "उदाहरण: 3-5 वर्ष" : "e.g., 3-5 years"}
                value={formData.experience}
                onChange={(e) => setFormData({...formData, experience: e.target.value})}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <div className="flex flex-col">
              <label htmlFor="currentRole" className="text-dark font-semibold mb-2 text-sm">
                {language === "hi" ? "वर्तमान पद" : "Current Role"}
              </label>
              <input
                type="text"
                id="currentRole"
                className="form-input"
                placeholder={language === "hi" ? "उदाहरण: Software Developer" : "e.g., Software Developer"}
                value={formData.currentRole}
                onChange={(e) => setFormData({...formData, currentRole: e.target.value})}
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="role" className="text-dark font-semibold mb-2 text-sm">
                {language === "hi" ? "इंटरव्यू के लिए जॉब रोल" : "Job Role for Interview"} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="role"
                className="form-input"
                placeholder={language === "hi" ? "उदाहरण: React Developer, Python Developer" : "e.g., React Developer, Python Developer"}
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="mb-5">
            <label className="block text-dark font-semibold mb-2 text-sm">
              {language === "hi" ? "इंटरव्यू भाषा" : "Interview Language"}
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                className={`flex-1 py-2.5 px-5 rounded-lg font-semibold text-sm transition-all ${
                  language === "en" ? 'lang-btn-active' : 'lang-btn-inactive'
                }`}
                onClick={() => setLanguage("en")}
              >
                🇺🇸 English
              </button>
              <button
                type="button"
                className={`flex-1 py-2.5 px-5 rounded-lg font-semibold text-sm transition-all ${
                  language === "hi" ? 'lang-btn-active' : 'lang-btn-inactive'
                }`}
                onClick={() => setLanguage("hi")}
              >
                🇮🇳 Hindi
              </button>
            </div>
          </div>
          <button
            type="submit"
            className="submit-btn"
          >
            {language === "hi" ? "इंटरव्यू शुरू करें" : "Start Interview"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default FormScreen;

