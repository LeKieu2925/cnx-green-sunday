import { getAdminRoster, getCatalog } from "@/lib/demo-data"
import { StudentDirectory } from "./student-directory"

export const metadata = { title: "Sinh viên" }

export default async function StudentsPage() {
  const roster = await getAdminRoster()
  const { items } = await getCatalog()
  return <StudentDirectory roster={roster} activities={items.length} />
}
