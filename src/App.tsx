import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X,
  ChevronRight,
  ChevronLeft,
  Sun,
  Moon,
  Clock,
  User,
  Calendar as CalendarIcon,
  CheckCircle2,
  Lock,
  ArrowRight,
  Instagram,
  Facebook,
  Twitter,
  Star,
  Search,
  Scissors,
} from 'lucide-react';

// --- Translations ---

const translations: any = {
  en: {
    services: "Services", atelier: "Atelier", about: "About", philosophy: "Philosophy", contact: "Contact",
    bookRitual: "Book Ritual", step: "Step", of: "of", duration: "Duration", selectTier: "Select Tier",
    ritualExperience: "The Ritual Experience", configureAppointment: "Configure Appointment",
    backToDetails: "Back to details", preferredDate: "Preferred Date", preferredTime: "Preferred Time",
    selectTime: "Select Time", fullName: "Full Name", emailContact: "Email Contact",
    specialRequests: "Special Requests (Optional)", confirmAppointment: "Confirm Appointment",
    confirmingRitual: "Confirming Ritual...", confirmed: "Confirmed.", ritual: "Ritual",
    tier: "Tier", schedule: "Schedule", client: "Client", notifyWhatsApp: "WhatsApp Notification",
    addToCalendar: "Add to Calendar", bookAgain: "Book Again", bookAnother: "Book Another Service", closePortal: "Close Portal",
    searchPlaceholder: "Search rituals, categories, or keywords...", noRituals: "No rituals found matching your search. Try a different symmetry.",
    guestExperiences: "Guest Experiences", voicesOfStillness: "Voices of Stillness",
    address: "Address", phone: "Phone", hours: "Hours", monFri: "Mon-Fri", sendInquiry: "Send Inquiry",
    news: "Journal", established: "Established 2014 — Wellness District",
    reserveSlot: "Reserve Slot", philosophyTitle: "Symmetry & Stillness", philosophySection: "Philosophy",
    beginYourJourney: "Begin your Journey", masterPractitioner: "Master Practitioner",
    coreProducts: "Core Products", productDescription: "Botanical infusions & custom essential elixirs.",
    secureCheckout: "Secure checkout — No pre-payment required",
    confirmationNote: "A digital confirmation has been sent to {{email}}. Please arrive 10 minutes early for preparation.",
    placeholderName: "Your Name", placeholderEmail: "hello@world.com",
    placeholderNotes: "Allergies, preferences, or specific focus areas...",
    seniorTherapist: "Senior Therapist", holisticSpecialist: "Holistic Specialist",
    switchLanguage: "Switch to Swahili", viewDetails: "View Details & Book",
    from: "From", myHistory: "My History", noBookings: "No past rituals found.",
    reschedule: "Reschedule", leaveReview: "Leave Review", submitReview: "Submit Review",
    rating: "Rating", comment: "Comment", thankYouReview: "Thank you for your feedback.",
    reviewsSection: "Ritual Feedback", rescheduleSuccess: "Appointment Rescheduled.",
    checkAvailability: "Checking Availability...", pastRituals: "Past Rituals",
    cancel: "Cancel Ritual",
    cancelConfirm: "Are you sure you want to cancel this ritual? This action cannot be undone.",
    yesCancel: "Yes, Cancel",
    keepRitual: "No, Keep it",
    cancelled: "Cancelled",
    cancelSuccess: "Ritual cancelled successfully.",
    viewHistory: "View My History"
  },
  sw: {
    services: "Huduma", atelier: "Karakana", about: "Kuhusu", philosophy: "Falsafa", contact: "Mawasiliano",
    bookRitual: "Weka Miadi", step: "Hatua", of: "ya", duration: "Muda", selectTier: "Chagua Aina",
    ritualExperience: "Uzoefu wa Tambiko", configureAppointment: "Sanidi Miadi",
    backToDetails: "Rudi kwenye maelezo", preferredDate: "Tarehe Unayopendelea", preferredTime: "Saa Unayopendelea",
    selectTime: "Chagua Saa", fullName: "Jina Kamili", emailContact: "Barua Pepe",
    specialRequests: "Maombi Maalum (Si lazima)", confirmAppointment: "Thibitisha Miadi",
    confirmingRitual: "Inathibitisha...", confirmed: "Imethibitishwa.", ritual: "Huduma",
    tier: "Daraja", schedule: "Ratiba", client: "Mteja", notifyWhatsApp: "Taarifa ya WhatsApp",
    addToCalendar: "Weka kwa Kalenda", bookAgain: "Weka Tena", bookAnother: "Huduma Nyingine", closePortal: "Funga",
    searchPlaceholder: "Tafuta huduma, kategoria, au maneno muhimu...", noRituals: "Hakuna huduma zilizopatikana. Jaribu kutafuta vingine.",
    guestExperiences: "Uzoefu wa Wageni", voicesOfStillness: "Sauti za Utulivu",
    address: "Anwani", phone: "Simu", hours: "Masaa", monFri: "Juma-Ijumaa", sendInquiry: "Tuma Swali",
    news: "Jarida", established: "Imara 2014 — Wilaya ya Afya",
    reserveSlot: "Weka Nafasi", philosophyTitle: "Usawa na Utulivu", philosophySection: "Falsafa",
    beginYourJourney: "Anza Safari Yako", masterPractitioner: "Mtaalamu Mkuu",
    coreProducts: "Bidhaa Muhimu", productDescription: "Mchanganyiko wa mimea na mafuta maalum.",
    secureCheckout: "Malipo salama — Hakuna malipo ya awali yanayohitajika",
    confirmationNote: "Uthibitisho wa dijitali umetumwa kwa {{email}}. Tafadhali fika dakika 10 mapema kwa ajili ya maandalizi.",
    placeholderName: "Jina Lako", placeholderEmail: "barua@pepe.com",
    placeholderNotes: "Mzio, mapendeleo, au maeneo maalum ya kuzingatia...",
    seniorTherapist: "Mtaalamu Mwandamizi", holisticSpecialist: "Mtaalamu wa Miili",
    switchLanguage: "Badilisha kwenda Kiingereza", viewDetails: "Angalia Maelezo & Weka",
    from: "Kuanzia", myHistory: "Historia Yangu", noBookings: "Hakuna huduma za zamani.",
    reschedule: "Panga Tena", leaveReview: "Toa Maoni", submitReview: "Tuma Maoni",
    rating: "Ukadiriaji", comment: "Maoni", thankYouReview: "Asante kwa maoni yako.",
    reviewsSection: "Maoni ya Huduma", rescheduleSuccess: "Miadi Imepangwa Tena.",
    checkAvailability: "Inaangalia...", pastRituals: "Huduma za Zamani",
    cancel: "Ghairi",
    cancelConfirm: "Una uhakika unataka kughairi? Kitendo hiki hakiwezi kutenguliwa.",
    yesCancel: "Ndiyo, Ghairi",
    keepRitual: "Hapana, Isalie",
    cancelled: "Imeghairiwa",
    cancelSuccess: "Huduma imeghairiwa kwa mafanikio.",
    viewHistory: "Angalia Historia Yangu"
  }
};

const getTranslation = (lang: string, key: string) => translations[lang][key] || key;

// --- Components ---

