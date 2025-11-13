import React from 'react';
import { BellIcon, GlobeAltIcon, LockClosedIcon, MoonIcon, ShieldCheckIcon } from './icons/Icons';

const SettingsCard: React.FC<{ icon: React.ReactNode, title: string, children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-sm">
        <div className="p-6 border-b border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center gap-3">
                <div className="text-neutral-500 dark:text-neutral-400">{icon}</div>
                <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">{title}</h2>
            </div>
        </div>
        <div className="p-6 space-y-4 divide-y divide-neutral-200 dark:divide-neutral-700">
            {children}
        </div>
    </div>
);

const ToggleSwitch: React.FC<{ checked: boolean; onChange: (checked: boolean) => void }> = ({ checked, onChange }) => (
    <button
      type="button"
      className={`${
        checked ? 'bg-primary' : 'bg-neutral-200 dark:bg-neutral-600'
      } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2`}
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
    >
      <span
        aria-hidden="true"
        className={`${
          checked ? 'translate-x-5' : 'translate-x-0'
        } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
      />
    </button>
);

const SettingsRow: React.FC<{ label: string; description: string; children: React.ReactNode; isFirst?: boolean }> = ({ label, description, children, isFirst }) => (
    <div className={`flex justify-between items-center ${isFirst ? '' : 'pt-4'}`}>
        <div>
            <p className="font-medium text-neutral-800 dark:text-neutral-100">{label}</p>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">{description}</p>
        </div>
        {children}
    </div>
);

interface SettingsPageProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ darkMode, setDarkMode }) => {
    const [notificationSettings, setNotificationSettings] = React.useState({
        priceAlerts: true,
        marketNews: false,
    });
     const [securitySettings, setSecuritySettings] = React.useState({
        faceId: true,
    });

    const handleNotificationToggle = (key: keyof typeof notificationSettings) => {
        setNotificationSettings(prev => ({...prev, [key]: !prev[key]}));
    };
    
    const handleSecurityToggle = (key: keyof typeof securitySettings) => {
        setSecuritySettings(prev => ({...prev, [key]: !prev[key]}));
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-neutral-100">Settings</h1>

            <SettingsCard icon={<BellIcon className="w-6 h-6"/>} title="Notifications">
                <SettingsRow label="Price Alerts" description="Get notified on significant price changes." isFirst>
                    <ToggleSwitch checked={notificationSettings.priceAlerts} onChange={() => handleNotificationToggle('priceAlerts')} />
                </SettingsRow>
                <SettingsRow label="Market News" description="Receive updates on market trends.">
                    <ToggleSwitch checked={notificationSettings.marketNews} onChange={() => handleNotificationToggle('marketNews')} />
                </SettingsRow>
            </SettingsCard>

             <SettingsCard icon={<MoonIcon className="w-6 h-6"/>} title="Appearance">
                <SettingsRow label="Dark Mode" description="Reduce eye strain in low light." isFirst>
                    <ToggleSwitch checked={darkMode} onChange={setDarkMode} />
                </SettingsRow>
                 <SettingsRow label="Language" description="Select your preferred language.">
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-neutral-600 dark:text-neutral-300">English (US)</span>
                        <button className="text-sm font-semibold text-primary hover:underline">Change</button>
                    </div>
                </SettingsRow>
            </SettingsCard>

            <SettingsCard icon={<ShieldCheckIcon className="w-6 h-6"/>} title="Security">
                <SettingsRow label="Use Face ID" description="Secure your app with biometrics." isFirst>
                    <ToggleSwitch checked={securitySettings.faceId} onChange={() => handleSecurityToggle('faceId')} />
                </SettingsRow>
                 <SettingsRow label="Change Password" description="Update your login credentials.">
                    <button className="text-sm font-semibold text-primary hover:underline">Change</button>
                </SettingsRow>
            </SettingsCard>

        </div>
    );
};