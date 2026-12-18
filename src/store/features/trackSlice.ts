import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TrackType } from "@/types/track";

type TrackState = {
  currentTrack: TrackType | null;
  isPlaying: boolean;
};

const initialState: TrackState = {
  currentTrack: null,
  isPlaying: false,
};

const trackSlice = createSlice({
  name: "tracks",
  initialState,
  reducers: {
    setCurrentTrack: (state, action: PayloadAction<TrackType>) => {
      state.currentTrack = action.payload;
      state.isPlaying = true;
    },

    setIsPlaying: (state, action: PayloadAction<boolean>) => {
      state.isPlaying = action.payload;
    },
  },
});

export const { setCurrentTrack, setIsPlaying } = trackSlice.actions;
export const trackSliceReducer = trackSlice.reducer;
