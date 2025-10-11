import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, Info, Image, Users, AlertCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { EventCategory } from '@/types/event';
import { z } from 'zod';
import { useForm } from 'react-hook-form';

interface EventFormData {
  title: string;
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  locationType: 'physical' | 'virtual' | 'hybrid';
  locationDetails: string;
  locationLink?: string;
  category: EventCategory;
  department?: string;
  capacity?: number;
  rsvpDeadline?: string;
  coverImage?: FileList;
}

// Categories with nice labels
const categories: { value: EventCategory; label: string }[] = [
  { value: 'career_fair', label: 'Career Fair' },
  { value: 'workshop', label: 'Workshop' },
  { value: 'lecture', label: 'Lecture' },
  { value: 'cultural', label: 'Cultural Event' },
  { value: 'networking', label: 'Networking' },
  { value: 'sports', label: 'Sports' },
  { value: 'academic', label: 'Academic' },
  { value: 'other', label: 'Other' }
];

// Department list
const departments = [
  'Computer Science',
  'Engineering',
  'Business',
  'Arts & Humanities',
  'Social Sciences',
  'Medicine',
  'Law',
  'Career Services',
  'Student Affairs',
  'Alumni Relations'
];

const CreateEventPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [coverImagePreview, setCoverImagePreview] = useState<string | null>(null);
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors }, 
    watch,
    setValue
  } = useForm<EventFormData>();
  
  const locationType = watch('locationType');
  
  // Get today's date in YYYY-MM-DD format for min date
  const today = new Date().toISOString().split('T')[0];
  
  // Handle image upload preview
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCoverImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setCoverImagePreview(null);
    }
  };

  const onSubmit = async (data: EventFormData) => {
    setIsSubmitting(true);
    
    try {
      // In a real app, this would be an API call
      console.log('Creating event:', data);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Navigate to events page after successful creation
      navigate('/events');
    } catch (error) {
      console.error('Failed to create event:', error);
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Create New Event</h1>
        <p className="text-secondary-600">
          Fill out the form below to create a new campus event
        </p>
      </div>
      
      <div className="bg-white rounded-lg shadow-card">
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Form header */}
          <div className="border-b border-secondary-200 p-6">
            <h2 className="text-xl font-semibold">Event Details</h2>
            <p className="text-secondary-600 text-sm mt-1">
              Provide the essential information about your event
            </p>
          </div>
          
          {/* Form content */}
          <div className="p-6 space-y-6">
            {/* Basic Information */}
            <section>
              <h3 className="text-lg font-medium mb-4">Basic Information</h3>
              
              {/* Title */}
              <div className="mb-4">
                <label htmlFor="title" className="form-label required">
                  Event Title
                </label>
                <input
                  id="title"
                  type="text"
                  className={`form-input ${errors.title ? 'border-red-500' : ''}`}
                  placeholder="e.g., Annual Tech Career Fair"
                  {...register('title', { required: 'Event title is required' })}
                />
                {errors.title && (
                  <p className="form-error">{errors.title.message}</p>
                )}
              </div>
              
              {/* Description */}
              <div className="mb-4">
                <label htmlFor="description" className="form-label required">
                  Event Description
                </label>
                <textarea
                  id="description"
                  rows={5}
                  className={`form-input ${errors.description ? 'border-red-500' : ''}`}
                  placeholder="Provide a detailed description of the event..."
                  {...register('description', { required: 'Event description is required' })}
                ></textarea>
                {errors.description && (
                  <p className="form-error">{errors.description.message}</p>
                )}
                <p className="mt-1 text-xs text-secondary-500">
                  Include important details like what attendees should bring, what they will learn, etc.
                </p>
              </div>
              
              {/* Category */}
              <div className="mb-4">
                <label htmlFor="category" className="form-label required">
                  Category
                </label>
                <select
                  id="category"
                  className={`form-input ${errors.category ? 'border-red-500' : ''}`}
                  {...register('category', { required: 'Please select a category' })}
                >
                  <option value="">Select category</option>
                  {categories.map(category => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="form-error">{errors.category.message}</p>
                )}
              </div>
              
              {/* Department */}
              <div>
                <label htmlFor="department" className="form-label">
                  Department (optional)
                </label>
                <select
                  id="department"
                  className="form-input"
                  {...register('department')}
                >
                  <option value="">Select department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-xs text-secondary-500">
                  Select the department hosting or most relevant to this event
                </p>
              </div>
            </section>
            
            {/* Date and Time */}
            <section className="pt-6 border-t border-secondary-100">
              <h3 className="text-lg font-medium mb-4 flex items-center">
                <Calendar size={18} className="mr-2 text-primary-600" />
                Date and Time
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {/* Date */}
                <div>
                  <label htmlFor="date" className="form-label required">
                    Event Date
                  </label>
                  <input
                    id="date"
                    type="date"
                    min={today}
                    className={`form-input ${errors.date ? 'border-red-500' : ''}`}
                    {...register('date', { required: 'Event date is required' })}
                  />
                  {errors.date && (
                    <p className="form-error">{errors.date.message}</p>
                  )}
                </div>
                
                {/* RSVP Deadline */}
                <div>
                  <label htmlFor="rsvpDeadline" className="form-label">
                    RSVP Deadline (optional)
                  </label>
                  <input
                    id="rsvpDeadline"
                    type="date"
                    min={today}
                    className="form-input"
                    {...register('rsvpDeadline')}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Start Time */}
                <div>
                  <label htmlFor="startTime" className="form-label required">
                    Start Time
                  </label>
                  <input
                    id="startTime"
                    type="time"
                    className={`form-input ${errors.startTime ? 'border-red-500' : ''}`}
                    {...register('startTime', { required: 'Start time is required' })}
                  />
                  {errors.startTime && (
                    <p className="form-error">{errors.startTime.message}</p>
                  )}
                </div>
                
                {/* End Time */}
                <div>
                  <label htmlFor="endTime" className="form-label required">
                    End Time
                  </label>
                  <input
                    id="endTime"
                    type="time"
                    className={`form-input ${errors.endTime ? 'border-red-500' : ''}`}
                    {...register('endTime', { required: 'End time is required' })}
                  />
                  {errors.endTime && (
                    <p className="form-error">{errors.endTime.message}</p>
                  )}
                </div>
              </div>
            </section>
            
            {/* Location */}
            <section className="pt-6 border-t border-secondary-100">
              <h3 className="text-lg font-medium mb-4 flex items-center">
                <MapPin size={18} className="mr-2 text-primary-600" />
                Location
              </h3>
              
              {/* Location Type */}
              <div className="mb-4">
                <label className="form-label required">
                  Location Type
                </label>
                <div className="flex flex-wrap gap-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="physical"
                      className="mr-2"
                      {...register('locationType', { required: 'Location type is required' })}
                    />
                    <span>Physical Location</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="virtual"
                      className="mr-2"
                      {...register('locationType', { required: 'Location type is required' })}
                    />
                    <span>Virtual Event</span>
                  </label>
                  
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="hybrid"
                      className="mr-2"
                      {...register('locationType', { required: 'Location type is required' })}
                    />
                    <span>Hybrid (Both)</span>
                  </label>
                </div>
                {errors.locationType && (
                  <p className="form-error mt-2">{errors.locationType.message}</p>
                )}
              </div>
              
              {/* Physical Location */}
              {(locationType === 'physical' || locationType === 'hybrid') && (
                <div className="mb-4">
                  <label htmlFor="locationDetails" className="form-label required">
                    Location Details
                  </label>
                  <input
                    id="locationDetails"
                    type="text"
                    className={`form-input ${errors.locationDetails ? 'border-red-500' : ''}`}
                    placeholder="e.g., Student Union, Grand Ballroom"
                    {...register('locationDetails', { 
                      required: locationType === 'physical' || locationType === 'hybrid' ? 'Location details are required' : false
                    })}
                  />
                  {errors.locationDetails && (
                    <p className="form-error">{errors.locationDetails.message}</p>
                  )}
                </div>
              )}
              
              {/* Virtual Location */}
              {(locationType === 'virtual' || locationType === 'hybrid') && (
                <div>
                  <label htmlFor="locationLink" className="form-label required">
                    Virtual Meeting Link
                  </label>
                  <input
                    id="locationLink"
                    type="text"
                    className={`form-input ${errors.locationLink ? 'border-red-500' : ''}`}
                    placeholder="e.g., https://zoom.us/j/123456789"
                    {...register('locationLink', { 
                      required: locationType === 'virtual' || locationType === 'hybrid' ? 'Virtual meeting link is required' : false,
                      pattern: {
                        value: /^https?:\/\/.+/i,
                        message: 'Please enter a valid URL starting with http:// or https://'
                      }
                    })}
                  />
                  {errors.locationLink && (
                    <p className="form-error">{errors.locationLink.message}</p>
                  )}
                </div>
              )}
            </section>
            
            {/* Additional Details */}
            <section className="pt-6 border-t border-secondary-100">
              <h3 className="text-lg font-medium mb-4 flex items-center">
                <Info size={18} className="mr-2 text-primary-600" />
                Additional Details
              </h3>
              
              {/* Capacity */}
              <div className="mb-4">
                <label htmlFor="capacity" className="form-label">
                  Event Capacity (optional)
                </label>
                <input
                  id="capacity"
                  type="number"
                  min="1"
                  className="form-input"
                  placeholder="e.g., 100"
                  {...register('capacity', {
                    valueAsNumber: true,
                    min: {
                      value: 1,
                      message: 'Capacity must be at least 1'
                    }
                  })}
                />
                {errors.capacity && (
                  <p className="form-error">{errors.capacity.message}</p>
                )}
                <p className="mt-1 text-xs text-secondary-500">
                  Leave blank if there's no limit
                </p>
              </div>
              
              {/* Cover Image */}
              <div>
                <label htmlFor="coverImage" className="form-label">
                  Cover Image (optional)
                </label>
                <div className={`border-2 border-dashed rounded-lg p-4 text-center ${coverImagePreview ? 'border-primary-300' : 'border-secondary-300'}`}>
                  {coverImagePreview ? (
                    <div className="relative">
                      <img
                        src={coverImagePreview}
                        alt="Cover preview"
                        className="max-h-48 mx-auto rounded-md"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setCoverImagePreview(null);
                          setValue('coverImage', undefined);
                        }}
                        className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md"
                      >
                        <X size={16} className="text-secondary-700" />
                      </button>
                    </div>
                  ) : (
                    <div className="py-6">
                      <Image size={36} className="mx-auto text-secondary-400 mb-2" />
                      <p className="text-secondary-600">
                        Drag and drop an image, or <span className="text-primary-600">browse</span>
                      </p>
                      <p className="text-xs text-secondary-500 mt-1">
                        Recommended size: 1200 x 630 pixels
                      </p>
                    </div>
                  )}
                  <input
                    id="coverImage"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    {...register('coverImage')}
                    onChange={handleImageChange}
                  />
                </div>
              </div>
            </section>
          </div>
          
          {/* Form actions */}
          <div className="border-t border-secondary-200 p-6 flex justify-end space-x-4 bg-secondary-50">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate('/events')}
            >
              Cancel
            </button>
            
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="flex items-center">
                  <span className="w-4 h-4 border-2 border-white rounded-full border-t-transparent animate-spin mr-2"></span>
                  Creating Event...
                </span>
              ) : (
                'Create Event'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default React.memo(CreateEventPage);