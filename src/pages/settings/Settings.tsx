import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Tabs } from '../../components/ui/Tabs';
import toast from 'react-hot-toast';

export const Settings: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const [academySettings, setAcademySettings] = useState({
    name: 'Smartan Elite Sports Academy',
    email: 'admin@smartanelite.com',
    phone: '+91 98765 43210',
    address: 'Plot 45, Sports Complex Road, Banjara Hills, Hyderabad 500034',
    gstNumber: '36AABCS1234A1Z5',
  });

  const [bankSettings, setBankSettings] = useState({
    bankName: 'HDFC Bank',
    accountNumber: '50100123456789',
    ifscCode: 'HDFC0001234',
    accountHolderName: 'Smartan Elite Sports Academy Pvt Ltd',
  });

  const [emailSettings, setEmailSettings] = useState({
    smtpHost: 'smtp.gmail.com',
    smtpPort: '587',
    smtpUser: '',
    smtpPassword: '',
    fromEmail: 'noreply@smartan.com',
    fromName: 'Smartan Academy',
  });

  const handleSaveAcademy = async () => {
    setLoading(true);
    try {
      // API call would go here
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success('Academy settings saved successfully');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveEmail = async () => {
    setLoading(true);
    try {
      // API call would go here
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success('Email settings saved successfully');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };


  const tabs = [
    {
      key: 'academy',
      label: 'Academy Profile',
      content: (
        <Card>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Academy Name"
                value={academySettings.name}
                onChange={(e) =>
                  setAcademySettings({ ...academySettings, name: e.target.value })
                }
              />
              <Input
                label="Email"
                type="email"
                value={academySettings.email}
                onChange={(e) =>
                  setAcademySettings({ ...academySettings, email: e.target.value })
                }
              />
              <Input
                label="Phone"
                type="tel"
                value={academySettings.phone}
                onChange={(e) =>
                  setAcademySettings({ ...academySettings, phone: e.target.value })
                }
              />
            </div>
            <Input
              label="Address"
              value={academySettings.address}
              onChange={(e) =>
                setAcademySettings({ ...academySettings, address: e.target.value })
              }
            />
            <Input
              label="GST Number"
              value={academySettings.gstNumber}
              onChange={(e) =>
                setAcademySettings({ ...academySettings, gstNumber: e.target.value })
              }
              helper="GST registration number for tax purposes"
            />

            {/* Bank Details Section */}
            <div className="pt-6 border-t border-gray-200">
              <h3 className="text-lg font-semibold mb-4">Bank Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input
                  label="Bank Name"
                  value={bankSettings.bankName}
                  onChange={(e) =>
                    setBankSettings({ ...bankSettings, bankName: e.target.value })
                  }
                />
                <Input
                  label="Account Number"
                  value={bankSettings.accountNumber}
                  onChange={(e) =>
                    setBankSettings({ ...bankSettings, accountNumber: e.target.value })
                  }
                />
                <Input
                  label="IFSC Code"
                  value={bankSettings.ifscCode}
                  onChange={(e) =>
                    setBankSettings({ ...bankSettings, ifscCode: e.target.value })
                  }
                />
                <Input
                  label="Account Holder Name"
                  value={bankSettings.accountHolderName}
                  onChange={(e) =>
                    setBankSettings({ ...bankSettings, accountHolderName: e.target.value })
                  }
                />
              </div>
            </div>

            <Button onClick={handleSaveAcademy} isLoading={loading}>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </Card>
      ),
    },
    {
      key: 'email',
      label: 'Email Settings',
      content: (
        <Card>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="SMTP Host"
                value={emailSettings.smtpHost}
                onChange={(e) =>
                  setEmailSettings({ ...emailSettings, smtpHost: e.target.value })
                }
              />
              <Input
                label="SMTP Port"
                value={emailSettings.smtpPort}
                onChange={(e) =>
                  setEmailSettings({ ...emailSettings, smtpPort: e.target.value })
                }
              />
              <Input
                label="SMTP Username"
                value={emailSettings.smtpUser}
                onChange={(e) =>
                  setEmailSettings({ ...emailSettings, smtpUser: e.target.value })
                }
              />
              <Input
                label="SMTP Password"
                type="password"
                value={emailSettings.smtpPassword}
                onChange={(e) =>
                  setEmailSettings({ ...emailSettings, smtpPassword: e.target.value })
                }
              />
              <Input
                label="From Email"
                type="email"
                value={emailSettings.fromEmail}
                onChange={(e) =>
                  setEmailSettings({ ...emailSettings, fromEmail: e.target.value })
                }
              />
              <Input
                label="From Name"
                value={emailSettings.fromName}
                onChange={(e) =>
                  setEmailSettings({ ...emailSettings, fromName: e.target.value })
                }
              />
            </div>
            <Button onClick={handleSaveEmail} isLoading={loading}>
              <Save className="w-4 h-4 mr-2" />
              Save Email Settings
            </Button>
          </div>
        </Card>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Manage your academy settings</p>
      </div>

      {/* Tabs */}
      <Tabs tabs={tabs} />
    </div>
  );
};
