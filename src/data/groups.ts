import { IGroup } from "@/interfaces/data/group";
import { store } from "@/store";
import { fetchAll } from "@/store/reducers/groups";

interface GroupsResponse {
  data: { grupos: IGroup[] }
}

export const fetchGroups = async (): Promise<void> => {
  const res = await fetch(import.meta.env.VITE_GROUPS_ENDPOINT);
  const json: GroupsResponse = await res.json();

  store.dispatch(fetchAll(json.data.grupos));
};
