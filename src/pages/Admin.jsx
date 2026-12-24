import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Images,
  MessageSquare,
  Settings,
  Plus,
  Trash2,
  Pencil,
  Upload,
  FolderPlus,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { apiRequest, fileToDataUrl } from '../utils/api';
import { useStore } from '../context/StoreContext';
import { resolveImage } from '../data/images';
import { GALLERY_CATEGORIES } from '../data/gallery';
import { useSEO } from '../hooks/useSEO';

const TABS = [
  { id: 'products', label: 'Products', icon: Package },
  { id: 'categories', label: 'Categories', icon: FolderPlus },
  { id: 'gallery', label: 'Gallery', icon: Images },
  { id: 'enquiries', label: 'Enquiries', icon: MessageSquare },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Admin() {
  const { refreshStore } = useStore();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('products');
  const [notice, setNotice] = useState({ type: '', text: '' });

  // Admin data
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [settingsForm, setSettingsForm] = useState(null);

  // Forms
  const emptyProduct = {
    id: '',
    name: '',
    category: 'wallpapers',
    shortDescription: '',
    description: '',
    highlightsText: '',
    featured: false,
    images: [],
  };
  const [productForm, setProductForm] = useState(emptyProduct);
  const [newCategory, setNewCategory] = useState({ name: '', description: '' });
  const [galleryForm, setGalleryForm] = useState({
    title: '',
    category: 'Living Room',
    location: 'Dwarka, New Delhi',
    type: 'completed',
    description: '',
    image: '',
  });
  const [uploading, setUploading] = useState(false);

  useSEO({
    title: 'Admin Dashboard',
    description: 'Management portal for Shree Shiv Shakti.',
    canonicalPath: '/admin',
  });

  const showNotice = (type, text) => {
    setNotice({ type, text });
    setTimeout(() => setNotice({ type: '', text: '' }), 4500);
  };

  const loadAdminData = async () => {
    try {
      const [p, c, g, e, s] = await Promise.all([
        apiRequest('/api/admin/products'),
        apiRequest('/api/admin/categories'),
        apiRequest('/api/admin/gallery'),
        apiRequest('/api/admin/enquiries'),
        apiRequest('/api/admin/settings'),
      ]);
      setProducts(p);
      setCategories(c);
      setGallery(g);
      setEnquiries(e);
      setSettingsForm(s);
    } catch (err) {
      showNotice(
        'error',
        err.message === 'Failed to fetch'
          ? 'Backend API is not running. Start it with "npm run server" or "npm run dev:all".'
          : err.message || 'Unable to load admin records.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleImageUpload = async (file, prefix = 'product') => {
    if (!file) return '';
    setUploading(true);
    try {
      const dataUrl = await fileToDataUrl(file);
      const res = await apiRequest('/api/admin/upload', {
        method: 'POST',
        body: { dataUrl, prefix },
      });
      return res.url;
    } catch (err) {
      showNotice('error', err.message || 'Image upload failed.');
      return '';
    } finally {
      setUploading(false);
    }
  };

  // Product Actions
  const saveProduct = async (e) => {
    e.preventDefault();
    const payload = {
      name: productForm.name,
      category: productForm.category,
      shortDescription: productForm.shortDescription,
      description: productForm.description,
      featured: productForm.featured,
      images: productForm.images,
      highlights: productForm.highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    try {
      if (productForm.id) {
        await apiRequest(`/api/admin/products/${productForm.id}`, {
          method: 'PUT',
          body: payload,
        });
        showNotice('success', 'Product updated.');
      } else {
        await apiRequest('/api/admin/products', {
          method: 'POST',
          body: payload,
        });
        showNotice('success', 'Product added to catalogue.');
      }
      setProductForm(emptyProduct);
      await loadAdminData();
      refreshStore();
    } catch (err) {
      showNotice('error', err.message);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await apiRequest(`/api/admin/products/${id}`, { method: 'DELETE' });
      showNotice('success', 'Product removed.');
      await loadAdminData();
      refreshStore();
    } catch (err) {
      showNotice('error', err.message);
    }
  };

  // Category Actions
  const addCategory = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/categories', {
        method: 'POST',
        body: newCategory,
      });
      setNewCategory({ name: '', description: '' });
      showNotice('success', 'Category created.');
      await loadAdminData();
      refreshStore();
    } catch (err) {
      showNotice('error', err.message);
    }
  };

  const removeCategory = async (id) => {
    if (!window.confirm('Remove this category?')) return;
    try {
      await apiRequest(`/api/admin/categories/${id}`, { method: 'DELETE' });
      showNotice('success', 'Category deleted.');
      await loadAdminData();
      refreshStore();
    } catch (err) {
      showNotice('error', err.message);
    }
  };

  // Gallery Actions
  const addGalleryItem = async (e) => {
    e.preventDefault();
    if (!galleryForm.image) {
      showNotice('error', 'Please upload an image first.');
      return;
    }
    try {
      await apiRequest('/api/admin/gallery', {
        method: 'POST',
        body: galleryForm,
      });
      setGalleryForm({
        title: '',
        category: 'Living Room',
        location: 'Dwarka, New Delhi',
        type: 'completed',
        description: '',
        image: '',
      });
      showNotice('success', 'Gallery image published.');
      await loadAdminData();
      refreshStore();
    } catch (err) {
      showNotice('error', err.message);
    }
  };

  const deleteGalleryItem = async (id) => {
    if (!window.confirm('Delete this gallery image?')) return;
    try {
      await apiRequest(`/api/admin/gallery/${id}`, { method: 'DELETE' });
      showNotice('success', 'Gallery image deleted.');
      await loadAdminData();
      refreshStore();
    } catch (err) {
      showNotice('error', err.message);
    }
  };

  // Enquiry Actions
  const updateEnquiryStatus = async (id, status) => {
    try {
      await apiRequest(`/api/admin/enquiries/${id}`, {
        method: 'PATCH',
        body: { status },
      });
      await loadAdminData();
      showNotice('success', `Enquiry marked as ${status}.`);
    } catch (err) {
      showNotice('error', err.message);
    }
  };

  const deleteEnquiry = async (id) => {
    if (!window.confirm('Delete this enquiry?')) return;
    try {
      await apiRequest(`/api/admin/enquiries/${id}`, { method: 'DELETE' });
      await loadAdminData();
      showNotice('success', 'Enquiry removed.');
    } catch (err) {
      showNotice('error', err.message);
    }
  };

  // Settings Action
  const saveSettings = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/api/admin/settings', {
        method: 'PUT',
        body: settingsForm,
      });
      showNotice('success', 'Website settings updated.');
      refreshStore();
    } catch (err) {
      showNotice('error', err.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center bg-ivory">
        <p className="text-sm text-ink/70">Loading admin dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 bg-ivory/60">
      <div className="container-luxury">
        {/* Top Bar */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-sand pb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Management Portal
            </p>
            <h1 className="font-display text-4xl font-medium text-charcoal">
              Shree Shiv Shakti Admin
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="btn-outline-gold !py-2 !px-4 !text-xs uppercase tracking-wider">
              View Website
            </Link>
          </div>
        </div>

        {/* Toast */}
        {notice.text && (
          <div
            className={`mb-6 flex items-center gap-2.5 rounded-sm border px-4 py-3 text-sm ${
              notice.type === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-red-200 bg-red-50 text-red-900'
            }`}
          >
            {notice.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-700" />
            ) : (
              <AlertCircle className="h-4 w-4 text-red-700" />
            )}
            <span>{notice.text}</span>
          </div>
        )}

        {/* Stats Row */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: 'Custom Products', value: products.length },
            { label: 'Categories', value: categories.length },
            { label: 'Uploaded Gallery Photos', value: gallery.length },
            { label: 'Customer Enquiries', value: enquiries.length },
          ].map((stat) => (
            <div key={stat.label} className="rounded-sm border border-sand bg-white p-5">
              <p className="text-xs uppercase tracking-wider text-ink/60">{stat.label}</p>
              <p className="mt-1 font-display text-3xl font-semibold text-charcoal">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {TABS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-sm border px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  activeTab === t.id
                    ? 'border-gold bg-charcoal text-gold-light'
                    : 'border-sand bg-white text-charcoal hover:border-gold'
                }`}
              >
                <Icon className="h-4 w-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form onSubmit={saveProduct} className="lg:col-span-5 rounded-sm border border-sand bg-white p-6 space-y-4 h-fit">
              <h2 className="font-display text-2xl font-medium text-charcoal">
                {productForm.id ? 'Edit Product' : 'Add New Product'}
              </h2>
              <input
                type="text"
                required
                placeholder="Product Name"
                value={productForm.name}
                onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
              <select
                value={productForm.category}
                onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.slug}>{c.name}</option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Short Description"
                value={productForm.shortDescription}
                onChange={(e) => setProductForm({ ...productForm, shortDescription: e.target.value })}
                className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
              <textarea
                rows={3}
                placeholder="Full Description"
                value={productForm.description}
                onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
              <textarea
                rows={3}
                placeholder="Highlights (one per line)"
                value={productForm.highlightsText}
                onChange={(e) => setProductForm({ ...productForm, highlightsText: e.target.value })}
                className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
              <label className="flex items-center gap-2 text-sm text-charcoal">
                <input
                  type="checkbox"
                  checked={productForm.featured}
                  onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                />
                Mark as Featured on Homepage
              </label>

              {/* Upload Multiple Product Photos */}
              <div className="space-y-2">
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-sm border border-dashed border-gold px-4 py-2.5 text-xs font-medium text-charcoal hover:bg-ivory">
                  <Upload className="h-4 w-4 text-gold-dark" />
                  <span>{uploading ? 'Uploading...' : 'Upload Product Photo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const url = await handleImageUpload(e.target.files?.[0], 'product');
                      if (url) {
                        setProductForm((prev) => ({ ...prev, images: [...prev.images, url] }));
                      }
                    }}
                  />
                </label>
                {productForm.images.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {productForm.images.map((img, i) => (
                      <div key={`${img}-${i}`} className="relative h-14 w-16 rounded-sm overflow-hidden border border-sand">
                        <img src={resolveImage(img)} alt="" className="h-full w-full object-cover" />
                        <button
                          type="button"
                          onClick={() =>
                            setProductForm((prev) => ({
                              ...prev,
                              images: prev.images.filter((_, idx) => idx !== i),
                            }))
                          }
                          className="absolute right-0.5 top-0.5 bg-charcoal/80 text-white text-[10px] px-1 rounded-sm"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <button type="submit" className="btn-gold flex-1 !text-xs uppercase tracking-wider">
                  <Plus className="h-4 w-4" />
                  {productForm.id ? 'Update Product' : 'Add Product'}
                </button>
                {productForm.id && (
                  <button
                    type="button"
                    onClick={() => setProductForm(emptyProduct)}
                    className="btn-outline-gold !text-xs uppercase tracking-wider"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs text-ink/65">
                Note: When custom products are added here, they appear live in the public catalogue. If empty, the built-in 11-category seed catalogue is displayed.
              </p>
              {products.length === 0 ? (
                <div className="rounded-sm border border-sand bg-white p-8 text-center text-sm text-ink/70">
                  No custom database products created yet. Use the form on the left to add products with uploaded photos.
                </div>
              ) : (
                products.map((p) => (
                  <div key={p.id} className="flex items-center justify-between gap-4 rounded-sm border border-sand bg-white p-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <img
                        src={resolveImage(p.images?.[0], 'heroLiving')}
                        alt={p.name}
                        className="h-14 w-16 shrink-0 rounded-sm object-cover bg-ivory"
                      />
                      <div className="min-w-0">
                        <h3 className="font-display text-xl font-medium text-charcoal truncate">{p.name}</h3>
                        <p className="text-xs text-ink/60">{p.category} {p.featured ? '· Featured' : ''}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setProductForm({
                            id: p.id,
                            name: p.name,
                            category: p.category,
                            shortDescription: p.shortDescription || '',
                            description: p.description || '',
                            highlightsText: (p.highlights || []).join('\n'),
                            featured: Boolean(p.featured),
                            images: p.images || [],
                          })
                        }
                        className="p-2 text-charcoal hover:text-gold-dark"
                        aria-label="Edit product"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProduct(p.id)}
                        className="p-2 text-red-600 hover:text-red-800"
                        aria-label="Delete product"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* CATEGORIES TAB */}
        {activeTab === 'categories' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form onSubmit={addCategory} className="lg:col-span-5 rounded-sm border border-sand bg-white p-6 space-y-4 h-fit">
              <h2 className="font-display text-2xl font-medium text-charcoal">Add Category</h2>
              <input
                type="text"
                required
                placeholder="Category Name"
                value={newCategory.name}
                onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
              <textarea
                rows={3}
                placeholder="Short category description"
                value={newCategory.description}
                onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
              <button type="submit" className="btn-gold w-full !text-xs uppercase tracking-wider">
                Create Category
              </button>
            </form>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 h-fit">
              {categories.map((c) => (
                <div key={c.id} className="flex items-start justify-between gap-3 rounded-sm border border-sand bg-white p-4">
                  <div>
                    <h3 className="font-display text-xl font-medium text-charcoal">{c.name}</h3>
                    <p className="text-xs text-ink/60 mt-0.5 line-clamp-2">{c.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeCategory(c.id)}
                    className="p-1.5 text-red-600 hover:text-red-800 shrink-0"
                    aria-label={`Delete ${c.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GALLERY TAB */}
        {activeTab === 'gallery' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form onSubmit={addGalleryItem} className="lg:col-span-5 rounded-sm border border-sand bg-white p-6 space-y-4 h-fit">
              <h2 className="font-display text-2xl font-medium text-charcoal">Upload Project Photo</h2>
              <input
                type="text"
                required
                placeholder="Project Title"
                value={galleryForm.title}
                onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
              <select
                value={galleryForm.category}
                onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              >
                {GALLERY_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Location (e.g. Dwarka Sector 7)"
                value={galleryForm.location}
                onChange={(e) => setGalleryForm({ ...galleryForm, location: e.target.value })}
                className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
              <select
                value={galleryForm.type}
                onChange={(e) => setGalleryForm({ ...galleryForm, type: e.target.value })}
                className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              >
                <option value="completed">Actual Completed Shree Shiv Shakti Project</option>
                <option value="inspiration">Design Inspiration</option>
              </select>
              <textarea
                rows={2}
                placeholder="Short description"
                value={galleryForm.description}
                onChange={(e) => setGalleryForm({ ...galleryForm, description: e.target.value })}
                className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-sm border border-dashed border-gold px-4 py-3 text-xs font-medium text-charcoal hover:bg-ivory">
                <Upload className="h-4 w-4 text-gold-dark" />
                <span>{uploading ? 'Uploading...' : galleryForm.image ? 'Replace Photo' : 'Select Image To Upload'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const url = await handleImageUpload(e.target.files?.[0], 'gallery');
                    if (url) setGalleryForm((prev) => ({ ...prev, image: url }));
                  }}
                />
              </label>
              {galleryForm.image && (
                <img src={galleryForm.image} alt="Upload preview" className="h-32 w-full rounded-sm object-cover border border-sand" />
              )}
              <button type="submit" className="btn-gold w-full !text-xs uppercase tracking-wider">
                Publish To Gallery
              </button>
            </form>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 h-fit">
              {gallery.length === 0 ? (
                <div className="sm:col-span-2 rounded-sm border border-sand bg-white p-8 text-center text-sm text-ink/70">
                  No custom project photos uploaded yet. Uploaded items marked as "Completed Project" appear prominently on the Our Work and Gallery pages.
                </div>
              ) : (
                gallery.map((g) => (
                  <div key={g.id} className="overflow-hidden rounded-sm border border-sand bg-white">
                    <img src={resolveImage(g.image)} alt={g.title} className="h-40 w-full object-cover" />
                    <div className="p-4 flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-dark">
                          {g.type === 'completed' ? 'Completed Project' : 'Inspiration'} · {g.category}
                        </span>
                        <h3 className="font-display text-lg font-medium text-charcoal">{g.title}</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteGalleryItem(g.id)}
                        className="p-1.5 text-red-600 hover:text-red-800"
                        aria-label="Delete gallery item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ENQUIRIES TAB */}
        {activeTab === 'enquiries' && (
          <div className="space-y-4">
            {enquiries.length === 0 ? (
              <div className="rounded-sm border border-sand bg-white p-10 text-center text-sm text-ink/70">
                No customer enquiries submitted yet.
              </div>
            ) : (
              enquiries.map((enq) => (
                <div key={enq.id} className="rounded-sm border border-sand bg-white p-5 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-2xl font-medium text-charcoal">{enq.fullName}</h3>
                      <span className="rounded-sm bg-ivory px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                        {enq.status}
                      </span>
                    </div>
                    <p className="text-ink/80">
                      <strong>Phone:</strong> {enq.phone} {enq.email ? `· ${enq.email}` : ''}
                    </p>
                    <p className="text-ink/80">
                      <strong>Location:</strong> {enq.location} · <strong>Interest:</strong> {enq.interest}
                    </p>
                    <p className="text-ink/75">{enq.message}</p>
                    {enq.referenceImageUrl && (
                      <a
                        href={enq.referenceImageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-xs font-semibold text-gold-dark underline"
                      >
                        View Attached Reference Photo
                      </a>
                    )}
                    <p className="text-xs text-ink/50">
                      {new Date(enq.createdAt).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {['Pending', 'Contacted', 'Completed'].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => updateEnquiryStatus(enq.id, st)}
                        className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                          enq.status === st
                            ? 'border-gold bg-charcoal text-gold-light'
                            : 'border-sand bg-ivory/60 text-charcoal hover:border-gold'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => deleteEnquiry(enq.id)}
                      className="p-2 text-red-600 hover:text-red-800"
                      aria-label="Delete enquiry"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && settingsForm && (
          <form onSubmit={saveSettings} className="max-w-3xl rounded-sm border border-sand bg-white p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-3xl font-medium text-charcoal">Website Settings</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-charcoal">Phone Display</label>
                <input
                  type="text"
                  value={settingsForm.phoneDisplay || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, phoneDisplay: e.target.value })}
                  className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-charcoal">WhatsApp Number (digits only)</label>
                <input
                  type="text"
                  value={settingsForm.whatsappNumber || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })}
                  className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-charcoal">Address Line 1</label>
              <input
                type="text"
                value={settingsForm.addressLine1 || ''}
                onChange={(e) => setSettingsForm({ ...settingsForm, addressLine1: e.target.value })}
                className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-charcoal">Address Line 2</label>
              <input
                type="text"
                value={settingsForm.addressLine2 || ''}
                onChange={(e) => setSettingsForm({ ...settingsForm, addressLine2: e.target.value })}
                className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-charcoal">Business Hours Note</label>
              <input
                type="text"
                value={settingsForm.businessHours || ''}
                onChange={(e) => setSettingsForm({ ...settingsForm, businessHours: e.target.value })}
                className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-charcoal">Google Business Profile URL</label>
              <input
                type="url"
                value={settingsForm.googleProfileUrl || ''}
                onChange={(e) => setSettingsForm({ ...settingsForm, googleProfileUrl: e.target.value })}
                className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-charcoal">Verified Google Rating</label>
                <input
                  type="text"
                  value={settingsForm.googleRating || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, googleRating: e.target.value })}
                  className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-charcoal">Verified Review Count</label>
                <input
                  type="number"
                  value={settingsForm.googleReviewCount ?? ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, googleReviewCount: Number(e.target.value) })}
                  className="w-full rounded-sm border border-sand px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>
            <button type="submit" className="btn-gold text-xs uppercase tracking-wider">
              Save Website Settings
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
