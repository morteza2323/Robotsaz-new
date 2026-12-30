import "server-only";
import { database } from "@/lib/db";

export type ContactEnquiry = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: Date | string;
};

export async function saveContactEnquiry(input: Pick<ContactEnquiry, "name" | "email" | "message">) {
  const result = await database.query<{ id: string }>(
    "INSERT INTO contact_enquiries (id, name, email, message) VALUES ($1, $2, $3, $4) RETURNING id",
    [crypto.randomUUID(), input.name, input.email, input.message],
  );
  if (!result.rows[0]) throw new Error("Contact enquiry was not saved.");
}

const pageSize = 25;

export async function getContactEnquiries(requestedPage = 1) {
  const count = await database.query<{ total: string }>("SELECT count(*) AS total FROM contact_enquiries");
  const total = Number(count.rows[0]?.total ?? 0);
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(Math.max(1, requestedPage), pageCount);
  const result = await database.query<ContactEnquiry>(
    "SELECT id, name, email, message, created_at FROM contact_enquiries ORDER BY created_at DESC, id DESC LIMIT $1 OFFSET $2",
    [pageSize, (page - 1) * pageSize],
  );
  return { enquiries: result.rows, total, page, pageCount };
}
