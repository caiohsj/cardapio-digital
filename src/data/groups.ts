import { IGroup } from "@/interfaces/data/group";
import { store } from "@/store";
import { fetchAll } from "@/store/reducers/groups";

interface GroupsResponse {
  data: { Grupo: IGroup[] }
}

export const fetchGroups = async (): Promise<void> => {
  const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/v1/michael/grupos`);
  const json: GroupsResponse = await res.json();

  store.dispatch(fetchAll(json.data.Grupo));
};
