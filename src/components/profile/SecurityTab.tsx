import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { useState } from 'react';
import { Lock, Shield, Monitor } from 'lucide-react';

const SecurityTab = () => {
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleChangePassword = () => {
    if (!currentPassword || !newPassword) {
      toast.error('Please fill in both fields');
      return;
    }
    if (newPassword.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }
    toast.success('Password updated successfully');
    setShowPasswordForm(false);
    setCurrentPassword('');
    setNewPassword('');
  };

  return (
    <div className="space-y-6">
      <h3 className="font-semibold">Security Settings</h3>

      <div className="space-y-4">
        <div className="p-4 border rounded-lg">
          <div className="flex items-start gap-3">
            <Lock className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium">Change Password</p>
              <p className="text-xs text-muted-foreground mb-3">Update your password to maintain account security.</p>
              {showPasswordForm ? (
                <div className="space-y-3">
                  <Input
                    type="password"
                    placeholder="Current password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                  />
                  <Input
                    type="password"
                    placeholder="New password (min. 6 chars)"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleChangePassword}>Update</Button>
                    <Button size="sm" variant="outline" onClick={() => setShowPasswordForm(false)}>Cancel</Button>
                  </div>
                </div>
              ) : (
                <Button size="sm" variant="outline" onClick={() => setShowPasswordForm(true)}>Change Password</Button>
              )}
            </div>
          </div>
        </div>

        <div className="p-4 border rounded-lg">
          <div className="flex items-start gap-3">
            <Shield className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-sm font-medium">Two-Factor Authentication</p>
              <p className="text-xs text-muted-foreground mb-3">Add an extra layer of security to your account.</p>
              <Button size="sm" variant="outline" onClick={() => toast.info('2FA setup coming soon')}>Enable 2FA</Button>
            </div>
          </div>
        </div>

        <div className="p-4 border rounded-lg">
          <div className="flex items-start gap-3">
            <Monitor className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-sm font-medium">Active Sessions</p>
              <p className="text-xs text-muted-foreground mb-3">Manage your active sessions across devices.</p>
              <div className="text-xs text-muted-foreground p-2 bg-muted/50 rounded-md">
                Current session &middot; This browser &middot; Active now
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityTab;