const TreatmentModal = ({ 
  treatment, 
  isOpen, 
  onClose,
  lang,
  onBookingSuccess
}: { 
  treatment: any, 
  isOpen: boolean, 
  onClose: () => void,
  lang: string,
  onBookingSuccess?: () => void
}) => {
  const [step, setStep] = useState(1); // 1: Details, 2: Booking, 3: Success, 4: Reschedule, 5: Review
  const [bookingData, setBookingData] = useState({ date: '', time: '', name: '', email: '', notes: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedTier, setSelectedTier] = useState<number>(0);
  const [currentBookingId, setCurrentBookingId] = useState<string | null>(null);
  const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });

  const t = (key: string) => getTranslation(lang, key);
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setStep(1);
        setSelectedTier(0);
        setReviewData({ rating: 5, comment: '' });
        setErrorMessage(null);
      }, 300);
    }
  }, [isOpen]);

  if (!treatment) return null;

  const currentTier = treatment.tiers ? treatment.tiers[selectedTier] : { name: 'Standard', price: treatment.price, features: [treatment.description] };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);
    
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...bookingData,
          ritual: treatment.title,
          duration: treatment.duration,
          tier: currentTier.name,
          price: currentTier.price
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setCurrentBookingId(data.booking.id);
        setIsSubmitting(false);
        setStep(3);
        if (onBookingSuccess) onBookingSuccess();
      } else {
        setErrorMessage(data.error || 'Failed to save booking');
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error('Booking error:', error);
      setIsSubmitting(false);
      setErrorMessage('A connection error occurred. Please try again.');
    }
  };

  const handleReschedule = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);
    try {
      const response = await fetch(`/api/bookings/${currentBookingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date: bookingData.date, time: bookingData.time }),
      });
      
      const data = await response.json();

      if (response.ok) {
        setIsSubmitting(false);
        setStep(3);
        if (onBookingSuccess) onBookingSuccess();
      } else {
        setErrorMessage(data.error || 'Reschedule failed');
        setIsSubmitting(false);
      }
    } catch (e) {
      setIsSubmitting(false);
      setErrorMessage('A connection error occurred. Please try again.');
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          author: bookingData.name,
          rating: reviewData.rating,
          quote: reviewData.comment,
          service: treatment.title,
          lang: lang
        }),
      });
      setIsSubmitting(false);
      onClose();
      window.location.reload(); // Refresh to show new review
    } catch (e) {
      setIsSubmitting(false);
      onClose();
    }
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);
  const bookAgain = () => {
    setBookingData(prev => ({ ...prev, date: '', time: '' }));
    setStep(2);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-spa-dark/40 dark:bg-black/80 backdrop-blur-md z-[60]"
          />
          
          <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-[70] p-4 md:p-10">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              className="bg-spa-bg dark:bg-dark-surface w-full max-w-6xl h-fit max-h-full overflow-y-auto pointer-events-auto shadow-2xl flex flex-col md:flex-row relative border border-spa-border dark:border-dark-border"
            >
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-10 w-12 h-12 bg-white dark:bg-dark-bg border border-spa-border dark:border-dark-border flex items-center justify-center text-spa-dark dark:text-white hover:bg-spa-dark hover:text-white dark:hover:bg-spa-accent transition-colors"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Side: Visual/Context */}
              <div className="w-full md:w-5/12 relative min-h-[300px] md:min-h-full bg-spa-dark/5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0"
                  >
                    <img 
                      src={treatment.image} 
                      alt={treatment.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-spa-dark/80 via-transparent to-transparent"></div>
                  </motion.div>
                </AnimatePresence>
                
                <div className="absolute bottom-12 left-12 text-white z-10">
                   <div className="text-[10px] uppercase tracking-[0.4em] font-bold mb-4 opacity-70">
                    {t('step')} {step} {t('of')} 3
                   </div>
                   <h3 className="text-4xl md:text-5xl font-serif italic-serif mb-4">{treatment.title}</h3>
                   <div className="flex gap-4 text-[10px] uppercase tracking-widest font-semibold">
                      <span className="flex items-center gap-2"><Clock className="w-3 h-3" /> {treatment.duration}</span>
                      <span className="opacity-50">|</span>
                      <span className="text-spa-accent">{currentTier.price}</span>
                   </div>
                </div>
              </div>

              {/* Right Side: Step Logic */}
              <div className="w-full md:w-7/12 p-8 md:p-16 bg-white dark:bg-dark-surface flex flex-col justify-center min-h-[500px]">
                {step === 1 && (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-10"
                  >
                    <div>
                      <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-spa-dark dark:text-spa-accent mb-6">{t('ritualExperience')}</h4>
                      <p className="text-lg text-spa-muted dark:text-dark-muted font-light leading-relaxed italic-serif mb-8">
                        "{treatment.longDescription}"
                      </p>

                      {/* Tier Selection */}
                      <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-spa-dark dark:text-spa-accent mb-4">{t('selectTier')}</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                        {treatment.tiers.map((tier: any, idx: number) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedTier(idx)}
                            className={`p-4 border text-left transition-all ${selectedTier === idx ? 'border-spa-accent bg-spa-accent/5 dark:bg-spa-accent/10' : 'border-spa-border dark:border-dark-border'}`}
                          >
                            <p className="text-[10px] uppercase tracking-widest font-bold dark:text-white mb-1">{tier.name}</p>
                            <p className="text-sm font-light text-spa-accent mb-2">{tier.price}</p>
                            <ul className="text-[8px] uppercase tracking-wider text-spa-muted dark:text-dark-muted space-y-1">
                              {tier.features.map((f: string, i: number) => (
                                <li key={i} className="flex items-center gap-1">
                                  <div className="w-1 h-1 bg-spa-accent"></div> {f}
                                </li>
                              ))}
                            </ul>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-10 border-t border-spa-border dark:border-dark-border pt-8">
                      <div>
                        <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-spa-dark dark:text-spa-accent mb-4">{t('masterPractitioner')}</h4>
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full border border-spa-border dark:border-dark-border flex items-center justify-center p-1">
                            <User className="w-6 h-6 text-spa-muted" />
                          </div>
                          <div>
                            <p className="text-sm font-medium dark:text-white">{treatment.therapist?.name || t('seniorTherapist')}</p>
                            <p className="text-[10px] uppercase tracking-widest text-spa-muted">{treatment.therapist?.specialty || t('holisticSpecialist')}</p>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-spa-dark dark:text-spa-accent mb-4">{t('coreProducts')}</h4>
                        <p className="text-sm dark:text-dark-muted font-light">{treatment.products || t('productDescription')}</p>
                      </div>
                    </div>

                    <button 
                      onClick={nextStep}
                      className="w-full py-5 bg-spa-dark dark:bg-spa-accent text-white dark:text-dark-bg uppercase text-[10px] tracking-[0.4em] font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-4 group"
                    >
                      {t('configureAppointment')} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                    </button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-8"
                  >
                    <div className="flex justify-between items-center mb-8 border-b border-spa-border dark:border-dark-border pb-6">
                      <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-spa-dark dark:text-spa-accent">{t('reserveSlot')}</h4>
                      <button onClick={prevStep} className="text-[10px] uppercase tracking-widest text-spa-muted hover:text-spa-dark dark:hover:text-white transition-colors">{t('backToDetails')}</button>
                    </div>

                    <form onSubmit={handleBookingSubmit} className="space-y-6">
                      {errorMessage && (
                        <motion.div 
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/30 text-red-600 dark:text-red-400 text-[10px] uppercase tracking-widest font-bold text-center"
                        >
                          {errorMessage}
                        </motion.div>
                      )}
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase tracking-widest font-bold text-spa-muted">{t('preferredDate')}</label>
                          <input 
                            required
                            type="date" 
                            min={today}
                            value={bookingData.date}
                            aria-label={t('preferredDate')}
                            className="w-full p-4 bg-spa-bg dark:bg-dark-bg border border-spa-border dark:border-dark-border text-sm focus:outline-none focus:border-spa-accent transition-colors"
                            onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase tracking-widest font-bold text-spa-muted">{t('preferredTime')}</label>
                          <select 
                            required
                            value={bookingData.time}
                            aria-label={t('preferredTime')}
                            className="w-full p-4 bg-spa-bg dark:bg-dark-bg border border-spa-border dark:border-dark-border text-sm focus:outline-none focus:border-spa-accent transition-colors"
                            onChange={(e) => setBookingData({...bookingData, time: e.target.value})}
                          >
                            <option value="">{t('selectTime')}</option>
                            <option>09:00 AM</option>
                            <option>11:00 AM</option>
                            <option>02:00 PM</option>
                            <option>04:30 PM</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-spa-muted">{t('fullName')}</label>
                        <input 
                          required
                          type="text" 
                          placeholder={t('placeholderName')}
                          aria-label={t('fullName')}
                          value={bookingData.name}
                          className="w-full p-4 bg-spa-bg dark:bg-dark-bg border border-spa-border dark:border-dark-border text-sm focus:outline-none focus:border-spa-accent transition-colors"
                          onChange={(e) => setBookingData({...bookingData, name: e.target.value})}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-spa-muted">{t('emailContact')}</label>
                        <input 
                          required
                          type="email" 
                          placeholder={t('placeholderEmail')}
                          aria-label={t('emailContact')}
                          value={bookingData.email}
                          className="w-full p-4 bg-spa-bg dark:bg-dark-bg border border-spa-border dark:border-dark-border text-sm focus:outline-none focus:border-spa-accent transition-colors"
                          onChange={(e) => setBookingData({...bookingData, email: e.target.value})}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-spa-muted">{t('specialRequests')}</label>
                        <textarea 
                          placeholder={t('placeholderNotes')}
                          aria-label={t('specialRequests')}
                          rows={3}
                          value={bookingData.notes}
                          className="w-full p-4 bg-spa-bg dark:bg-dark-bg border border-spa-border dark:border-dark-border text-sm focus:outline-none focus:border-spa-accent transition-colors resize-none"
                          onChange={(e) => setBookingData({...bookingData, notes: e.target.value})}
                        ></textarea>
                      </div>

                      <div className="flex items-center gap-3 text-[9px] uppercase tracking-widest text-spa-muted py-4">
                        <Lock className="w-3 h-3" /> {t('secureCheckout')}
                      </div>

                      <button 
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-5 bg-spa-dark dark:bg-spa-accent text-white dark:text-dark-bg uppercase text-[10px] tracking-[0.4em] font-semibold hover:opacity-90 transition-all disabled:opacity-50"
                      >
                        {isSubmitting ? t('confirmingRitual') : t('confirmAppointment')}
                      </button>
                    </form>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center space-y-8"
                  >
                    <div className="flex justify-center mb-6">
                      <CheckCircle2 className="w-16 h-16 text-spa-accent animate-pulse" />
                    </div>
                    <h2 className="text-3xl md:text-5xl font-serif italic-serif text-spa-dark dark:text-white">{t('confirmed')}</h2>
                    
                    <div className="bg-spa-bg dark:bg-dark-bg p-8 border border-spa-border dark:border-dark-border text-left space-y-4 max-w-md mx-auto">
                      <div className="flex justify-between items-center border-b border-spa-border dark:border-dark-border pb-3">
                        <span className="text-[10px] uppercase tracking-widest text-spa-muted">{t('ritual')}</span>
                        <span className="text-sm font-medium dark:text-white">{treatment.title}</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-spa-border dark:border-dark-border pb-3">
                        <span className="text-[10px] uppercase tracking-widest text-spa-muted">{t('tier')}</span>
                        <span className="text-sm font-medium text-spa-accent">{currentTier.name}</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-spa-border dark:border-dark-border pb-3">
                        <span className="text-[10px] uppercase tracking-widest text-spa-muted">{t('schedule')}</span>
                        <span className="text-sm font-medium dark:text-white">{bookingData.date} @ {bookingData.time}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] uppercase tracking-widest text-spa-muted">{t('client')}</span>
                        <span className="text-sm font-medium dark:text-white">{bookingData.name}</span>
                      </div>
                    </div>

                    <p className="text-sm text-spa-muted dark:text-dark-muted font-light max-w-sm mx-auto">
                      {t('confirmationNote').replace('{{email}}', bookingData.email)}
                    </p>

                    <div className="flex flex-col gap-4 mt-8">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <a 
                          href={`https://wa.me/254750452512?text=I%20have%20just%20finished%20booking%20my%20appointment%20for%20${treatment.title}%20(${currentTier.name})%20on%20${bookingData.date}%20at%20${bookingData.time}.`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-6 py-4 bg-[#25D366] text-white uppercase text-[10px] tracking-[0.3em] font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-3 no-underline shadow-lg"
                        >
                          {t('notifyWhatsApp')}
                        </a>
                        <a 
                          href={`https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('BigSpot Barber: ' + treatment.title)}&details=${encodeURIComponent('A ' + currentTier.name + ' ritual at BigSpot Barber. Scheduled via digital portal.')}&dates=${bookingData.date.replace(/-/g, '')}T090000Z/${bookingData.date.replace(/-/g, '')}T100000Z`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-6 py-4 bg-spa-dark dark:bg-spa-accent text-white dark:text-dark-bg uppercase text-[10px] tracking-[0.3em] font-semibold hover:opacity-90 transition-all flex items-center justify-center gap-3 no-underline shadow-lg"
                        >
                          <CalendarIcon className="w-4 h-4" /> {t('addToCalendar')}
                        </a>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <button 
                          onClick={() => setStep(4)}
                          className="py-5 border border-spa-dark dark:border-dark-border dark:text-white uppercase text-[10px] tracking-[0.4em] font-bold hover:bg-spa-dark hover:text-white transition-all flex items-center justify-center gap-2"
                        >
                          <Clock className="w-4 h-4" /> {t('reschedule')}
                        </button>
                        <button 
                          onClick={() => setStep(5)}
                          className="py-5 border border-spa-dark dark:border-dark-border dark:text-white uppercase text-[10px] tracking-[0.4em] font-bold hover:bg-spa-dark hover:text-white transition-all flex items-center justify-center gap-2"
                        >
                          <Star className="w-4 h-4" /> {t('leaveReview')}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <button 
                          onClick={() => {
                            onClose();
                            const element = document.getElementById('booking-history');
                            if (element) {
                              element.scrollIntoView({ behavior: 'smooth' });
                            }
                          }}
                          className="py-5 bg-spa-bg dark:bg-dark-bg border border-spa-border dark:border-dark-border text-spa-dark dark:text-white uppercase text-[10px] tracking-[0.4em] font-bold hover:bg-spa-dark hover:text-white transition-all"
                        >
                          {t('viewHistory')}
                        </button>
                        <button 
                          onClick={bookAgain}
                          className="py-5 bg-spa-accent text-dark-bg uppercase text-[10px] tracking-[0.4em] font-bold hover:opacity-90 transition-all"
                        >
                          {t('bookAnother')}
                        </button>
                      </div>

                      <button 
                        onClick={onClose}
                        className="w-full py-5 border border-spa-border dark:border-dark-border text-spa-muted hover:text-spa-dark dark:hover:text-white uppercase text-[10px] tracking-[0.4em] font-bold transition-all mt-4"
                      >
                        {t('closePortal')}
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-8"
                  >
                    <div className="flex justify-between items-center mb-8 border-b border-spa-border dark:border-dark-border pb-6">
                      <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-spa-dark dark:text-spa-accent">{t('reschedule')}</h4>
                      <button onClick={() => setStep(3)} className="text-[10px] uppercase tracking-widest text-spa-muted hover:text-spa-dark dark:hover:text-white transition-colors">{t('backToDetails')}</button>
                    </div>

                    <form onSubmit={handleReschedule} className="space-y-6">
                      {errorMessage && (
                        <motion.div 
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/30 text-red-600 dark:text-red-400 text-[10px] uppercase tracking-widest font-bold text-center"
                        >
                          {errorMessage}
                        </motion.div>
                      )}
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase tracking-widest font-bold text-spa-muted">{t('preferredDate')}</label>
                          <input 
                            required
                            type="date" 
                            min={today}
                            value={bookingData.date}
                            aria-label={t('preferredDate')}
                            className="w-full p-4 bg-spa-bg dark:bg-dark-bg border border-spa-border dark:border-dark-border text-sm focus:outline-none focus:border-spa-accent transition-colors"
                            onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] uppercase tracking-widest font-bold text-spa-muted">{t('preferredTime')}</label>
                          <select 
                            required
                            value={bookingData.time}
                            aria-label={t('preferredTime')}
                            className="w-full p-4 bg-spa-bg dark:bg-dark-bg border border-spa-border dark:border-dark-border text-sm focus:outline-none focus:border-spa-accent transition-colors"
                            onChange={(e) => setBookingData({...bookingData, time: e.target.value})}
                          >
                            <option value="">{t('selectTime')}</option>
                            <option>09:00 AM</option>
                            <option>11:00 AM</option>
                            <option>02:00 PM</option>
                            <option>04:30 PM</option>
                          </select>
                        </div>
                      </div>
                      <button 
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-5 bg-spa-dark dark:bg-spa-accent text-white dark:text-dark-bg uppercase text-[10px] tracking-[0.4em] font-semibold hover:opacity-90 transition-all disabled:opacity-50"
                      >
                        {isSubmitting ? t('checkAvailability') : t('confirmAppointment')}
                      </button>
                    </form>
                  </motion.div>
                )}

                {step === 5 && (
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="space-y-8"
                  >
                    <div className="flex justify-between items-center mb-8 border-b border-spa-border dark:border-dark-border pb-6">
                      <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-spa-dark dark:text-spa-accent">{t('leaveReview')}</h4>
                      <button onClick={() => setStep(3)} className="text-[10px] uppercase tracking-widest text-spa-muted hover:text-spa-dark dark:hover:text-white transition-colors">{t('backToDetails')}</button>
                    </div>

                    <form onSubmit={handleReviewSubmit} className="space-y-6">
                      <div className="space-y-4">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-spa-muted block">{t('rating')}</label>
                        <div className="flex gap-4">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button 
                              key={star}
                              type="button"
                              onClick={() => setReviewData({...reviewData, rating: star})}
                              aria-label={`Rate ${star} stars`}
                              className="focus:outline-none hover:scale-110 transition-transform"
                            >
                              <Star className={`w-8 h-8 ${star <= reviewData.rating ? 'text-spa-accent fill-spa-accent' : 'text-spa-border'}`} />
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-spa-muted">{t('comment')}</label>
                        <textarea 
                          required
                          placeholder={lang === 'en' ? "Share your experience..." : "Shiriki uzoefu wako..."}
                          rows={4}
                          value={reviewData.comment}
                          className="w-full p-4 bg-spa-bg dark:bg-dark-bg border border-spa-border dark:border-dark-border text-sm focus:outline-none focus:border-spa-accent transition-colors resize-none"
                          onChange={(e) => setReviewData({...reviewData, comment: e.target.value})}
                        ></textarea>
                      </div>
                      <button 
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-5 bg-spa-dark dark:bg-spa-accent text-white dark:text-dark-bg uppercase text-[10px] tracking-[0.4em] font-semibold hover:opacity-90 transition-all disabled:opacity-50"
                      >
                        {isSubmitting ? t('confirmingRitual') : t('submitReview')}
                      </button>
                    </form>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

const Navbar = ({ lang, setLang }: { lang: string, setLang: (l: string) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || document.documentElement.classList.contains('dark');
    }
    return false;
  });

  const t = (key: string) => getTranslation(lang, key);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${isScrolled ? 'bg-white/80 dark:bg-dark-surface/80 backdrop-blur-md border-b border-spa-border dark:border-dark-border h-20' : 'bg-transparent h-24'}`}>
      <div className="max-w-7xl mx-auto h-full px-6 md:px-16 flex justify-between items-center">
        {/* Left Links */}
        <div className="hidden md:flex gap-10 text-[10px] uppercase tracking-[0.2em] font-sans font-medium">
          <a href="#treatments" className="hover:text-spa-accent transition-colors dark:text-dark-muted dark:hover:text-white">{t('services')}</a>
          <a href="#about" className="hover:text-spa-accent transition-colors dark:text-dark-muted dark:hover:text-white">{t('about')}</a>
        </div>

        {/* Center Logo */}
        <div className="text-xl md:text-2xl tracking-[0.2em] font-bold uppercase border-x px-8 md:px-12 border-spa-border dark:border-dark-border h-full flex items-center bg-white/5 dark:bg-dark-surface/5 md:bg-transparent dark:text-white group transition-all duration-500">
          <img src="big_spot_logo_1778316707674.png" alt="BigSpot Barber & Spa Logo" className="w-12 h-12 mr-3 object-contain rounded-full" />
          BigSpot <span className="text-spa-accent ml-2 font-light">Barber</span>
        </div>

        {/* Right Links */}
        <div className="hidden md:flex gap-10 items-center text-[10px] uppercase tracking-[0.2em] font-sans font-medium">
          <div className="flex bg-spa-bg dark:bg-dark-bg p-1 border border-spa-border dark:border-dark-border">
            <button 
              onClick={() => setLang('en')}
              aria-label="Switch to English"
              className={`px-3 py-1.5 transition-all duration-300 ${lang === 'en' ? 'bg-spa-dark text-white dark:bg-spa-accent dark:text-dark-bg shadow-sm' : 'text-spa-muted hover:text-spa-dark dark:text-dark-muted dark:hover:text-white'}`}
            >
              EN
            </button>
            <button 
              onClick={() => setLang('sw')}
              aria-label="Badilisha hadi Kiswahili"
              className={`px-3 py-1.5 transition-all duration-300 ${lang === 'sw' ? 'bg-spa-dark text-white dark:bg-spa-accent dark:text-dark-bg shadow-sm' : 'text-spa-muted hover:text-spa-dark dark:text-dark-muted dark:hover:text-white'}`}
            >
              SW
            </button>
          </div>
          <a href="#about" className="hover:text-spa-accent transition-colors dark:text-dark-muted dark:hover:text-white">{t('philosophy')}</a>
          <a href="#contact" className="hover:text-spa-accent transition-colors dark:text-dark-muted dark:hover:text-white">{t('contact')}</a>
          <button 
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full border border-spa-border dark:border-dark-border flex items-center justify-center hover:bg-spa-bg dark:hover:bg-dark-bg transition-colors"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-spa-accent" /> : <Moon className="w-4 h-4 text-spa-dark" />}
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-4">
          <button 
            onClick={toggleTheme} 
            className="text-spa-dark dark:text-white"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? <Sun /> : <Moon />}
          </button>
          <button 
            className="text-spa-dark dark:text-white" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close mobile menu" : "Open mobile menu"}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-spa-bg dark:bg-dark-surface border-b border-spa-border dark:border-dark-border py-8 px-6 md:hidden shadow-xl"
          >
            <div className="flex flex-col gap-6 items-center text-[10px] uppercase tracking-widest font-medium">
              <div className="flex bg-white dark:bg-dark-bg p-1 border border-spa-border dark:border-dark-border mb-4">
                <button 
                  onClick={() => { setLang('en'); setIsMobileMenuOpen(false); }}
                  className={`px-8 py-3 transition-all ${lang === 'en' ? 'bg-spa-dark text-white dark:bg-spa-accent dark:text-dark-bg' : 'text-spa-muted dark:text-dark-muted'}`}
                >
                  English
                </button>
                <button 
                  onClick={() => { setLang('sw'); setIsMobileMenuOpen(false); }}
                  className={`px-8 py-3 transition-all ${lang === 'sw' ? 'bg-spa-dark text-white dark:bg-spa-accent dark:text-dark-bg' : 'text-spa-muted dark:text-dark-muted'}`}
                >
                  Swahili
                </button>
              </div>
              <a href="#services" className="dark:text-white" onClick={() => setIsMobileMenuOpen(false)}>{t('services')}</a>
              <a href="#about" className="dark:text-white" onClick={() => setIsMobileMenuOpen(false)}>{t('philosophy')}</a>
              <a href="#contact" className="dark:text-white" onClick={() => setIsMobileMenuOpen(false)}>{t('contact')}</a>
              <button className="w-full py-4 bg-spa-dark dark:bg-spa-accent text-white dark:text-dark-bg text-[10px] uppercase tracking-widest font-semibold" onClick={() => { setIsMobileMenuOpen(false); window.location.href='#contact'; }}>
                {t('bookRitual')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ subtitle, title, centered = true }: { subtitle: string, title: string, centered?: boolean }) => (
  <div className={`mb-16 ${centered ? 'text-center' : 'text-left'}`}>
    <motion.span 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-spa-muted dark:text-dark-muted text-[10px] uppercase tracking-[0.3em] font-semibold mb-4 block"
    >
      {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 }}
      className="text-4xl md:text-5xl lg:text-6xl text-spa-dark dark:text-white font-light"
    >
      {title}
    </motion.h2>
  </div>
);

const TreatmentCard = ({ image, title, tiers, price, duration, description, index, onSelect, lang }: any) => {
  const [imgSrc, setImgSrc] = useState(image);
  const [hasError, setHasError] = useState(false);
  const t = (key: string) => getTranslation(lang, key);
  const displayPrice = tiers && tiers.length > 0 ? `${t('from')} ${tiers[0].price}` : price;
  
  // High-quality localized fallback assets
  const fallbackWellness = "https://images.unsplash.com/photo-1519415510236-855909a04bc6?q=80&w=2070&auto=format&fit=crop"; // Spa/Wellness Focus
  const fallbackGrooming = "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop"; // Grooming/Stillness Focus
  const placeholderFinal = "https://images.unsplash.com/photo-1512690196252-7c70e787bd0d?q=80&w=2070&auto=format&fit=crop"; // General Atmosphere
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group flex flex-col items-center text-center p-10 md:p-16 border-spa-border dark:border-dark-border border-b lg:border-b-0 lg:border-r last:border-r-0 bg-white dark:bg-dark-surface transition-colors duration-500 overflow-hidden relative"
    >
      <div className="w-16 h-16 mb-8 border border-spa-dark dark:border-spa-accent text-spa-dark dark:text-spa-accent flex items-center justify-center text-xl font-light">
        0{index + 1}
      </div>
      <div className="aspect-[3/2] w-full overflow-hidden mb-8 transition-all duration-700 relative flex items-center justify-center bg-spa-bg dark:bg-dark-bg border border-spa-border dark:border-dark-border">
        {hasError ? (
          <div className="flex flex-col items-center justify-center gap-3 opacity-20 dark:opacity-40 text-spa-dark dark:text-white">
            <Scissors className="w-12 h-12" />
            <span className="text-[8px] uppercase tracking-[0.4em] font-bold">BigSpot Rituals</span>
          </div>
        ) : (
          <img 
            src={imgSrc || fallbackWellness} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            referrerPolicy="no-referrer"
            onError={() => {
              if (imgSrc === image) {
                setImgSrc(fallbackWellness);
              } else if (imgSrc === fallbackWellness) {
                setImgSrc(fallbackGrooming);
              } else if (imgSrc === fallbackGrooming) {
                setImgSrc(placeholderFinal);
              } else {
                setHasError(true);
              }
            }}
          />
        )}
        <div className="absolute inset-0 bg-spa-dark/5 group-hover:bg-transparent transition-colors"></div>
      </div>
      <h3 className="text-2xl mb-6 tracking-wide uppercase font-light text-spa-dark dark:text-white">{title}</h3>
      <p className="text-sm text-spa-muted dark:text-dark-muted leading-relaxed font-sans mb-8 max-w-xs h-12 overflow-hidden text-ellipsis">
        {description}
      </p>
      <div className="flex flex-col gap-6 w-full items-center">
        <span className="text-[10px] opacity-70 uppercase tracking-[0.2em] font-medium text-spa-muted dark:text-dark-muted">
          {duration} / {displayPrice}
        </span>
        <button 
          onClick={onSelect}
          aria-label={`View details and book ${title}`}
          className="px-8 py-4 border border-spa-dark dark:border-spa-accent text-spa-dark dark:text-spa-accent uppercase text-[9px] tracking-[0.3em] font-bold hover:bg-spa-dark dark:hover:bg-spa-accent hover:text-white dark:hover:text-dark-bg transition-all duration-500"
        >
          {t('viewDetails')}
        </button>
      </div>
    </motion.div>
  );
};

const TestimonialCard = ({ quote, author, service, rating }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="p-8 md:p-12 bg-white dark:bg-dark-surface border border-spa-border dark:border-dark-border flex flex-col justify-between"
  >
    <div>
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-3 h-3 ${i < rating ? 'text-spa-accent fill-spa-accent' : 'text-spa-border dark:text-dark-border'}`} 
          />
        ))}
      </div>
      <p className="text-lg md:text-xl text-spa-dark dark:text-white font-serif italic-serif leading-relaxed mb-8">
        "{quote}"
      </p>
    </div>
    <div className="flex justify-between items-end border-t border-spa-border dark:border-dark-border pt-6">
      <span className="text-[10px] uppercase tracking-widest font-bold text-spa-dark dark:text-white">{author}</span>
      <span className="text-[8px] uppercase tracking-[0.2em] text-spa-muted dark:text-dark-muted">{service}</span>
    </div>
  </motion.div>
);

