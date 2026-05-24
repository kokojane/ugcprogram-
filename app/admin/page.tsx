import { getApplications } from "@/lib/store";

const SECRET = "ditto2026";

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ key?: string }>;
}) {
  const params = await searchParams;

  if (params.key !== SECRET) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔒</div>
          <div className="font-mono text-xs uppercase tracking-widest text-[#F5F0E8]/30">
            Access denied
          </div>
        </div>
      </div>
    );
  }

  const apps = getApplications();

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F0E8] px-6 py-12">
      <div className="max-w-4xl mx-auto">
        {/* header */}
        <div className="mb-10 border-b-2 border-[#FF1F6A] pb-6">
          <div className="font-mono text-xs uppercase tracking-widest text-[#FF1F6A] mb-2">
            Admin · Ditto Creator Program
          </div>
          <h1 className="font-black text-4xl text-[#F5F0E8]">
            Applications
          </h1>
          <div className="mt-2 font-mono text-sm text-[#F5F0E8]/40">
            {apps.length} received · {3 - apps.length > 0 ? `${3 - apps.length} spot${3 - apps.length > 1 ? "s" : ""} remaining` : "All spots filled"}
          </div>
        </div>

        {/* list */}
        {apps.length === 0 ? (
          <div className="text-center py-24 font-mono text-sm text-[#F5F0E8]/20">
            No applications yet.
          </div>
        ) : (
          <div className="space-y-4">
            {apps.map((app, i) => (
              <div
                key={app.id}
                className="border border-[#F5F0E8]/8 p-6 hover:border-[#FF1F6A]/25 transition-colors"
              >
                {/* top row */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#FF1F6A]">#{i + 1}</span>
                      <span className="font-bold text-xl">{app.name}</span>
                      {app.experienced && (
                        <span className="font-mono text-[9px] uppercase tracking-widest text-[#F5F0E8]/40 border border-[#F5F0E8]/15 px-2 py-0.5">
                          Ditto user
                        </span>
                      )}
                    </div>
                    <div className="font-mono text-sm text-[#FF1F6A] mt-1">{app.email}</div>
                    <div className="text-sm text-[#F5F0E8]/40 mt-1">
                      {app.college}
                      {app.gradYear ? ` · Class of ${app.gradYear}` : ""}
                    </div>
                  </div>
                  <div className="font-mono text-xs text-[#F5F0E8]/25 shrink-0">
                    {new Date(app.submittedAt).toLocaleDateString("en-US", {
                      month: "short", day: "numeric",
                    })}{" "}
                    {new Date(app.submittedAt).toLocaleTimeString("en-US", {
                      hour: "2-digit", minute: "2-digit",
                    })}
                  </div>
                </div>

                {/* handles + video */}
                <div className="flex flex-wrap gap-x-5 gap-y-1 mb-4 font-mono text-xs text-[#F5F0E8]/40">
                  {app.tiktok && <span>TikTok: {app.tiktok.startsWith("@") ? app.tiktok : `@${app.tiktok}`}</span>}
                  {app.instagram && <span>IG: {app.instagram.startsWith("@") ? app.instagram : `@${app.instagram}`}</span>}
                  {app.videoUrl && (
                    <a
                      href={app.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FFE548] hover:underline"
                    >
                      Video sample ↗
                    </a>
                  )}
                </div>

                {/* pitch */}
                <div className="border-t border-[#F5F0E8]/6 pt-4">
                  <div className="font-mono text-[9px] uppercase tracking-widest text-[#F5F0E8]/25 mb-2">
                    Pitch
                  </div>
                  <div className="text-sm text-[#F5F0E8]/70 leading-relaxed">
                    {app.pitch}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
