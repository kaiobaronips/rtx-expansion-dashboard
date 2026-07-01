import { ModulePage } from "@/components/dashboard/ModulePage"
import { modulePages } from "@/lib/module-pages"

export default function LeadsPage() {
  return <ModulePage {...modulePages.leads} />
}
