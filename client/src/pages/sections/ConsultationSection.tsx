import React, { useState } from "react";

export const ConsultationSection = (): JSX.Element => {
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedService, setSelectedService] = useState<string>('new-meeting');
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());

  const whatYouGetItems = [
    "Free 60-minute consultation call",
    "Custom strategy recommendations",
    "No obligation or sales pressure",
    "Industry-specific insights",
    "Implementation timeline"
  ];

  const availableTimes = [
    "8:30 AM", "9:30 AM", "10:30 AM", "11:30 AM", 
    "1:30 PM", "2:30 PM", "3:30 PM", "4:30 PM"
  ];

  // Generate calendar dates for current month
  const getCalendarDates = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const dates = [];
    const currentDate = new Date(startDate);
    
    while (currentDate <= lastDay || dates.length < 42) {
      dates.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }
    
    return dates;
  };

  const handleDateSelect = (date: Date) => {
    const dateString = date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
    setSelectedDate(dateString);
    setSelectedTime("");
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleCalendlySubmit = () => {
    // Map of service keys to public Calendly URLs
    const serviceMap: Record<string, string> = {
      'digital-marketing-audit': 'https://calendly.com/3qscpa/digital-marketing-audit',
      'software-development-review': 'https://calendly.com/3qscpa/software-development-review',
      'pos-system-demo': 'https://calendly.com/3qscpa/pos-system-demo',
      'new-meeting': 'https://calendly.com/3qscpa/new-meeting'
    };

    // Selected service determines which Calendly scheduling page to open
    const baseCalendly = serviceMap[selectedService] || serviceMap['new-meeting'];

    if (selectedDate && selectedTime) {
      // Open Calendly with pre-filled date and time
      const calendlyUrl = `${baseCalendly}?date=${encodeURIComponent(selectedDate)}&time=${encodeURIComponent(selectedTime)}`;
      window.open(calendlyUrl, '_blank');
    } else {
      // Open Calendly without pre-filling
      window.open(baseCalendly, '_blank');
    }
  };

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isAvailableDate = (date: Date) => {
    // Simulate available dates (you can replace this with actual availability logic)
    const day = date.getDay();
    return day !== 0 && day !== 6; // Exclude weekends
  };

  const calendarDates = getCalendarDates();

  return (
    <section className="w-full flex justify-center py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row bg-[#F7F7F7] rounded-lg p-4 sm:p-6 lg:p-8 w-full max-w-7xl gap-6 lg:gap-8">
        {/* Left Column - Calendar, What You Get, Successful Implementation */}
        <div className="flex flex-col gap-4 sm:gap-6 w-full lg:w-1/2">
          {/* Calendar Widget */}
          <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <button 
                onClick={goToPreviousMonth}
                className="text-gray-500 hover:text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h3 className="text-lg font-semibold text-gray-800">
                {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toUpperCase()}
              </h3>
              <button 
                onClick={goToNextMonth}
                className="text-gray-500 hover:text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            
            {/* Days of Week */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
                <div key={day} className="text-xs font-medium text-gray-500 text-center py-1">
                  {day}
                </div>
              ))}
            </div>
            
            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {calendarDates.map((date, index) => {
                const isCurrentMonth = date.getMonth() === currentMonth.getMonth();
                const isSelected = selectedDate === date.toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric',
                  year: 'numeric'
                });
                const isAvailable = isAvailableDate(date);
                
                return (
                  <button
                    key={index}
                    onClick={() => handleDateSelect(date)}
                    disabled={!isAvailable}
                    className={`text-sm text-center py-2 rounded transition-all duration-200 ${
                      !isCurrentMonth 
                        ? 'text-gray-300 cursor-default'
                        : isSelected
                        ? 'bg-blue-100 border-2 border-blue-300 text-blue-800 font-semibold'
                        : isAvailable
                        ? 'text-gray-700 hover:bg-blue-50 cursor-pointer hover:border hover:border-blue-200'
                        : 'text-gray-400 cursor-not-allowed'
                    } ${isToday(date) ? 'ring-2 ring-blue-400' : ''}`}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>
            {/* Timezone Dropdown */}
            <div className="mt-4 grid grid-cols-1 gap-2">
              <select aria-label="Timezone" className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option>Eastern time - US & Canada</option>
                <option>Central time - US & Canada</option>
                <option>Mountain time - US & Canada</option>
                <option>Pacific time - US & Canada</option>
              </select>

              <div>
                <label htmlFor="serviceSelect" className="block text-sm font-medium text-gray-700 mb-1">Service</label>
                <select id="serviceSelect" value={selectedService} onChange={(e) => setSelectedService(e.target.value)} className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="digital-marketing-audit">Digital Marketing Audit</option>
                  <option value="software-development-review">Software Development Review</option>
                  <option value="pos-system-demo">POS System Demo</option>
                  <option value="new-meeting">Free Business Consultation</option>
                </select>
              </div>
            </div>
          </div>

          {/* Time Selection */}
          {selectedDate && (
            <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Available Times for {selectedDate}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {availableTimes.map((time) => (
                  <button
                    key={time}
                    onClick={() => handleTimeSelect(time)}
                    className={`p-3 rounded-lg border transition-all duration-200 ${
                      selectedTime === time
                        ? 'bg-blue-100 border-blue-300 text-blue-800 font-semibold'
                        : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* What You Get Section */}
          <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">What You Get</h3>
            <div className="space-y-3">
              {whatYouGetItems.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <img src="/checkmark-filled.svg" alt="checkmark" className="w-5 h-5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm sm:text-base">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Successful Implementation Section */}
          <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <img src="/successful-implementation-icon.svg" alt="Successful Implementation" className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0" />
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-[#0848C8]">500+</div>
                <div className="text-sm text-gray-600">Successful Implementations</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-lg sm:text-xl font-semibold text-gray-800">4.9/5</div>
                <div className="text-sm text-gray-600">Client Rating</div>
              </div>
              <div className="text-center">
                <div className="text-lg sm:text-xl font-semibold text-gray-800">340%</div>
                <div className="text-sm text-gray-600">Avg ROI</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Contact Form */}
        <div className="w-full lg:w-1/2">
          <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm h-full">
            {/* Form Header */}
            <div className="flex items-center gap-3 mb-4">
              <img src="/book-consultation-icon.svg" alt="Book Consultation" className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0" />
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800">Book Free Consultation</h3>
                <p className="text-sm text-gray-600">Fill out the form below and we'll get back to you within 30 minutes during business hours.</p>
              </div>
            </div>

            {/* Contact Form */}
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleCalendlySubmit(); }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter your full name"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input 
                    type="email" 
                    placeholder="Enter your email address"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="Enter your phone number"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter your company name"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Business Type</label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    <option value="">Select business type</option>
                    <option value="convenience-stores">Convenience Stores</option>
                    <option value="gas-stations">Gas Stations</option>
                    <option value="home-healthcare">Home Healthcare</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Primary Need</label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                    <option value="">Select primary need</option>
                    <option value="software-development">Software Development</option>
                    <option value="digital-marketing">Digital Marketing</option>
                    <option value="pos-systems">POS Systems</option>
                    <option value="business-consulting">Business Consulting</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Timeline</label>
                <input 
                  type="text" 
                  placeholder="When would you like to start"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tell us about your current challenges</label>
                <textarea 
                  rows={4}
                  placeholder="What are the challenges you're currently facing"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                  required
                />
              </div>

              {/* Selected Date and Time Display */}
              {(selectedDate || selectedTime) && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-medium text-blue-800 mb-2">Selected Appointment:</h4>
                  {selectedDate && <p className="text-blue-700">Date: {selectedDate}</p>}
                  {selectedTime && <p className="text-blue-700">Time: {selectedTime}</p>}
                </div>
              )}

              <button 
                type="submit"
                className="w-full bg-[#0848C8] text-white py-4 px-6 rounded-lg font-medium hover:bg-[#0739A8] transition-colors text-base sm:text-lg"
              >
                {selectedDate && selectedTime ? 'Schedule Consultation' : 'Book free consultation'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
