import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { DatePicker } from '../../components/ui/DatePicker';
import { trainersService } from '../../services/trainers';
import { TrainerFormData } from '../../types';
import toast from 'react-hot-toast';

export const TrainerForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = id !== 'new';

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<TrainerFormData>({
    name: '',
    email: '',
    phone: '',
    specialization: [],
    status: 'active',
    joiningDate: new Date().toISOString().split('T')[0],
  });
  const [specializationInput, setSpecializationInput] = useState('');

  useEffect(() => {
    if (isEdit) {
      fetchTrainer();
    }
  }, [id]);

  const fetchTrainer = async () => {
    try {
      const response = await trainersService.getById(id!);
      const trainer = response.data;
      setFormData({
        name: trainer.name,
        email: trainer.email,
        phone: trainer.phone,
        specialization: trainer.specialization,
        status: trainer.status,
        joiningDate: trainer.joiningDate.split('T')[0],
      });
    } catch (error) {
      toast.error('Failed to load trainer');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      if (isEdit) {
        await trainersService.update(id!, formData);
        toast.success('Trainer updated successfully');
      } else {
        await trainersService.create(formData);
        toast.success('Trainer created successfully');
      }
      navigate('/trainers');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to save trainer');
    } finally {
      setLoading(false);
    }
  };

  const addSpecialization = () => {
    if (specializationInput && !formData.specialization.includes(specializationInput)) {
      setFormData({
        ...formData,
        specialization: [...formData.specialization, specializationInput],
      });
      setSpecializationInput('');
    }
  };

  const removeSpecialization = (spec: string) => {
    setFormData({
      ...formData,
      specialization: formData.specialization.filter((s) => s !== spec),
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={() => navigate('/trainers')}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {isEdit ? 'Edit Trainer' : 'New Trainer'}
          </h1>
          <p className="text-gray-600 mt-1">
            {isEdit ? 'Update trainer information' : 'Add a new trainer to your academy'}
          </p>
        </div>
      </div>

      {/* Form */}
      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <Input
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
            <Input
              label="Phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
            <Select
              label="Status"
              value={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value as 'active' | 'inactive' })
              }
              options={[
                { value: 'active', label: 'Active' },
                { value: 'inactive', label: 'Inactive' },
              ]}
              required
            />
            <DatePicker
              label="Joining Date"
              value={formData.joiningDate}
              onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })}
              required
            />
          </div>

          {/* Specialization */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Specialization
            </label>
            <div className="flex gap-2 mb-2">
              <Input
                value={specializationInput}
                onChange={(e) => setSpecializationInput(e.target.value)}
                placeholder="e.g., Mathematics, Physics"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addSpecialization();
                  }
                }}
              />
              <Button type="button" onClick={addSpecialization}>
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.specialization.map((spec) => (
                <span
                  key={spec}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-light/10 text-primary"
                >
                  {spec}
                  <button
                    type="button"
                    onClick={() => removeSpecialization(spec)}
                    className="ml-2 text-primary hover:text-primary-hover"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3">
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate('/trainers')}
            >
              Cancel
            </Button>
            <Button type="submit" isLoading={loading}>
              {isEdit ? 'Update Trainer' : 'Create Trainer'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
