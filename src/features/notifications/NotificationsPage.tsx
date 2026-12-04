export function NotificationsPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-6">
      <h1 className="text-2xl font-semibold text-[var(--color-text-primary)]">Notifications</h1>
      <section className="surface mt-6 p-6" aria-live="polite">
        <p className="text-[var(--color-text-primary)]">Notifications are not available yet.</p>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">The connected API does not currently provide a notifications feed or read-state controls.</p>
      </section>
    </main>
  );
}
