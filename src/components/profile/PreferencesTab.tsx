import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { useState } from 'react';

const PreferencesTab = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [dataSharing, setDataSharing] = useState(true);

  const toggle = (setter: (v: boolean) => void, value: boolean, label: string) => {
    setter(!value);
    toast.success(`${label} ${!value ? 'enabled' : 'disabled'}`);
  };

  return (
    <div className="space-y-6">
      <h3 className="font-semibold">Preferences</h3>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
          <div>
            <p className="text-sm font-medium">Email Notifications</p>
            <p className="text-xs text-muted-foreground">Receive updates about your performances</p>
          </div>
          <Switch checked={notifications} onCheckedChange={() => toggle(setNotifications, notifications, 'Notifications')} />
        </div>

        <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
          <div>
            <p className="text-sm font-medium">Dark Mode</p>
            <p className="text-xs text-muted-foreground">Switch to dark theme</p>
          </div>
          <Switch checked={darkMode} onCheckedChange={() => toggle(setDarkMode, darkMode, 'Dark mode')} />
        </div>

        <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
          <div>
            <p className="text-sm font-medium">Data Sharing</p>
            <p className="text-xs text-muted-foreground">Share performance data with your coach</p>
          </div>
          <Switch checked={dataSharing} onCheckedChange={() => toggle(setDataSharing, dataSharing, 'Data sharing')} />
        </div>
      </div>
    </div>
  );
};

export default PreferencesTab;
