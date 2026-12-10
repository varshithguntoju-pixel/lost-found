import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  PlusCircle,
  Upload,
  Eye,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { ItemCategory, CampusLocation } from '../types';
import { api } from '../lib/api';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';

export const ReportFoundPage: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string>(
    'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=800'
  );

  const [formData, setFormData] = useState({
    title: 'Blue Metal Water Bottle with Decals',
    category: 'Water Bottles & Containers' as ItemCategory,
    description: 'Found a dark blue insulated flask with stickers on desk #14 in silent study area.',
    primaryColor: 'Blue',
    secondaryColors: 'Black, White, Red',
    brand: 'Hydro Flask',
    locationFound: 'Main Library (2nd Floor)' as CampusLocation,
    dateFound: new Date().toISOString().slice(0, 16),
    finderName: 'Campus Library Staff',
    holdingLocation: 'Library Lost & Found Desk - Desk 2B'
  });

  const categories: ItemCategory[] = [
    'Electronics',
    'Water Bottles & Containers',
    'Keys & Keychains',
    'Bags & Backpacks',
    'Clothing & Apparel',
    'Eyewear',
    'Books & Stationary',
    'Audio Equipment',
    'Other'
  ];

  const locations: CampusLocation[] = [
    'Main Library (2nd Floor)',
    'Student Union Center',
    'Science & Tech Building',
    'Engineering Quad',
    'Campus Cafeteria',
    'Athletic Complex & Gym',
    'Lecture Hall A',
    'West Dormitory Complex',
    'North Parking Garage',
    'Unknown / Other'
  ];

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrorMsg('File size exceeds 5MB limit.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const secondaryColorsArray = formData.secondaryColors
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean);

      await api.createFoundReport({
        title: formData.title,
        category: formData.category,
        description: formData.description,
        primaryColor: formData.primaryColor,
        secondaryColors: secondaryColorsArray,
        brand: formData.brand || null,
        locationFound: formData.locationFound,
        dateFound: new Date(formData.dateFound).toISOString(),
        finderName: formData.finderName,
        holdingLocation: formData.holdingLocation,
        imageUrl: imagePreview
      });

      const investigation = await api.getInvestigationById('inv-89241');
      navigate(`/investigations/${investigation.id}`);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit found report.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">

      {/* Page Title */}
      <div className="pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-cyan-600/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <PlusCircle className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Report a Found Item</h1>
            <p className="text-xs text-slate-400">
              Log an item turned in at campus security or found on university grounds.
            </p>
          </div>
        </div>
      </div>

      {errorMsg && (
        <div role="alert" aria-live="assertive" className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2">
          <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">

        <Card className="bg-[#131824] border-slate-800 space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Eye className="w-4 h-4 text-cyan-400" aria-hidden="true" />
              <span>Found Item Specifications</span>
            </h2>
            <Badge variant="cyan" size="sm">Public Security Log</Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Left: Form Controls */}
            <div className="space-y-4">
              <div>
                <label htmlFor="found-title" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Item Title <span className="text-rose-400">*</span>
                </label>
                <input
                  id="found-title"
                  type="text"
                  required
                  aria-required="true"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Blue Metal Water Bottle"
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="found-category" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Category <span className="text-rose-400">*</span>
                  </label>
                  <select
                    id="found-category"
                    required
                    aria-required="true"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as ItemCategory })}
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="found-brand" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Visible Brand
                  </label>
                  <input
                    id="found-brand"
                    type="text"
                    value={formData.brand || ''}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    placeholder="e.g. Hydro Flask, Dell"
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="found-primary-color" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Primary Color <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="found-primary-color"
                    type="text"
                    required
                    aria-required="true"
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                  />
                </div>

                <div>
                  <label htmlFor="found-secondary-color" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Secondary Colors
                  </label>
                  <input
                    id="found-secondary-color"
                    type="text"
                    value={formData.secondaryColors}
                    onChange={(e) => setFormData({ ...formData, secondaryColors: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="found-holding-location" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Holding Desk / Storage Location <span className="text-rose-400">*</span>
                </label>
                <input
                  id="found-holding-location"
                  type="text"
                  required
                  aria-required="true"
                  value={formData.holdingLocation}
                  onChange={(e) => setFormData({ ...formData, holdingLocation: e.target.value })}
                  placeholder="e.g. Library Lost & Found Desk - Desk 2B"
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                />
              </div>
            </div>

            {/* Right: Photo Upload & Location */}
            <div className="space-y-4">
              <label htmlFor="found-image-input" className="block text-xs font-semibold text-slate-300">
                Found Item Photograph
              </label>

              <div className="relative group border-2 border-dashed border-slate-700 rounded-2xl p-4 text-center hover:border-cyan-500 transition-colors bg-slate-900/60 focus-within:ring-2 focus-within:ring-cyan-500">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Found item photograph preview"
                    className="w-full h-48 object-cover rounded-xl border border-slate-800"
                  />
                ) : (
                  <div className="py-8 space-y-2">
                    <Upload className="w-8 h-8 text-slate-500 mx-auto" aria-hidden="true" />
                    <p className="text-xs text-slate-400">Click to upload photo (Max 5MB)</p>
                  </div>
                )}
                <input
                  id="found-image-input"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  aria-label="Upload found item photograph"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="found-location" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Found Location <span className="text-rose-400">*</span>
                  </label>
                  <select
                    id="found-location"
                    required
                    aria-required="true"
                    value={formData.locationFound}
                    onChange={(e) => setFormData({ ...formData, locationFound: e.target.value as CampusLocation })}
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                  >
                    {locations.map((loc) => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="found-date" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Found Date & Time <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="found-date"
                    type="datetime-local"
                    required
                    aria-required="true"
                    value={formData.dateFound}
                    onChange={(e) => setFormData({ ...formData, dateFound: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="found-description" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Public Notes / Description <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="found-description"
                  required
                  aria-required="true"
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Notes for owner..."
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                />
              </div>

            </div>

          </div>
        </Card>

        {/* SUBMIT BUTTON */}
        <div className="flex justify-end gap-4 pt-4">
          <Button
            type="submit"
            variant="cyan"
            size="lg"
            isLoading={isSubmitting}
            leftIcon={<Sparkles className="w-5 h-5 text-white" aria-hidden="true" />}
            className="px-8 font-bold shadow-glow-cyan"
          >
            Submit Found Item & Trigger AI Matcher
          </Button>
        </div>

      </form>
    </div>
  );
};
