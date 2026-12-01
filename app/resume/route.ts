import { redirect } from "next/navigation";
import { person } from "@/content/profile";

/** /resume → the PDF in /public, so the URL stays stable when the file name changes. */
export function GET() {
  redirect(person.resumePath);
}
