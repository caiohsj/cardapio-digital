import { GroupList } from "@/components/GroupList";
import { useAppSelector } from "@/hooks/store";
import { allGroups } from "@/store/reducers/groups";

export function Home() {
  const groups = useAppSelector(allGroups);

  return (
    <GroupList groups={groups} />
  );
}
