import Link from "next/link";
import { AdminTable } from "@/components/AdminTable";
import { StatusBadge } from "@/components/StatusBadge";
import { readJobs } from "@/lib/jobs";

export const dynamic = "force-dynamic";

export default async function AdminJobsPage() {
  const jobs = await readJobs();

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-sm font-black uppercase tracking-[0.22em] text-coral">Admin</p>
      <h1 className="mt-3 text-4xl font-black">Conversion jobs</h1>
      <div className="mt-8">
        <AdminTable headers={["Job ID", "File name", "Type", "Status", "Created date", "Download STL"]}>
          {jobs.length ? (
            jobs.map((job) => (
              <tr key={job.id}>
                <td className="whitespace-nowrap px-4 py-4 font-bold">{job.id}</td>
                <td className="whitespace-nowrap px-4 py-4">{job.fileName}</td>
                <td className="whitespace-nowrap px-4 py-4">{job.settings.type}</td>
                <td className="whitespace-nowrap px-4 py-4"><StatusBadge status={job.status} /></td>
                <td className="whitespace-nowrap px-4 py-4">{new Date(job.createdAt).toLocaleString()}</td>
                <td className="whitespace-nowrap px-4 py-4">
                  {job.status === "done" ? (
                    <a className="font-black text-coral" href={`/api/convert/download/${job.id}`}>
                      Download
                    </a>
                  ) : (
                    <Link className="font-black text-slate-500" href={`/convert/${job.id}`}>
                      View
                    </Link>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                No jobs yet.
              </td>
            </tr>
          )}
        </AdminTable>
      </div>
    </section>
  );
}
