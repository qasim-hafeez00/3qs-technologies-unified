import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Calendar } from '../ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar as CalendarIcon, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { useToast } from '../../hooks/use-toast';

interface GoDaddyService {
  id: string;
  name: string;
  description: string;
  duration: number; // in minutes
  price?: number;
  type: 'appointment' | 'one-time-event' | 'repeating-event';
}

interface GoDaddyTimeSlot {
  time: string;
  available: boolean;
  duration: number;
}

interface GoDaddyAppointmentsProps {
  className?: string;
  title?: string;
  description?: string;
  onBookingSuccess?: () => void;
}

export const GoDaddyAppointments: React.FC<GoDaddyAppointmentsProps> = ({
  className,
  title = "Book Your Appointment",
  description = "Schedule a consultation with our team",
  onBookingSuccess
}) => {
  const { toast } = useToast();
  const [services, setServices] = useState<GoDaddyService[]>([]);
  const [selectedService, setSelectedService] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [availableTimes, setAvailableTimes] = useState<GoDaddyTimeSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  // Form data
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  useEffect(() => {
    fetchServices();
  }, []);

  useEffect(() => {
    if (selectedService && selectedDate) {
      fetchAvailableTimes(selectedService, selectedDate);
    }
  }, [selectedService, selectedDate]);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/godaddy/appointments/services');
      
      if (!response.ok) {
        throw new Error('Failed to fetch services');
      }

      const data = await response.json();
      setServices(data.services || []);
    } catch (error) {
      console.error('Error fetching services:', error);
      toast({
        title: "Error",
        description: "Failed to load available services. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchAvailableTimes = async (serviceId: string, date: Date) => {
    try {
      const dateString = format(date, 'yyyy-MM-dd');
      const response = await fetch(`/api/godaddy/appointments/availability?service=${serviceId}&date=${dateString}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch available times');
      }

      const data = await response.json();
      setAvailableTimes(data.timeSlots || []);
      setSelectedTime(''); // Reset selected time when date changes
    } catch (error) {
      console.error('Error fetching available times:', error);
      setAvailableTimes([]);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateForm = () => {
    if (!selectedService) {
      toast({
        title: "Service Required",
        description: "Please select a service for your appointment.",
        variant: "destructive"
      });
      return false;
    }

    if (!selectedDate) {
      toast({
        title: "Date Required",
        description: "Please select a date for your appointment.",
        variant: "destructive"
      });
      return false;
    }

    if (!selectedTime) {
      toast({
        title: "Time Required",
        description: "Please select a time for your appointment.",
        variant: "destructive"
      });
      return false;
    }

    if (!formData.fullName || !formData.email) {
      toast({
        title: "Contact Information Required",
        description: "Please provide your name and email address.",
        variant: "destructive"
      });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      setSubmitting(true);

      const appointmentData = {
        serviceId: selectedService,
        date: format(selectedDate!, 'yyyy-MM-dd'),
        time: selectedTime,
        customer: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          message: formData.message
        }
      };

      const response = await fetch('/api/godaddy/appointments/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(appointmentData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to book appointment');
      }

      const result = await response.json();
      
      toast({
        title: "Appointment Booked Successfully!",
        description: `Your appointment has been confirmed. Confirmation details have been sent to ${formData.email}.`,
      });

      // Reset form
      setSelectedService('');
      setSelectedDate(undefined);
      setSelectedTime('');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        message: ''
      });

      onBookingSuccess?.();

    } catch (error) {
      console.error('Error booking appointment:', error);
      toast({
        title: "Booking Failed",
        description: error instanceof Error ? error.message : "Failed to book appointment. Please try again.",
        variant: "destructive"
      });
    } finally {
      setSubmitting(false);
    }
  };

  const selectedServiceData = services.find(s => s.id === selectedService);

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarIcon className="w-5 h-5 text-[#0848C8]" />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Service Selection */}
          <div className="space-y-2">
            <Label htmlFor="service">Select Service *</Label>
            <Select value={selectedService} onValueChange={setSelectedService}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a service" />
              </SelectTrigger>
              <SelectContent>
                {services.map((service) => (
                  <SelectItem key={service.id} value={service.id}>
                    <div className="flex flex-col">
                      <span className="font-medium">{service.name}</span>
                      <span className="text-sm text-gray-500">{service.duration} minutes</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedServiceData && (
              <p className="text-sm text-gray-600 mt-1">
                {selectedServiceData.description}
              </p>
            )}
          </div>

          {/* Date Selection */}
          <div className="space-y-2">
            <Label>Select Date *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {selectedDate ? format(selectedDate, 'PPP') : 'Pick a date'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date()}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Time Selection */}
          {selectedDate && availableTimes.length > 0 && (
            <div className="space-y-2">
              <Label>Select Time *</Label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {availableTimes.map((slot, index) => (
                  <Button
                    key={index}
                    type="button"
                    variant={selectedTime === slot.time ? "default" : "outline"}
                    disabled={!slot.available}
                    onClick={() => setSelectedTime(slot.time)}
                    className={`h-10 text-sm ${
                      !slot.available 
                        ? 'opacity-50 cursor-not-allowed' 
                        : selectedTime === slot.time 
                        ? 'bg-[#0848C8] text-white' 
                        : ''
                    }`}
                  >
                    {slot.time}
                  </Button>
                ))}
              </div>
              {availableTimes.filter(slot => slot.available).length === 0 && (
                <div className="flex items-center gap-2 text-amber-600 bg-amber-50 p-3 rounded-lg">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm">No available times for this date. Please select another date.</span>
                </div>
              )}
            </div>
          )}

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Contact Information</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="Enter your phone number"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="company">Company Name</Label>
                <Input
                  id="company"
                  value={formData.company}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                  placeholder="Enter your company name"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Additional Notes</Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => handleInputChange('message', e.target.value)}
                placeholder="Tell us about your needs or any special requirements..."
                rows={3}
              />
            </div>
          </div>

          {/* Appointment Summary */}
          {selectedServiceData && selectedDate && selectedTime && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-800 mb-2 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Appointment Summary
              </h4>
              <div className="space-y-1 text-sm text-blue-700">
                <p><strong>Service:</strong> {selectedServiceData.name}</p>
                <p><strong>Date:</strong> {format(selectedDate, 'PPP')}</p>
                <p><strong>Time:</strong> {selectedTime}</p>
                <p><strong>Duration:</strong> {selectedServiceData.duration} minutes</p>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full"
            disabled={submitting || !selectedService || !selectedDate || !selectedTime}
          >
            {submitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Booking Appointment...
              </>
            ) : (
              <>
                <Clock className="w-4 h-4 mr-2" />
                Book Appointment
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
