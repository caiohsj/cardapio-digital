import { GroupList } from "@/components/GroupList";
import { groups } from "@/data/groups";

export function Home() {
  return (
    <GroupList groups={groups} />
  );
}
