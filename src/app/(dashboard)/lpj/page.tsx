export default function LPJPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">LPJ Reports</h1>
        <p className="text-muted-foreground">
          Manage your Laporan Pertanggung Jawaban submissions.
        </p>
      </div>
      <div className="rounded-lg border border-dashed p-12 text-center">
        <h3 className="text-lg font-medium">No reports found</h3>
        <p className="text-sm text-muted-foreground">
          Submit your first LPJ report to get started.
        </p>
      </div>
    </div>
  )
}
