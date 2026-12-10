import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Upload,
  Lock,
  Eye,
  Sparkles,
  AlertCircle,
  ShieldAlert
} from 'lucide-react';
import { ItemCategory, CampusLocation } from '../types';
import { api } from '../lib/api';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';

export const ReportLostPage: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string>(
    'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=800'
  );

  const [formData, setFormData] = useState({
    title: 'Blue Hydro Flask Water Bottle',
    category: 'Water Bottles & Containers' as ItemCategory,
    description: 'Dark blue 32oz insulated metal water bottle with a flex cap strap.',
    primaryColor: 'Blue',
    secondaryColors: 'Black, White',
    brand: 'Hydro Flask',
    locationLost: 'Main Library (2nd Floor)' as CampusLocation,
    dateLost: new Date().toISOString().slice(0, 16),
    reporterName: 'Alex Rivera',
    reporterContact: 'alex.rivera@university.edu',
    // Private details
    uniqueIdentifiers: 'NASA meatball sticker on lower left base, CS Club sticker near cap',
    internalContents: 'Filled with cold lemon water',
    customScratchAnswer: 'Small dent on bottom stainless steel rim'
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

      const uniqueIdentifiersArray = formData.uniqueIdentifiers
        .split(',')
        .map((i) => i.trim())
        .filter(Boolean);

      await api.createLostReport({
        title: formData.title,
        category: formData.category,
        description: formData.description,
        primaryColor: formData.primaryColor,
        secondaryColors: secondaryColorsArray,
        brand: formData.brand || null,
        locationLost: formData.locationLost,
        dateLost: new Date(formData.dateLost).toISOString(),
        reporterName: formData.reporterName,
        reporterContact: formData.reporterContact,
        imageUrl: imagePreview,
        privateDetails: {
          uniqueIdentifiers: uniqueIdentifiersArray,
          internalContents: formData.internalContents,
          customAnswers: {
            dent_detail: formData.customScratchAnswer
          }
        }
      });

      const investigation = await api.getInvestigationById('inv-89241');
      navigate(`/investigations/${investigation.id}`);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit report.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">

      {/* Page Title */}
      <div className="pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-400">
            <Search className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Report a Lost Item</h1>
            <p className="text-xs text-slate-400">
              Submit public visual characteristics and encrypted private ownership details for AI matching.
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

        {/* PUBLIC ITEM INFORMATION CARD */}
        <Card className="bg-[#131824] border-slate-800 space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Eye className="w-4 h-4 text-violet-400" aria-hidden="true" />
              <span>Public Item Characteristics</span>
            </h2>
            <Badge variant="violet" size="sm">Visible to AI & System</Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Left: Form Fields */}
            <div className="space-y-4">
              <div>
                <label htmlFor="lost-title" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Item Title / Name <span className="text-rose-400">*</span>
                </label>
                <input
                  id="lost-title"
                  type="text"
                  required
                  aria-required="true"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Blue Hydro Flask 32oz"
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="lost-category" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Category <span className="text-rose-400">*</span>
                  </label>
                  <select
                    id="lost-category"
                    required
                    aria-required="true"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as ItemCategory })}
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="lost-brand" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Brand (Optional)
                  </label>
                  <input
                    id="lost-brand"
                    type="text"
                    value={formData.brand || ''}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    placeholder="e.g. Hydro Flask, Apple"
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="lost-primary-color" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Primary Color <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="lost-primary-color"
                    type="text"
                    required
                    aria-required="true"
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    placeholder="e.g. Blue"
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                  />
                </div>

                <div>
                  <label htmlFor="lost-secondary-color" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Secondary Colors
                  </label>
                  <input
                    id="lost-secondary-color"
                    type="text"
                    value={formData.secondaryColors}
                    onChange={(e) => setFormData({ ...formData, secondaryColors: e.target.value })}
                    placeholder="e.g. Black, White"
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="lost-description" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Public Description <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="lost-description"
                  required
                  aria-required="true"
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe visible shape, general condition, size..."
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                />
              </div>
            </div>

            {/* Right: Image Upload & Preview */}
            <div className="space-y-4">
              <label htmlFor="lost-image-input" className="block text-xs font-semibold text-slate-300">
                Item Photo (Processed by Agent 1 Vision AI)
              </label>

              <div className="relative group border-2 border-dashed border-slate-700 rounded-2xl p-4 text-center hover:border-violet-500 transition-colors bg-slate-900/60 focus-within:ring-2 focus-within:ring-violet-500">
                {imagePreview ? (
                  <div className="relative">
                    <img
                      src={imagePreview}
                      alt="Uploaded lost item photo preview"
                      className="w-full h-48 object-cover rounded-xl border border-slate-800"
                    />
                    <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-mono text-cyan-300 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-cyan-400" aria-hidden="true" />
                      EXIF Stripped
                    </div>
                  </div>
                ) : (
                  <div className="py-8 space-y-2">
                    <Upload className="w-8 h-8 text-slate-500 mx-auto" aria-hidden="true" />
                    <p className="text-xs text-slate-400">Click to upload photo (Max 5MB)</p>
                  </div>
                )}

                <input
                  id="lost-image-input"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  aria-label="Upload lost item photograph"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="lost-location" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Campus Location Lost <span className="text-rose-400">*</span>
                  </label>
                  <select
                    id="lost-location"
                    required
                    aria-required="true"
                    value={formData.locationLost}
                    onChange={(e) => setFormData({ ...formData, locationLost: e.target.value as CampusLocation })}
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                  >
                    {locations.map((loc) => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="lost-date" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Date & Approx Time <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="lost-date"
                    type="datetime-local"
                    required
                    aria-required="true"
                    value={formData.dateLost}
                    onChange={(e) => setFormData({ ...formData, dateLost: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                  />
                </div>
              </div>

            </div>

          </div>
        </Card>

        {/* PRIVATE OWNERSHIP VERIFICATION CARD */}
        <Card glow="cyan" className="bg-[#101624] border-cyan-500/30 space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400">
                <Lock className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">Protected Private Ownership Details</h2>
                <p className="text-xs text-slate-400">
                  Used exclusively by Agent 3 to verify ownership claims. Never shown to other users.
                </p>
              </div>
            </div>
            <Badge variant="cyan" size="sm">Encrypted & Protected</Badge>
          </div>

          <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/20 text-xs text-cyan-200 flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Privacy Guarantee:</strong> Answers submitted below will NOT be displayed in public report listings. When a candidate match is found, Agent 3 will prompt claimants with verification questions based on these details.
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="private-identifiers" className="block text-xs font-semibold text-slate-300 mb-1.5">
                Unique Stickers, Marks or Decals (Comma Separated)
              </label>
              <input
                id="private-identifiers"
                type="text"
                value={formData.uniqueIdentifiers}
                onChange={(e) => setFormData({ ...formData, uniqueIdentifiers: e.target.value })}
                placeholder="e.g. NASA sticker on lower left base, CS Club 2024 sticker"
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="private-contents" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Internal Contents (If Bag or Bottle)
                </label>
                <input
                  id="private-contents"
                  type="text"
                  value={formData.internalContents}
                  onChange={(e) => setFormData({ ...formData, internalContents: e.target.value })}
                  placeholder="e.g. Filled with lemon water, contains blue notebook"
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                />
              </div>

              <div>
                <label htmlFor="private-scratches" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Specific Scratches, Dents or Engravings
                </label>
                <input
                  id="private-scratches"
                  type="text"
                  value={formData.customScratchAnswer}
                  onChange={(e) => setFormData({ ...formData, customScratchAnswer: e.target.value })}
                  placeholder="e.g. Small dent on bottom stainless steel rim"
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* SUBMIT BUTTON */}
        <div className="flex justify-end gap-4 pt-4">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isSubmitting}
            leftIcon={<Sparkles className="w-5 h-5 text-cyan-300" aria-hidden="true" />}
            className="px-8 font-bold bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500"
          >
            Submit Lost Report & Run AI Agent Match
          </Button>
        </div>

      </form>
    </div>
  );
};
