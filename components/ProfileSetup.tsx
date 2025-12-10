import React, { useState } from 'react';
import { Camera, User, Mail, Phone, Book, ArrowRight } from 'lucide-react';
import { UserProfile, EducationLevel } from '../types';

interface ProfileSetupProps {
  existingProfile?: UserProfile | null;
  onComplete: (profile: UserProfile) => void;
  isEditing?: boolean;
  onCancel?: () => void;
}

export const ProfileSetup: React.FC<ProfileSetupProps> = ({ 
  existingProfile, 
  onComplete, 
  isEditing = false,
  onCancel
}) => {
  const [formData, setFormData] = useState<UserProfile>({
    name: existingProfile?.name || '',
    email: existingProfile?.email || '',
    age: existingProfile?.age || '',
    education: existingProfile?.education || 'SSC',
    phoneNumber: existingProfile?.phoneNumber || '',
    avatarUrl: existingProfile?.avatarUrl || '',
  });

  const [error, setError] = useState('');

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 500000) { // 500kb limit
        setError("Image size too large. Please use a smaller image.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, avatarUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.age || !formData.phoneNumber) {
      setError("Please fill in all required fields.");
      return;
    }
    onComplete(formData);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col p-6 animate-fade-in">
      <div className="mb-6 text-center pt-8">
        <h1 className="text-2xl font-extrabold text-slate-800">
          {isEditing ? 'Edit Profile' : 'Student Registration'}
        </h1>
        <p className="text-slate-500 text-sm">
          {isEditing ? 'Update your details below' : 'Please complete your student profile to continue.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto w-full pb-20">
        
        {/* Profile Picture Upload */}
        <div className="flex justify-center mb-6">
          <div className="relative group">
            <div className="w-28 h-28 rounded-full bg-slate-200 border-4 border-white shadow-lg overflow-hidden flex items-center justify-center">
              {formData.avatarUrl ? (
                <img src={formData.avatarUrl} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <User className="w-12 h-12 text-slate-400" />
              )}
            </div>
            <label className="absolute bottom-0 right-0 bg-indigo-600 text-white p-2 rounded-full shadow-md cursor-pointer hover:bg-indigo-700 transition-colors">
              <Camera className="w-4 h-4" />
              <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
            </label>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Full Name</label>
            <div className="flex items-center">
              <User className="w-5 h-5 text-slate-400 mr-3" />
              <input 
                type="text" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full outline-none text-slate-800 font-semibold bg-transparent"
                placeholder="John Doe"
              />
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Email</label>
            <div className="flex items-center">
              <Mail className="w-5 h-5 text-slate-400 mr-3" />
              <input 
                type="email" 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                className="w-full outline-none text-slate-800 font-semibold bg-transparent"
                placeholder="student@example.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Age</label>
              <input 
                type="number" 
                value={formData.age}
                onChange={e => setFormData({...formData, age: e.target.value})}
                className="w-full outline-none text-slate-800 font-semibold bg-transparent"
                placeholder="20"
              />
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Phone</label>
              <div className="flex items-center">
                 <Phone className="w-4 h-4 text-slate-400 mr-2" />
                 <input 
                  type="tel" 
                  value={formData.phoneNumber}
                  onChange={e => setFormData({...formData, phoneNumber: e.target.value})}
                  className="w-full outline-none text-slate-800 font-semibold bg-transparent text-sm"
                  placeholder="017..."
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Education Level</label>
            <div className="flex items-center">
              <Book className="w-5 h-5 text-slate-400 mr-3" />
              <select 
                value={formData.education}
                onChange={e => setFormData({...formData, education: e.target.value as EducationLevel})}
                className="w-full outline-none text-slate-800 font-semibold bg-transparent"
              >
                <option value="SSC">SSC</option>
                <option value="HSC">HSC</option>
                <option value="Undergraduate">Undergraduate</option>
                <option value="Graduate">Graduate</option>
              </select>
            </div>
          </div>
        </div>

        {error && <p className="text-red-500 text-sm text-center font-bold">{error}</p>}

        <div className="pt-4 flex gap-3">
          {isEditing && onCancel && (
             <button
               type="button"
               onClick={onCancel}
               className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold transition-colors hover:bg-slate-200"
             >
               Cancel
             </button>
          )}
          <button
            type="submit"
            className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex justify-center items-center"
          >
            {isEditing ? 'Save Changes' : 'Create Profile'}
            {!isEditing && <ArrowRight className="w-5 h-5 ml-2" />}
          </button>
        </div>
      </form>
    </div>
  );
};