export default function App() {
  const [selectedTreatment, setSelectedTreatment] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'en');
  const [bookingsHistory, setBookingsHistory] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [bookingToCancel, setBookingToCancel] = useState<any>(null);

  const t = (key: string) => getTranslation(lang, key);

  const fetchData = async () => {
    try {
      const [bookingsRes, reviewsRes] = await Promise.all([
        fetch('/api/bookings'),
        fetch('/api/reviews')
      ]);
      if (bookingsRes.ok) setBookingsHistory(await bookingsRes.json());
      if (reviewsRes.ok) setReviews(await reviewsRes.json());
    } catch (e) {
      console.error("Error fetching data", e);
    }
  };

  const handleCancel = async (id: string) => {
    try {
      const res = await fetch(`/api/bookings/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchData();
        setBookingToCancel(null);
      }
    } catch (e) {
      console.error("Cancellation error", e);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    localStorage.setItem('lang', lang);
  }, [lang]);

  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1512690196252-7c70e787bd0d?q=80&w=2070&auto=format&fit=crop",
      title: lang === 'en' ? "Restore Balance" : "Rejesha Usawa",
      italic: lang === 'en' ? "Balance." : "Usawa.",
      subtitle: lang === 'en' ? "A sanctuary of silence in the heart of the city." : "Mali ya utulivu katikati mwa jiji."
    },
    {
      image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop",
      title: lang === 'en' ? "Inner Stillness" : "Utulivu wa Ndani",
      italic: lang === 'en' ? "Stillness." : "Utulivu.",
      subtitle: lang === 'en' ? "Experience holistic healing through artisanal treatments." : "Pata uponyaji wa kitalaamu kupitia huduma zetu."
    },
    {
      image: "https://images.unsplash.com/photo-1519415510236-855909a04bc6?q=80&w=2070&auto=format&fit=crop",
      title: lang === 'en' ? "Natural Rhythm" : "Mdundo wa Asili",
      italic: lang === 'en' ? "Rhythm." : "Mdundo.",
      subtitle: lang === 'en' ? "Designed to recalibrate the modern spirit." : "Iliyoandaliwa kurekebisha roho ya kisasa."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextHeroSlide = () => setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
  const prevHeroSlide = () => setCurrentHeroSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const categorizedServices = [
    {
      category: lang === 'en' ? "Haircuts & Barbering" : "Kukata Nywele na Vinyozi",
      items: [
        {
          title: lang === 'en' ? "The Bespoke Cut" : "Kukata kwa Mtindo",
          category: lang === 'en' ? "Haircuts" : "Vinyozi",
          duration: "45 min",
          image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2070&auto=format&fit=crop",
          description: lang === 'en' ? "Precision tailoring for the modern gentleman." : "Kukata kwa umaridadi kwa ajili ya muonekano bora.",
          longDescription: lang === 'en' ? "Our signature Bespoke Cut is a geometric alignment of your personal style. We begin with a structural analysis of your head shape and hair growth patterns." : "Kukata kwetu kwa saini ni usawa wa kijiometri wa mtindo wako wa kibinafsi. Tunaanza na uchambuzi wa muundo wa kichwa chako.",
          therapist: { name: "Julian Gray", specialty: lang === 'en' ? "Master Barber" : "Mnyozi Mkuu" },
          products: "House Matte Clay & Botanical Sealant.",
          tiers: [
            { name: lang === 'en' ? "Basic" : "Msingi", price: "KSh 1,500", features: [lang === 'en' ? "Consultation" : "Ushauri", lang === 'en' ? "Precision Cut" : "Kukata kwa Ufasaha", lang === 'en' ? "Style Finish" : "Mtindo wa Mwisho"] },
            { name: lang === 'en' ? "Premium" : "Bora", price: "KSh 3,000", features: [lang === 'en' ? "Consultation" : "Ushauri", lang === 'en' ? "Precision Cut" : "Kukata kwa Ufasaha", lang === 'en' ? "Scalp Massage" : "Chua Kichwa", lang === 'en' ? "Beard Trim" : "Kupunguza Ndevu"] },
            { name: lang === 'en' ? "Luxury" : "Kifahari", price: "KSh 5,000", features: [lang === 'en' ? "Extended Consultation" : "Ushauri wa Ziada", lang === 'en' ? "Master Barber Service" : "Mnyozi Mkuu", lang === 'en' ? "Full Grooming Ritual" : "Tambiko Kamili la Usafi", lang === 'en' ? "Aftercare Kit" : "Vifaa vya Utunzaji"] }
          ]
        },
        {
          title: lang === 'en' ? "Architectural Dyeing" : "Kupaka Rangi",
          category: lang === 'en' ? "Dyeing" : "Rangi",
          duration: "90 min",
          image: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=2070&auto=format&fit=crop",
          description: lang === 'en' ? "Ammonia-free botanical color application." : "Upakaji rangi wa asili bila amonia.",
          longDescription: lang === 'en' ? "Advanced color theory applied to your hair's natural texture. Our multidimensional dyeing process ensures longevity and shine." : "Nadharia ya juu ya rangi inayotumiwa kwenye nywele zako. Mchakato wetu wa kupaka rangi unahakikisha kudumu na kung'aa.",
          therapist: { name: "Elena Rossi", specialty: lang === 'en' ? "Color Alchemist" : "Mtaalam wa Rangi" },
          products: "Organic Pigments & Protein Bonding treatment.",
          tiers: [
            { name: lang === 'en' ? "Basic" : "Msingi", price: "KSh 5,000", features: [lang === 'en' ? "Single Process Color" : "Rangi ya Kawaida", lang === 'en' ? "Wash & Dry" : "Kuosha na Kukausha"] },
            { name: lang === 'en' ? "Premium" : "Bora", price: "KSh 8,000", features: [lang === 'en' ? "Multi-tone Color" : "Rangi ya Toni nyingi", lang === 'en' ? "Bonding Treatment" : "Matibabu ya Nywele", lang === 'en' ? "Blowout" : "Blowout"] },
            { name: lang === 'en' ? "Luxury" : "Kifahari", price: "KSh 12,000", features: [lang === 'en' ? "Full Balayage/Highlight" : "Balayage Kamili", lang === 'en' ? "Elite bonding Repair" : "Matibabu Maalum", lang === 'en' ? "Gloss Treatment" : "Rangi ya Kung'aa", lang === 'en' ? "Signature Styling" : "Mtindo Maalum"] }
          ]
        }
      ]
    },
    {
      category: lang === 'en' ? "Botanical Rituals" : "Tambiko za Asili",
      items: [
        {
          title: lang === 'en' ? "Botanical Facial" : "Huduma ya Uso (Asili)",
          category: lang === 'en' ? "Facials" : "Uso",
          duration: "45 min",
          image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=2070&auto=format&fit=crop",
          description: lang === 'en' ? "Organic rejuvenation for luminous clarity." : "Urejeshaji wa ngozi kwa njia ya asili.",
          longDescription: lang === 'en' ? "A personalized skin rejuvenation journey using 100% bio-organic compounds harvested sustainably." : "Safari ya kibinafsi ya urejeshaji wa ngozi kwa kutumia misombo ya bio-asili iliyokusanywa kwa njia endelevu.",
          therapist: { name: "Marcus Thorne", specialty: lang === 'en' ? "Dermal Esthetician" : "Mtaalam wa Ngozi" },
          products: "Rosehip seed oil & Blue Tansy concentrate.",
          tiers: [
            { name: lang === 'en' ? "Basic" : "Msingi", price: "KSh 3,500", features: [lang === 'en' ? "Lymphatic Cleanse" : "Kusafisha", lang === 'en' ? "Botanical Mask" : "Maski ya Asili", lang === 'en' ? "Moisture Seal" : "Matone ya Unyevu"] },
            { name: lang === 'en' ? "Premium" : "Bora", price: "KSh 5,500", features: [lang === 'en' ? "Deep Pore Cleanse" : "Usafi wa Kina", lang === 'en' ? "Steam Infusion" : "Mvuke", lang === 'en' ? "Acupressure Massage" : "Chua", lang === 'en' ? "Serum treatment" : "Matibabu ya Serum"] },
            { name: lang === 'en' ? "Luxury" : "Kifahari", price: "KSh 9,000", features: [lang === 'en' ? "Full Cellular Calibration" : "Urekebishaji Kamili wa Seli", lang === 'en' ? "LED Light Therapy" : "Tiba ya Mwanga wa LED", lang === 'en' ? "Gold Leaf Infusion" : "Upakaji wa Dhahabu", lang === 'en' ? "Extended Shoulder Ritual" : "Tambiko la Mabega"] }
          ]
        },
        {
          title: lang === 'en' ? "Botanical Body Scrub" : "Scrub ya Mwili (Asili)",
          category: lang === 'en' ? "Scrubs" : "Scrub",
          duration: "50 min",
          image: "https://images.unsplash.com/photo-1540555700478-4be289fbecee?q=80&w=2070&auto=format&fit=crop",
          description: lang === 'en' ? "Exfoliating salts to polish skin to a glow." : "Chumvi za kumenya ngozi ili kuifanya ing'ae.",
          longDescription: lang === 'en' ? "A full-body exfoliation ritual that removes dormant cells and stimulates microcirculation using Himalayan salts." : "Tambiko la kumenya ngozi la mwili mzima ambalo huondoa seli dormant na kuchochea mzunguko wa damu kwa kutumia chumvi za Himalayan.",
          therapist: { name: "Sarah Miller", specialty: lang === 'en' ? "Skin Therapist" : "Mtaalam wa Ngozi" },
          products: "Himalayan Pink Salt & Hibiscus petals.",
          tiers: [
            { name: lang === 'en' ? "Basic" : "Msingi", price: "KSh 4,000", features: [lang === 'en' ? "Full Body Polish" : "Kusugua Mwili", lang === 'en' ? "Hydration Finish" : "Malizia na Unyevu"] },
            { name: lang === 'en' ? "Premium" : "Bora", price: "KSh 6,500", features: [lang === 'en' ? "Hand-crafted Scrub" : "Scrub ya kipekee", lang === 'en' ? "Essential Oil Buff" : "Mafuta ya Asili", lang === 'en' ? "Detox Mud Wrap" : "Matope ya Detox"] },
            { name: lang === 'en' ? "Luxury" : "Kifahari", price: "KSh 10,000", features: [lang === 'en' ? "Volcanic salt ritual" : "Chumvi za Volkeno", lang === 'en' ? "4-hand exfoliation" : "Kumenya kwa mikono 4", lang === 'en' ? "Deep Tissue Oil Infusion" : "Mafuta ya Kina", lang === 'en' ? "Steam finish" : "Mvuke"] }
          ]
        }
      ]
    },
    {
      category: lang === 'en' ? "Aesthetic Artistry" : "Urembo wa Kisanii",
      items: [
        {
          title: lang === 'en' ? "Pedicure & Manicure" : "Kucha za Mikono na Miguu",
          category: lang === 'en' ? "Nails" : "Kucha",
          duration: "75 min",
          image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?q=80&w=2070&auto=format&fit=crop",
          description: lang === 'en' ? "Architectural nail shaping and skin treatment." : "Kutengeneza kucha na matibabu ya ngozi.",
          longDescription: lang === 'en' ? "A dual-ritual focusing on the extremities. We use volcanic stone scrubs and organic clay masks." : "Tambiko la vipengele viwili linalozingatia mikono na miguu. Tunatumia scrub za mawe ya volkeno.",
          therapist: { name: "Lila Chen", specialty: lang === 'en' ? "Hand & Foot Specialist" : "Mtaalam wa Mikono na Miguu" },
          products: "Volcanic ash & Seaweed minerals.",
          tiers: [
            { name: lang === 'en' ? "Basic" : "Msingi", price: "KSh 2,500", features: [lang === 'en' ? "Precision Shaping" : "Kutengeneza Kucha", lang === 'en' ? "Cuticle Care" : "Usafi wa Kucha", lang === 'en' ? "Standard Polish" : "Rangi ya Kawaida"] },
            { name: lang === 'en' ? "Premium" : "Bora", price: "KSh 4,500", features: [lang === 'en' ? "Paraffin Wax" : "Wax ya Parafino", lang === 'en' ? "Volcanic Scrub" : "Scrub ya Volkeno", lang === 'en' ? "Gel Application" : "Rangi ya Gel", lang === 'en' ? "Foot Massage" : "Chua Miguu"] },
            { name: lang === 'en' ? "Luxury" : "Kifahari", price: "KSh 7,500", features: [lang === 'en' ? "Collagen Treatment" : "Matibabu ya Kolajeni", lang === 'en' ? "Extended Hand & Foot Ritual" : "Tambiko la Ziada", lang === 'en' ? "Hard Gel/Extensions" : "Hard Gel", lang === 'en' ? "Champagne Service" : "Chai Maalum"] }
          ]
        },
        {
          title: lang === 'en' ? "Artistry Make-Up" : "Babies (Make-Up)",
          category: lang === 'en' ? "Makeup" : "Urembo",
          duration: "60 min",
          image: "https://images.unsplash.com/photo-1512690196252-7c70e787bd0d?q=80&w=2070&auto=format&fit=crop",
          description: lang === 'en' ? "Symmetrical beauty for significant occasions." : "Urembo wa uso kwa matukio muhimu.",
          longDescription: lang === 'en' ? "A professional make-up experience that enhances your unique facial geometry using high-definition products." : "Uzoefu wa urembo wa kitaalamu unaoboresha uzuri wako wa kipekee wa uso.",
          therapist: { name: "Maya Sterling", specialty: lang === 'en' ? "Visual Artist" : "Msanii wa Urembo" },
          products: "Mineral Foundation & Silk-based powders.",
          tiers: [
            { name: lang === 'en' ? "Basic" : "Msingi", price: "KSh 5,500", features: [lang === 'en' ? "Day/Social Application" : "Urembo wa Mchana", lang === 'en' ? "Lash Tint" : "Rangi ya Nyusi"] },
            { name: lang === 'en' ? "Premium" : "Bora", price: "KSh 9,000", features: [lang === 'en' ? "Evening/Occasion Glam" : "Urembo wa Jioni", lang === 'en' ? "Contour Sculpting" : "Kuhawilisha Uso", lang === 'en' ? "False Lash Application" : "Kope za Bandia"] },
            { name: lang === 'en' ? "Luxury" : "Kifahari", price: "KSh 18,000", features: [lang === 'en' ? "Full Event Styling" : "Mtindo Kamili wa Tukio", lang === 'en' ? "Airbrush Finish" : "Airbrush", lang === 'en' ? "Trial Session Included" : "Kujaribu Kwanza", lang === 'en' ? "Premium Gift Bag" : "Zawadi Maalum"] }
          ]
        }
      ]
    }
  ];

  const testimonials = [
    {
      quote: lang === 'en' 
        ? "The geometric precision of the massage rituals at BigSpot is unlike anything I've experienced. Truly a sanctuary."
        : "Usahihi wa kijiometri wa tambiko za masaji hapa BigSpot ni tofauti na kitu chochote nilichopata. Kweli ni patakatifu.",
      author: "Catherine D.",
      service: lang === 'en' ? "Swedish Ritual" : "Tambiko la Kiswidi",
      rating: 5
    },
    {
      quote: lang === 'en'
        ? "Arthur's attention to detail during the Straight Razor Shave is architectural. I left feeling completely recalibrated."
        : "Uangalifu wa Arthur kwa maelezo wakati wa kunyoa kwa wembe ni wa kitalaamu. Niliondoka nikiwa nimeimarika kabisa.",
      author: "Thomas W.",
      service: lang === 'en' ? "Straight Razor Ritual" : "Tambiko la Wembe",
      rating: 5
    },
    {
      quote: lang === 'en'
        ? "A masterclass in botanical wellness. The facial left my skin with a luminous clarity I didn't know was possible."
        : "Darasa la juu la afya ya asili. Huduma ya uso iliacha ngozi yangu ikiwa na mwangaza ambao sikujua unawezekana.",
      author: "Sophia L.",
      service: lang === 'en' ? "Botanical Facial" : "Huduma ya Uso ya Asili",
      rating: 4
    }
  ];

  const handleSelectTreatment = (treatment: any) => {
    setSelectedTreatment(treatment);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const filteredServices = categorizedServices.map(category => ({
    ...category,
    items: category.items.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.items.length > 0);

  return (
    <div className="min-h-screen bg-spa-bg dark:bg-dark-bg transition-colors duration-500">
      <Navbar lang={lang} setLang={setLang} />

      {/* Hero Section */}
      <header className="relative h-[90vh] md:h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Carousel Images */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentHeroSlide}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <img 
                src={heroSlides[currentHeroSlide].image} 
                className="w-full h-full object-cover"
                alt="Spa Sanctuary"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-spa-dark/20 dark:bg-black/40 mix-blend-multiply opacity-30"></div>
          {/* Subtle gradient overlay to ensure text readability if images are bright */}
          <div className="absolute inset-0 bg-gradient-to-b from-spa-dark/40 via-transparent to-spa-bg/80 dark:to-dark-bg/90"></div>
        </div>

        {/* Geometric Accents (now relative to text for visual interest) */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none opacity-20">
          <div className="geometric-ring w-[600px] h-[600px] border-white/40"></div>
          <div className="geometric-ring w-[400px] h-[400px] border-white/40"></div>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentHeroSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-light italic-serif leading-[1.1] mb-10 tracking-tight text-white drop-shadow-md">
                {heroSlides[currentHeroSlide].title.split(heroSlides[currentHeroSlide].italic)[0]}<br/>
                <span className="not-italic text-white/80 dark:text-dark-text/80 font-light">{heroSlides[currentHeroSlide].subtitle}</span>
              </h1>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <a href="#contact" className="px-12 py-5 bg-white dark:bg-spa-accent text-spa-dark dark:text-dark-bg uppercase text-[10px] tracking-[0.4em] font-sans font-semibold hover:bg-spa-accent dark:hover:bg-white hover:text-white dark:hover:text-dark-bg transition-all duration-500 shadow-xl group flex items-center gap-4 no-underline">
                  {t('bookRitual')} <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Controls */}
        <div className="absolute bottom-12 left-0 w-full px-6 md:px-16 flex justify-between items-center z-20">
          <div className="flex gap-4">
            <button 
              onClick={prevHeroSlide}
              className="w-12 h-12 border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-spa-dark transition-all duration-500"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={nextHeroSlide}
              className="w-12 h-12 border border-white/30 text-white flex items-center justify-center hover:bg-white hover:text-spa-dark transition-all duration-500"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          
          {/* Progress Indicators */}
          <div className="flex gap-3">
            {heroSlides.map((_, i) => (
              <div 
                key={i}
                className={`h-1 transition-all duration-500 ${i === currentHeroSlide ? 'w-12 bg-white' : 'w-4 bg-white/30'}`}
              ></div>
            ))}
          </div>
        </div>
      </header>

      {/* Content Grid - Categorized Services */}
      <section id="treatments" className="border-t border-spa-border dark:border-dark-border bg-white dark:bg-dark-surface transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 md:px-16 pt-24">
          <div className="relative max-w-2xl mx-auto mb-16">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-spa-muted" />
            <input 
              type="text"
              placeholder={t('searchPlaceholder')}
              aria-label="Search rituals"
              className="w-full pl-16 pr-8 py-6 bg-spa-bg dark:bg-dark-bg border border-spa-border dark:border-dark-border text-[10px] uppercase tracking-[0.2em] font-medium text-spa-dark dark:text-white focus:outline-none focus:border-spa-accent transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            
            {/* Search Results Dropdown */}
            <AnimatePresence>
              {searchQuery.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 w-full mt-2 bg-white dark:bg-dark-surface border border-spa-border dark:border-dark-border shadow-2xl z-40 max-h-[400px] overflow-y-auto"
                >
                  {filteredServices.some(c => c.items.length > 0) ? (
                    filteredServices.map(category => (
                      <div key={category.category}>
                        <div className="px-6 py-3 bg-spa-bg dark:bg-dark-bg/50 border-y border-spa-border dark:border-dark-border sticky top-0 z-10">
                          <span className="text-[8px] uppercase tracking-widest font-bold text-spa-muted">{category.category}</span>
                        </div>
                        {category.items.map((item, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              handleSelectTreatment(item);
                              setSearchQuery('');
                            }}
                            className="w-full text-left px-6 py-5 hover:bg-spa-bg dark:hover:bg-dark-bg border-b border-spa-border dark:border-dark-border last:border-0 flex items-center justify-between group transition-colors"
                          >
                            <div>
                              <h4 className="text-sm font-medium dark:text-white group-hover:text-spa-accent transition-colors">{item.title}</h4>
                              <p className="text-[10px] text-spa-muted dark:text-dark-muted font-light mt-1 line-clamp-1">{item.description}</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-spa-muted group-hover:text-spa-accent transition-transform group-hover:translate-x-1" />
                          </button>
                        ))}
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center">
                      <p className="text-xs text-spa-muted dark:text-dark-muted">{t('noRituals')}</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {filteredServices.length > 0 ? (
          filteredServices.map((category, catIdx) => (
            <div key={catIdx} className="border-b border-spa-border dark:border-dark-border last:border-0 pb-20">
              <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 flex items-center justify-between">
                <h3 className="text-[10px] uppercase tracking-[0.5em] font-bold text-spa-dark dark:text-spa-accent">{category.category}</h3>
                <div className="h-px bg-spa-border dark:border-dark-border flex-grow mx-8 opacity-50"></div>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3">
                {category.items.map((tItem, i) => (
                  <TreatmentCard 
                    key={i} 
                    {...tItem} 
                    index={i}
                    lang={lang}
                    onSelect={() => handleSelectTreatment(tItem)} 
                  />
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="max-w-7xl mx-auto px-6 md:px-16 py-32 text-center">
            <p className="text-spa-muted dark:text-dark-muted font-light italic-serif text-xl">{t('noRituals')}</p>
          </div>
        )}
      </section>

      <TreatmentModal 
        treatment={selectedTreatment} 
        isOpen={isModalOpen} 
        onClose={closeModal}
        lang={lang}
        onBookingSuccess={fetchData}
      />

      {/* Booking History Section */}
      {bookingsHistory.length > 0 && (
        <section id="booking-history" className="py-24 bg-white dark:bg-dark-surface border-t border-spa-border dark:border-dark-border">
          <div className="max-w-7xl mx-auto px-6 md:px-16">
            <SectionHeading subtitle={t('pastRituals')} title={t('myHistory')} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookingsHistory.map((booking, i) => (
                <div key={i} className="p-8 border border-spa-border dark:border-dark-border flex flex-col justify-between bg-spa-bg dark:bg-dark-bg/50">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] uppercase tracking-widest font-bold text-spa-accent">{booking.tier}</span>
                      <span className="text-[10px] text-spa-muted dark:text-dark-muted">{booking.status}</span>
                    </div>
                    <h4 className="text-xl font-serif italic-serif mb-4 dark:text-white">{booking.ritual}</h4>
                    <div className="space-y-2 text-[10px] uppercase tracking-widest font-medium text-spa-muted dark:text-dark-muted">
                      <div className="flex items-center gap-2"><CalendarIcon className="w-3 h-3" /> {booking.date}</div>
                      <div className="flex items-center gap-2"><Clock className="w-3 h-3" /> {booking.time}</div>
                    </div>
                  </div>
                  <div className="mt-8 pt-6 border-t border-spa-border dark:border-dark-border flex flex-col gap-4">
                    <div className="flex justify-between items-center w-full">
                      <span className="text-sm font-light dark:text-white">{booking.price}</span>
                      <span className="text-[8px] tracking-widest opacity-50 uppercase">{new Date(booking.createdAt).toLocaleDateString()}</span>
                    </div>
                    {booking.status === 'confirmed' && (
                      <button 
                        onClick={() => setBookingToCancel(booking)}
                        aria-label={`${t('cancel')} ${booking.ritual}`}
                        className="w-full py-3 border border-red-200 dark:border-red-900/30 text-red-500 text-[9px] uppercase tracking-widest font-bold hover:bg-red-500 hover:text-white transition-all"
                      >
                        {t('cancel')}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Cancellation Confirmation Modal */}
      <AnimatePresence>
        {bookingToCancel && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBookingToCancel(null)}
              className="fixed inset-0 bg-spa-dark/40 dark:bg-black/80 backdrop-blur-md z-[100]"
            />
            <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-[110] p-4">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-dark-surface p-10 max-w-md w-full pointer-events-auto border border-spa-border dark:border-dark-border shadow-2xl text-center"
              >
                <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500">
                  <X className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif italic-serif mb-4 dark:text-white">{t('cancel')}</h3>
                <p className="text-sm text-spa-muted dark:text-dark-muted font-light leading-relaxed mb-8">
                  {t('cancelConfirm')}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => setBookingToCancel(null)}
                    aria-label={t('keepRitual')}
                    className="py-4 border border-spa-border dark:border-dark-border text-spa-dark dark:text-white text-[10px] uppercase tracking-widest font-bold hover:bg-spa-bg dark:hover:bg-dark-bg transition-all"
                  >
                    {t('keepRitual')}
                  </button>
                  <button 
                    onClick={() => handleCancel(bookingToCancel.id)}
                    aria-label={t('yesCancel')}
                    className="py-4 bg-red-500 text-white text-[10px] uppercase tracking-widest font-bold hover:bg-red-600 transition-all"
                  >
                    {t('yesCancel')}
                  </button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Testimonials Section */}
      <section className="py-24 bg-spa-bg dark:bg-dark-bg transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <SectionHeading subtitle={t('voicesOfStillness')} title={t('guestExperiences')} />
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.length > 0 ? reviews.map((r, i) => (
              <TestimonialCard 
                key={i} 
                quote={r.quote} 
                author={r.author} 
                service={r.service} 
                rating={r.rating} 
              />
            )) : testimonials.map((t, i) => (
              <TestimonialCard key={i} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* About / Philosophy Section */}
      <section id="about" className="py-32 md:py-48 bg-spa-bg dark:bg-dark-bg relative overflow-hidden transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative p-1 border border-spa-border dark:border-dark-border"
            >
              <img 
                src="https://images.unsplash.com/photo-1519415510236-855909a04bc6?q=80&w=2070&auto=format&fit=crop" 
                alt="Spa Detail" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            <div className="space-y-10">
              <SectionHeading 
                subtitle={t('philosophySection')} 
                title={t('philosophyTitle')} 
                centered={false} 
              />
              <p className="text-lg text-spa-muted dark:text-dark-muted font-light leading-relaxed">
                {lang === 'en' 
                  ? "BigSpot Barber is founded on the principles of geometric balance. We believe that physical alignment leads to mental clarity. Our space is designed with architectural precision to eliminate the noise of the external world."
                  : "BigSpot Barber imeundwa kwa misingi ya usawa wa kijiometri. Tunaamini kuwa usawa wa kimwili huleta uwazi wa kiakili. Nafasi yetu imeundwa kwa ustadi wa kitalaamu ili kuondoa kelele za ulimwengu wa nje."}
              </p>
              <p className="text-lg text-spa-muted dark:text-dark-muted font-light leading-relaxed">
                {lang === 'en'
                  ? "Through our selected rituals, we don't just pamper the surface; we recalibrate the rhythm of your nervous system, allowing you to return to the city world with a renewed sense of center."
                  : "Kupitia tambiko zetu teule, hatuboreshi tu uso; tunarekebisha mdundo wa mfumo wako wa neva, kukuwezesha kurejea ulimwenguni wa jiji ukiwa na hisia mpya ya utulivu."}
              </p>
              <div className="pt-6 border-t border-spa-border dark:border-dark-border inline-block">
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-spa-dark dark:text-spa-accent">{t('established')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-white dark:bg-dark-surface border-y border-spa-border dark:border-dark-border overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <SectionHeading subtitle={lang === 'en' ? "Our Atelier" : "Karakana Yetu"} title={lang === 'en' ? "Workshop Gallery" : "Picha za Karakana"} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'workshop_1_1778316858135.png', 
              'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop', 
              'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2070&auto=format&fit=crop', 
              'https://images.unsplash.com/photo-1632345031435-8727f6897d53?q=80&w=2070&auto=format&fit=crop', 
              'https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=2070&auto=format&fit=crop', 
              'https://images.unsplash.com/photo-1512690196252-7c70e787bd0d?q=80&w=2070&auto=format&fit=crop', 
              'https://images.unsplash.com/photo-1540555700478-4be289fbecee?q=80&w=2070&auto=format&fit=crop', 
              'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=2070&auto=format&fit=crop'
            ].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="aspect-square border border-spa-border dark:border-dark-border overflow-hidden group"
              >
                <img 
                  src={img} 
                  alt={`BigSpot Gallery ${i + 1}`} 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" 
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Action / Contact Banner */}
      <section id="contact" className="py-24 border-y border-spa-border dark:border-dark-border bg-white dark:bg-dark-surface transition-colors duration-500">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeading subtitle={t('contact')} title={t('beginYourJourney') || "Begin your Journey"} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-24 text-[10px] uppercase tracking-[0.2em] font-medium text-spa-dark dark:text-dark-text">
            <div className="flex flex-col gap-3">
              <span className="text-spa-muted dark:text-dark-muted">{t('address')}</span>
              <span className="dark:text-white">BigSpot Headquarters, Nairobi, Kenya</span>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-spa-muted dark:text-dark-muted">{t('phone')}</span>
              <a href="tel:+254750452512" className="dark:text-white hover:text-spa-accent transition-colors no-underline">+254750452512</a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-spa-muted dark:text-dark-muted">{t('hours')}</span>
              <span className="dark:text-white">{t('monFri')}: 09:00 — 20:00</span>
            </div>
          </div>

          {/* Map Integration */}
          <div className="mt-16 w-full h-[400px] border border-spa-border dark:border-dark-border opacity-80 hover:opacity-100 transition-all duration-700">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.279921675713!2d36.8172239!3d-1.286389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10d0325fdf47%3A0x413751ca0eb1b42e!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2sus!4v1715201100000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <button className="mt-16 px-16 py-6 border border-spa-dark dark:border-spa-accent text-spa-dark dark:text-spa-accent uppercase text-[10px] tracking-[0.4em] font-semibold hover:bg-spa-dark dark:hover:bg-spa-accent hover:text-white dark:hover:text-dark-bg transition-all duration-700">
            {t('sendInquiry')}
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-spa-footer dark:bg-dark-surface border-t border-spa-border dark:border-dark-border transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 text-2xl tracking-[0.3em] font-bold uppercase mb-8 dark:text-white">
                <img src="big_spot_logo_1778316707674.png" alt="BigSpot Barber & Spa" className="w-12 h-12 object-contain rounded-full" />
                BigSpot <span className="font-light">Barber</span>
              </div>
              <p className="text-sm text-spa-muted dark:text-dark-muted font-light leading-relaxed max-w-sm">
                {lang === 'en'
                  ? "Established in 2014, BigSpot Barber is a sanctuary of architectural precision. We provide artisanal rituals designed to recalibrate the modern spirit and restore natural equilibrium."
                  : "Ilianzishwa mnamo 2014, BigSpot Barber ni mali ya usahihi wa kitalaamu. Tunatoa tambiko za kitalaamu zilizoundwa kurekebisha roho ya kisasa na kurejesha usawa wa asili."}
              </p>
            </div>
            
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-spa-dark dark:text-spa-accent mb-8">{t('news')}</h4>
              <div className="space-y-4">
                <a href="#" className="block text-[10px] uppercase tracking-widest text-spa-muted hover:text-spa-accent transition-colors">{lang === 'en' ? 'The Art of Stillness' : 'Sanaa ya Utulivu'}</a>
                <a href="#" className="block text-[10px] uppercase tracking-widest text-spa-muted hover:text-spa-accent transition-colors">{lang === 'en' ? 'Botanical Alchemy' : 'Alkimia ya Mimea'}</a>
                <a href="#" className="block text-[10px] uppercase tracking-widest text-spa-muted hover:text-spa-accent transition-colors">{lang === 'en' ? 'Symmetry Rituals' : 'Tambiko za Usawa'}</a>
              </div>
            </div>

            <div>
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-spa-dark dark:text-spa-accent mb-8">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 border border-spa-border dark:border-dark-border flex items-center justify-center text-spa-muted hover:text-spa-accent hover:border-spa-accent transition-all grow-0 shrink-0">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-12 h-12 border border-spa-border dark:border-dark-border flex items-center justify-center text-spa-muted hover:text-spa-accent hover:border-spa-accent transition-all grow-0 shrink-0">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-12 h-12 border border-spa-border dark:border-dark-border flex items-center justify-center text-spa-muted hover:text-spa-accent hover:border-spa-accent transition-all grow-0 shrink-0">
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-spa-border dark:border-dark-border flex flex-col md:flex-row items-center justify-between text-[10px] uppercase tracking-[0.2em] font-sans text-spa-muted dark:text-dark-muted gap-8">
            <div className="flex gap-4 items-center">
              <span>BigSpot Barber • Wellness District</span>
              <span className="hidden md:block opacity-30">|</span>
              <span className="hidden md:block">Nairobi, Kenya</span>
            </div>
            <div className="flex gap-10">
              <a href="#" className="hover:text-spa-dark dark:hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-spa-dark dark:hover:text-white transition-colors">Terms</a>
              <span>© 2026 BigSpot</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
