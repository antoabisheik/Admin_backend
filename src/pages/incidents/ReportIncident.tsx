import React, { useState } from 'react';
import { Plus, X, Save, AlertTriangle } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { IncidentFormData } from '../../types';
import toast from 'react-hot-toast';

export const ReportIncident: React.FC = () => {
  const [formData, setFormData] = useState<IncidentFormData>({
    dateTime: new Date().toISOString().slice(0, 16),
    location: '',
    zone: '',
    incidentType: 'safety',
    severity: 'minor',
    involvedParties: [
      {
        name: '',
        role: 'trainee',
        contactInfo: '',
      },
    ],
    description: '',
    immediateAction: '',
    witnessDetails: '',
    followUpRequired: false,
    followUpNotes: '',
  });
  const [isSaving, setIsSaving] = useState(false);

  const addInvolvedParty = () => {
    setFormData({
      ...formData,
      involvedParties: [
        ...formData.involvedParties,
        {
          name: '',
          role: 'trainee',
          contactInfo: '',
        },
      ],
    });
  };

  const removeInvolvedParty = (index: number) => {
    const updated = formData.involvedParties.filter((_, i) => i !== index);
    setFormData({ ...formData, involvedParties: updated });
  };

  const updateInvolvedParty = (
    index: number,
    field: keyof typeof formData.involvedParties[0],
    value: string
  ) => {
    const updated = formData.involvedParties.map((party, i) =>
      i === index ? { ...party, [field]: value } : party
    );
    setFormData({ ...formData, involvedParties: updated });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.location || !formData.description || !formData.immediateAction) {
      toast.error('Please fill all required fields');
      return;
    }

    if (formData.involvedParties.some((party) => !party.name)) {
      toast.error('Please provide names for all involved parties');
      return;
    }

    setIsSaving(true);
    try {
      // In real implementation, call API to save incident
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success('Incident reported successfully');

      // Reset form
      setFormData({
        dateTime: new Date().toISOString().slice(0, 16),
        location: '',
        zone: '',
        incidentType: 'safety',
        severity: 'minor',
        involvedParties: [
          {
            name: '',
            role: 'trainee',
            contactInfo: '',
          },
        ],
        description: '',
        immediateAction: '',
        witnessDetails: '',
        followUpRequired: false,
        followUpNotes: '',
      });
    } catch (error) {
      toast.error('Failed to save incident report');
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to clear the form?')) {
      setFormData({
        dateTime: new Date().toISOString().slice(0, 16),
        location: '',
        zone: '',
        incidentType: 'safety',
        severity: 'minor',
        involvedParties: [
          {
            name: '',
            role: 'trainee',
            contactInfo: '',
          },
        ],
        description: '',
        immediateAction: '',
        witnessDetails: '',
        followUpRequired: false,
        followUpNotes: '',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Header with Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-yellow-700 bg-yellow-50 px-4 py-2 rounded-lg">
          <AlertTriangle className="w-5 h-5" />
          <span className="text-sm font-medium">
            Fill out this form quickly to log an incident
          </span>
        </div>
        <div className="flex gap-3">
          <Button type="button" variant="secondary" onClick={handleReset}>
            Clear Form
          </Button>
          <Button type="submit" isLoading={isSaving}>
            <Save className="w-4 h-4 mr-2" />
            Save Incident
          </Button>
        </div>
      </div>

      {/* 1) Incident Basics */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">1. Incident Basics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Date & Time"
            type="datetime-local"
            value={formData.dateTime}
            onChange={(e) => setFormData({ ...formData, dateTime: e.target.value })}
            required
          />
          <Input
            label="Location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            placeholder="e.g., Main Gym, Reception Area"
            required
          />
          <Input
            label="Zone"
            value={formData.zone}
            onChange={(e) => setFormData({ ...formData, zone: e.target.value })}
            placeholder="e.g., Training Area, Locker Room"
          />
          <Select
            label="Incident Type"
            value={formData.incidentType}
            onChange={(e) =>
              setFormData({ ...formData, incidentType: e.target.value as any })
            }
            options={[
              { value: 'injury', label: 'Injury' },
              { value: 'equipment', label: 'Equipment Malfunction' },
              { value: 'safety', label: 'Safety Hazard' },
              { value: 'behavioral', label: 'Behavioral Issue' },
              { value: 'other', label: 'Other' },
            ]}
          />
          <Select
            label="Severity"
            value={formData.severity}
            onChange={(e) => setFormData({ ...formData, severity: e.target.value as any })}
            options={[
              { value: 'minor', label: 'Minor - No medical attention needed' },
              { value: 'moderate', label: 'Moderate - First aid required' },
              { value: 'major', label: 'Major - Medical attention required' },
              { value: 'critical', label: 'Critical - Emergency response' },
            ]}
          />
        </div>
      </Card>

      {/* 2) Involved Parties */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">2. Involved Parties</h3>
          <Button type="button" size="sm" variant="outline" onClick={addInvolvedParty}>
            <Plus className="w-4 h-4 mr-2" />
            Add Person
          </Button>
        </div>
        <div className="space-y-4">
          {formData.involvedParties.map((party, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 relative"
            >
              {formData.involvedParties.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeInvolvedParty(index)}
                  className="absolute top-2 right-2 w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center hover:bg-red-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  label="Name"
                  value={party.name}
                  onChange={(e) => updateInvolvedParty(index, 'name', e.target.value)}
                  placeholder="Full name"
                  required
                />
                <Select
                  label="Role"
                  value={party.role}
                  onChange={(e) => updateInvolvedParty(index, 'role', e.target.value)}
                  options={[
                    { value: 'trainee', label: 'Trainee' },
                    { value: 'trainer', label: 'Trainer' },
                    { value: 'staff', label: 'Staff' },
                    { value: 'visitor', label: 'Visitor' },
                  ]}
                />
                <Input
                  label="Contact Info (optional)"
                  value={party.contactInfo || ''}
                  onChange={(e) =>
                    updateInvolvedParty(index, 'contactInfo', e.target.value)
                  }
                  placeholder="Phone or email"
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 3) Incident Description */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          3. Incident Description
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              What Happened? <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              rows={4}
              placeholder="Provide a detailed description of the incident..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Immediate Action Taken <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.immediateAction}
              onChange={(e) =>
                setFormData({ ...formData, immediateAction: e.target.value })
              }
              required
              rows={3}
              placeholder="What actions were taken immediately after the incident?"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Witness Details (optional)
            </label>
            <textarea
              value={formData.witnessDetails || ''}
              onChange={(e) =>
                setFormData({ ...formData, witnessDetails: e.target.value })
              }
              rows={2}
              placeholder="Names and contact information of any witnesses..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
            />
          </div>
        </div>
      </Card>

      {/* 4) Follow-up */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">4. Follow-up</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="followUpRequired"
              checked={formData.followUpRequired}
              onChange={(e) =>
                setFormData({ ...formData, followUpRequired: e.target.checked })
              }
              className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
            />
            <label htmlFor="followUpRequired" className="text-sm font-medium text-gray-700">
              Follow-up action required
            </label>
          </div>

          {formData.followUpRequired && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Follow-up Notes
              </label>
              <textarea
                value={formData.followUpNotes || ''}
                onChange={(e) =>
                  setFormData({ ...formData, followUpNotes: e.target.value })
                }
                rows={3}
                placeholder="Describe what follow-up actions are needed..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
              />
            </div>
          )}
        </div>
      </Card>
    </form>
  );
};
