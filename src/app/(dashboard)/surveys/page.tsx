export default function SurveysPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Surveys</h1>
        <p className="text-muted-foreground">
          Manage and view your active surveys.
        </p>
      </div>
      <div className="rounded-lg border border-dashed p-12 text-center">
        <h3 className="text-lg font-medium">No surveys found</h3>
        <p className="text-sm text-muted-foreground">
          You haven't created any surveys yet.
        </p>
      </div>
    </div>
  )
}
