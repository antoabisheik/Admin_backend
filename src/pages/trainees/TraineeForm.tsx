import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { DatePicker } from '../../components/ui/DatePicker';
import { traineesService } from '../../services/trainees';
import { TraineeFormData } from '../../types';
import toast from 'react-hot-toast';

export const TraineeForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = id !== 'new';

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<TraineeFormData>({
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: 'male',
    address: '',
    status: 'active',
    joiningDate: new Date().toISOString().split('T')[0],
    course: '',
    feeStructure: {
      amount: 0,
      frequency: 'monthly',
      dueDate: 1,
    },
  });

  useEffect(() => {
    if (isEdit) {
      fetchTrainee();
    }
  }, [id]);

  const fetchTrainee = async () => {
    try {
      const response = await traineesService.getById(id!);
      const trainee = response.data;
      setFormData({
        name: trainee.name,
        email: trainee.email,
        phone: trainee.phone,
        parentName: trainee.parentName,
        parentPhone: trainee.parentPhone,
        dateOfBirth: trainee.dateOfBirth.split('T')[0],
        gender: trainee.gender,
        address: trainee.address,
        status: trainee.status,
        joiningDate: trainee.joiningDate.split('T')[0],
        course: trainee.course,
        batchNumber: trainee.batchNumber,
        feeStructure: trainee.feeStructure,
      });
    } catch (error) {
      toast.error('Failed to load trainee');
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
        await traineesService.update(id!, formData);
        toast.success('Trainee updated successfully');
      } else {
        await traineesService.create(formData);
        toast.success('Trainee created successfully');
      }
      navigate('/trainees');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to save trainee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={() => navigate('/trainees')}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {isEdit ? 'Edit Trainee' : 'New Trainee'}
          </h1>
          <p className="text-gray-600 mt-1">
            {isEdit ? 'Update trainee information' : 'Add a new trainee to your academy'}
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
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
            <DatePicker
              label="Date of Birth"
              value={formData.dateOfBirth}
              onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
              required
            />
            <Select
              label="Gender"
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
              options={[
                { value: 'male', label: 'Male' },
                { value: 'female', label: 'Female' },
                { value: 'other', label: 'Other' },
              ]}
              required
            />
            <Input
              label="Address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              required
            />
          </div>
        </Card>

        {/* Parent Information */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Parent/Guardian Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Parent Name"
              value={formData.parentName || ''}
              onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
            />
            <Input
              label="Parent Phone"
              type="tel"
              value={formData.parentPhone || ''}
              onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
            />
          </div>
        </Card>

        {/* Course Information */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Course Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Course"
              value={formData.course}
              onChange={(e) => setFormData({ ...formData, course: e.target.value })}
              required
            />
            <Input
              label="Batch Number"
              value={formData.batchNumber || ''}
              onChange={(e) => setFormData({ ...formData, batchNumber: e.target.value })}
            />
            <Select
              label="Status"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
              options={[
                { value: 'active', label: 'Active' },
                { value: 'inactive', label: 'Inactive' },
                { value: 'graduated', label: 'Graduated' },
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
        </Card>

        {/* Fee Structure */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Fee Structure</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Input
              label="Fee Amount"
              type="number"
              value={formData.feeStructure.amount}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  feeStructure: { ...formData.feeStructure, amount: Number(e.target.value) },
                })
              }
              required
            />
            <Select
              label="Frequency"
              value={formData.feeStructure.frequency}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  feeStructure: { ...formData.feeStructure, frequency: e.target.value as any },
                })
              }
              options={[
                { value: 'monthly', label: 'Monthly' },
                { value: 'quarterly', label: 'Quarterly' },
                { value: 'yearly', label: 'Yearly' },
              ]}
              required
            />
            <Input
              label="Due Date (Day of Month)"
              type="number"
              min="1"
              max="31"
              value={formData.feeStructure.dueDate}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  feeStructure: { ...formData.feeStructure, dueDate: Number(e.target.value) },
                })
              }
              required
            />
          </div>
        </Card>

        {/* Actions */}
        <div className="flex justify-end space-x-3">
          <Button type="button" variant="secondary" onClick={() => navigate('/trainees')}>
            Cancel
          </Button>
          <Button type="submit" isLoading={loading}>
            {isEdit ? 'Update Trainee' : 'Create Trainee'}
          </Button>
        </div>
      </form>
    </div>
  );
};
