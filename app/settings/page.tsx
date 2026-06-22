import { Settings, Shield, User, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

const settingsSections = [
  {
    title: "Profile Settings",
    description: "Update your personal details, email address, and avatar.",
    icon: User,
  },
  {
    title: "Security & Credentials",
    description: "Change password, enable two-factor authentication, and monitor active sessions.",
    icon: Shield,
  },
  {
    title: "Notification Preferences",
    description: "Configure system alerts, email digests, and student updates.",
    icon: Bell,
  },
];

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">System Settings</h1>
        <p className="text-sm text-muted-foreground">
          Manage system configurations, profiles, and preference parameters.
        </p>
      </div>

      {/* Settings List */}
      <div className="flex flex-col gap-4">
        {settingsSections.map((sec, idx) => {
          const Icon = sec.icon;
          return (
            <div key={idx} className="border border-border rounded-xl bg-card text-card-foreground p-5 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-sidebar-primary/20 transition-all duration-200">
              <div className="flex gap-4 items-start">
                <div className="flex aspect-square size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="space-y-0.5">
                  <h2 className="font-semibold text-base text-foreground leading-snug">
                    {sec.title}
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {sec.description}
                  </p>
                </div>
              </div>
              <Button variant="outline" className="cursor-pointer text-xs w-full sm:w-auto">
                Configure
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
