export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account and application preferences.
        </p>
      </div>
      <div className="max-w-2xl rounded-lg border p-6">
        <h3 className="text-lg font-medium">Profile</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Update your personal information.
        </p>
        <div className="space-y-4">
          {/* Settings form would go here */}
          <p className="text-sm italic text-muted-foreground">Settings form coming soon...</p>
        </div>
      </div>
    </div>
  )
}
