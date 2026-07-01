import { ModulePage } from "@/components/dashboard/ModulePage"
import { modulePages } from "@/lib/module-pages"

export default function ExecutivosPage() {
  return <ModulePage {...modulePages.executivos} />
}
