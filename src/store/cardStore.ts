import { create } from "zustand/react";
import type {OccasionId} from "../colors/colors.ts";

type CardStore = {
    occasion: OccasionId;
    setOccasion: (id: OccasionId) => void;
}

export const useCardStore = create<CardStore>((set) => ({
    occasion: 'default',
    setOccasion: (id) => set({occasion: id}),
}))