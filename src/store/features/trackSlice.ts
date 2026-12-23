import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TrackType } from "@/types/track";
import { TRACKS } from "@/data/tracks";

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

type TrackState = {
  currentTrack: TrackType | null;
  isPlaying: boolean;
  playlist: TrackType[];
  shuffledPlaylist: TrackType[];
  isShuffled: boolean;
};

const initialState: TrackState = {
  currentTrack: null,
  isPlaying: false,
  playlist: TRACKS,
  shuffledPlaylist: [],
  isShuffled: false,
};

const trackSlice = createSlice({
  name: "track",
  initialState,
  reducers: {
    setPlaylist: (state, action: PayloadAction<TrackType[]>) => {
      state.playlist = action.payload;
      if (state.isShuffled) {
        state.shuffledPlaylist = shuffleArray(action.payload);
      }
    },

    setCurrentTrack: (state, action: PayloadAction<TrackType>) => {
      state.currentTrack = action.payload;
      state.isPlaying = true;
    },

    setIsPlaying: (state, action: PayloadAction<boolean>) => {
      state.isPlaying = action.payload;
    },

    setIsShuffled: (state, action: PayloadAction<boolean>) => {
      state.isShuffled = action.payload;
      if (action.payload) {
        state.shuffledPlaylist = shuffleArray(state.playlist);
      } else {
        state.shuffledPlaylist = [];
      }
    },

    setNextTrack: (state) => {
      if (!state.currentTrack) return;

      if (state.isShuffled) {
        const activeList =
          state.shuffledPlaylist.length > 0
            ? state.shuffledPlaylist
            : state.playlist;
        const currentIndex = activeList.findIndex(
          (track) => track.id === state.currentTrack?.id,
        );

        if (currentIndex !== -1 && currentIndex < activeList.length - 1) {
          state.currentTrack = activeList[currentIndex + 1];
        } else {
          const newShuffled = shuffleArray(state.playlist);

          if (
            newShuffled.length > 1 &&
            newShuffled[0].id === state.currentTrack.id
          ) {
            state.currentTrack = newShuffled[1];
          } else {
            state.currentTrack = newShuffled[0];
          }
          state.shuffledPlaylist = newShuffled;
        }
        state.isPlaying = true;
      } else {
        const currentIndex = state.playlist.findIndex(
          (track) => track.id === state.currentTrack?.id,
        );

        if (currentIndex !== -1 && currentIndex < state.playlist.length - 1) {
          state.currentTrack = state.playlist[currentIndex + 1];
          state.isPlaying = true;
        } else {
          state.isPlaying = false;
        }
      }
    },

    setPrevTrack: (state) => {
      const activeList = state.isShuffled
        ? state.shuffledPlaylist
        : state.playlist;
      if (!state.currentTrack || activeList.length === 0) return;

      const currentIndex = activeList.findIndex(
        (track) => track.id === state.currentTrack?.id,
      );

      if (currentIndex > 0) {
        state.currentTrack = activeList[currentIndex - 1];
        state.isPlaying = true;
      }
    },
  },
});

export const {
  setPlaylist,
  setCurrentTrack,
  setIsPlaying,
  setIsShuffled,
  setNextTrack,
  setPrevTrack,
} = trackSlice.actions;

export const trackSliceReducer = trackSlice.reducer;
