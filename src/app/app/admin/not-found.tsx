import { Empty, Title } from "@/components/admin/parts";

export default function NotFound() {
  return <><Title back={{ href: "/app/admin", label: "Overview" }}>Not found</Title><Empty title="This entry does not exist">It may have been deleted.</Empty></>;
}
