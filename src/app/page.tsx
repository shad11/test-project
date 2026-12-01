import { redirect } from "next/navigation";
import { getSessionUser } from "@/services/session.service";

export default async function HomePage() {
  redirect((await getSessionUser()) ? "/todos" : "/login");
}
