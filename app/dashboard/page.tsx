import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin-dashboard";
import { getAdminSession } from "@/lib/auth";
import { getProjects } from "@/lib/projects";
import { getCustomPartRequests } from "@/lib/custom-part-requests";
import { AdminCustomPartRequests } from "@/components/admin-custom-part-requests";
import { AdminContactEnquiries } from "@/components/admin-contact-enquiries";
import { getContactEnquiries } from "@/lib/contact-enquiries";

export const dynamic = "force-dynamic";

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ enquiryPage?: string | string[] }> }) {
  const session = await getAdminSession();
  if (!session) redirect("/login");
  const { enquiryPage } = await searchParams;
  const parsedPage = typeof enquiryPage === "string" ? Number(enquiryPage) : 1;
  const page = Number.isSafeInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const [projects, requests, inbox] = await Promise.all([
    getProjects(),
    getCustomPartRequests(),
    getContactEnquiries(page).catch(() => {
      console.error("Contact enquiry database read failed.");
      return null;
    }),
  ]);
  return <><AdminDashboard initialProjects={projects} email={session.email} /><AdminContactEnquiries inbox={inbox} /><AdminCustomPartRequests requests={requests} /></>;
}
