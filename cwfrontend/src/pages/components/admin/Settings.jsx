import { useState } from 'react';
import SettingsForm from '../../components/admin/SettingsForm';

export default function Settings() {
  const [settings, setSettings] = useState({
    restaurantName: "Khaja Tales",
    deliveryFee: 2.99,
    notificationEnabled: true
  });

  const handleSave = (updatedSettings) => {
    setSettings(updatedSettings);
    // Here you would typically call an API to save settings
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-pastel-dark mb-6">Settings</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-sm border border-pastel-border">
        <SettingsForm 
          initialValues={settings} 
          onSave={handleSave}
        />
      </div>
    </div>
  );
}