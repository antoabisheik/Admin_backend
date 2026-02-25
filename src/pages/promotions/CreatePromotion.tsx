import React, { useState, useCallback } from 'react';
import { Upload, X, ExternalLink, Eye, Save, Send } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { PromotionFormData } from '../../types';
import toast from 'react-hot-toast';

export const CreatePromotion: React.FC = () => {
  const [formData, setFormData] = useState<PromotionFormData>({
    title: '',
    description: '',
    imageUrl: '',
    linkUrl: '',
    validFrom: new Date().toISOString().split('T')[0],
    validUntil: '',
    status: 'draft',
  });
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleImageUpload = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size should be less than 5MB');
      return;
    }

    setIsUploading(true);
    try {
      // Create a local preview
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        setFormData({ ...formData, imageUrl: result });
      };
      reader.readAsDataURL(file);

      // In real implementation, upload to server/cloud storage
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success('Image uploaded successfully');
    } catch (error) {
      toast.error('Failed to upload image');
    } finally {
      setIsUploading(false);
    }
  }, [formData]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleImageUpload(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleImageUpload(files[0]);
    }
  };

  const removeImage = () => {
    setImagePreview('');
    setFormData({ ...formData, imageUrl: '' });
  };

  const handleSaveDraft = async () => {
    if (!formData.title || !formData.imageUrl) {
      toast.error('Please provide title and image');
      return;
    }

    setIsSaving(true);
    try {
      // In real implementation, call API to save draft
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success('Draft saved successfully');
    } catch (error) {
      toast.error('Failed to save draft');
    } finally {
      setIsSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!formData.title || !formData.imageUrl || !formData.linkUrl || !formData.validUntil) {
      toast.error('Please fill all required fields');
      return;
    }

    setIsSaving(true);
    try {
      // In real implementation, call API to publish promotion
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success('Promotion published successfully');
      // Reset form
      setFormData({
        title: '',
        description: '',
        imageUrl: '',
        linkUrl: '',
        validFrom: new Date().toISOString().split('T')[0],
        validUntil: '',
        status: 'draft',
      });
      setImagePreview('');
    } catch (error) {
      toast.error('Failed to publish promotion');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Create Card (Left) */}
      <div className="space-y-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Image</h3>

          {!imagePreview ? (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`
                border-2 border-dashed rounded-lg p-8 text-center transition-colors
                ${isDragging ? 'border-primary bg-primary-50' : 'border-gray-300'}
                ${isUploading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:border-primary'}
              `}
            >
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                  <Upload className="w-8 h-8 text-gray-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 mb-1">
                    Drag & drop your image here
                  </p>
                  <p className="text-xs text-gray-500 mb-3">or</p>
                  <label htmlFor="file-upload">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={isUploading}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('file-upload')?.click();
                      }}
                    >
                      {isUploading ? 'Uploading...' : 'Browse Files'}
                    </Button>
                  </label>
                  <input
                    id="file-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </div>
                <p className="text-xs text-gray-500">
                  PNG, JPG, GIF up to 5MB
                </p>
              </div>
            </div>
          ) : (
            <div className="relative">
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full h-64 object-cover rounded-lg"
              />
              <button
                onClick={removeImage}
                className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Promotion Details</h3>
          <div className="space-y-4">
            <Input
              label="Title"
              placeholder="e.g., Summer Special - 20% Off"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              helperText="Internal label for tracking"
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description <span className="text-gray-400">(optional)</span>
              </label>
              <textarea
                placeholder="Internal notes about this promotion..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
              />
            </div>

            <Input
              label="Link URL"
              type="url"
              placeholder="https://smartanelite.com/summer-offer"
              value={formData.linkUrl}
              onChange={(e) => setFormData({ ...formData, linkUrl: e.target.value })}
              required
              helperText="Where the promotion redirects when clicked"
              icon={<ExternalLink className="w-4 h-4 text-gray-400" />}
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Valid From"
                type="date"
                value={formData.validFrom}
                onChange={(e) => setFormData({ ...formData, validFrom: e.target.value })}
                required
              />
              <Input
                label="Valid Until"
                type="date"
                value={formData.validUntil}
                onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
                required
                min={formData.validFrom}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, status: 'draft' })}
                  className={`
                    flex-1 px-4 py-2 border-2 rounded-lg text-sm font-medium transition-colors
                    ${
                      formData.status === 'draft'
                        ? 'border-gray-700 bg-gray-50 text-gray-900'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }
                  `}
                >
                  Draft
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, status: 'active' })}
                  className={`
                    flex-1 px-4 py-2 border-2 rounded-lg text-sm font-medium transition-colors
                    ${
                      formData.status === 'active'
                        ? 'border-green-600 bg-green-50 text-green-900'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }
                  `}
                >
                  Active
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, status: 'inactive' })}
                  className={`
                    flex-1 px-4 py-2 border-2 rounded-lg text-sm font-medium transition-colors
                    ${
                      formData.status === 'inactive'
                        ? 'border-red-600 bg-red-50 text-red-900'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }
                  `}
                >
                  Inactive
                </button>
              </div>
            </div>
          </div>
        </Card>

        <div className="flex gap-3">
          <Button
            variant="outline"
            className="flex-1"
            onClick={handleSaveDraft}
            isLoading={isSaving && formData.status === 'draft'}
          >
            <Save className="w-4 h-4 mr-2" />
            Save Draft
          </Button>
          <Button
            variant="primary"
            className="flex-1"
            onClick={handlePublish}
            isLoading={isSaving && formData.status !== 'draft'}
          >
            <Send className="w-4 h-4 mr-2" />
            Publish Promotion
          </Button>
        </div>
      </div>

      {/* Preview Card (Right) */}
      <div>
        <Card className="sticky top-6">
          <div className="flex items-center gap-2 mb-4">
            <Eye className="w-5 h-5 text-gray-700" />
            <h3 className="text-lg font-semibold text-gray-900">Preview</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            This is how your promotion will appear
          </p>

          {/* Preview Content */}
          <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Promotion preview"
                className="w-full h-64 object-cover"
              />
            ) : (
              <div className="w-full h-64 bg-gray-100 flex items-center justify-center">
                <div className="text-center">
                  <Upload className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                  <p className="text-sm text-gray-400">Image preview</p>
                </div>
              </div>
            )}

            <div className="p-4 bg-white">
              {formData.title ? (
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {formData.title}
                </h4>
              ) : (
                <p className="text-sm text-gray-400 mb-2">Promotion title</p>
              )}

              {formData.description && (
                <p className="text-sm text-gray-600 mb-3">{formData.description}</p>
              )}

              {formData.linkUrl ? (
                <div className="flex items-center gap-2 text-sm text-primary">
                  <ExternalLink className="w-4 h-4" />
                  <span className="truncate">{formData.linkUrl}</span>
                </div>
              ) : (
                <p className="text-sm text-gray-400">Link URL will appear here</p>
              )}

              {(formData.validFrom || formData.validUntil) && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    {formData.validFrom && (
                      <span>
                        Valid from:{' '}
                        {new Date(formData.validFrom).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    )}
                    {formData.validUntil && (
                      <span>
                        Until:{' '}
                        {new Date(formData.validUntil).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-3">
                <Badge
                  variant={
                    formData.status === 'active'
                      ? 'success'
                      : formData.status === 'draft'
                      ? 'default'
                      : 'error'
                  }
                  size="sm"
                >
                  {formData.status}
                </Badge>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
