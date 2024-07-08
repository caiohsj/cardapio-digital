import { PayloadAction, createSlice  } from "@reduxjs/toolkit";
import { IGroup } from "@/interfaces/data/group";
import { RootState } from "@/store";

type GroupsState = {
  groups: IGroup[];
};

const initialState: GroupsState = {
  groups: [],
};

const groupsSlice = createSlice({
  name: "groups",
  initialState,
  reducers: {
    fetchAll: (state, action: PayloadAction<IGroup[]>) => {
      state.groups = action.payload;
    },
  }
});

export const { fetchAll } = groupsSlice.actions;

export const allGroups = (state: RootState) => state.groups.groups;

export default groupsSlice.reducer;
