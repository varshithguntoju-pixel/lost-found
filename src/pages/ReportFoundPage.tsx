import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  PlusCircle,
  Upload,
  Eye,
  Sparkles,
  AlertCircle,
  ShieldCheck,
  MapPin,
  Clock,
  Building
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
            <PlusCircle className="w-5 h-5" />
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
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">

        <Card className="bg-[#131824] border-slate-800 space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Eye className="w-4 h-4 text-cyan-400" />
              <span>Found Item Specifications</span>
            </h3>
            <Badge variant="cyan" size="sm">Public Security Log</Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Left: Form Controls */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Item Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Blue Metal Water Bottle"
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as ItemCategory })}
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Visible Brand
                  </label>
                  <input
                    type="text"
                    value={formData.brand || ''}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    placeholder="e.g. Hydro Flask, Dell"
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Primary Color *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Secondary Colors
                  </label>
                  <input
                    type="text"
                    value={formData.secondaryColors}
                    onChange={(e) => setFormData({ ...formData, secondaryColors: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Holding Desk / Storage Location *
                </label>
                <input
                  type="text"
                  required
                  value={formData.holdingLocation}
                  onChange={(e) => setFormData({ ...formData, holdingLocation: e.target.value })}
                  placeholder="e.g. Library Lost & Found Desk - Desk 2B"
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            {/* Right: Photo Upload & Location */}
            <div className="space-y-4">
              <label className="block text-xs font-semibold text-slate-300">
                Found Item Photograph
              </label>

              <div className="relative group border-2 border-dashed border-slate-700 rounded-2xl p-4 text-center hover:border-cyan-500 transition-colors bg-slate-900/60">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Found item"
                    className="w-full h-48 object-cover rounded-xl border border-slate-800"
                  />
                ) : (
                  <div className="py-8 space-y-2">
                    <Upload className="w-8 h-8 text-slate-500 mx-auto" />
                    <p className="text-xs text-slate-400">Click to upload photo (Max 5MB)</p>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Found Location *
                  </label>
                  <select
                    value={formData.locationFound}
                    onChange={(e) => setFormData({ ...formData, locationFound: e.target.value as CampusLocation })}
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                  >
                    {locations.map((loc) => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Found Date & Time *
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={formData.dateFound}
                    onChange={(e) => setFormData({ ...formData, dateFound: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Public Notes / Description *
                </label>
                <textarea
                  required
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Notes for owner..."
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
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
            leftIcon={<Sparkles className="w-5 h-5 text-white" />}
            className="px-8 font-bold shadow-glow-cyan"
          >
            Submit Found Item & Trigger AI Matcher
          </Button>
        </div>

      </form>
    </div>
  );
};
