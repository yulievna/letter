// constants/colors.ts
export const occasionGradients = {
    justso: `radial-gradient(
    circle at 18% 58%,
    #8A9A7A 0%,
    #809070 22%,
    #758565 26%,
    #607050 54%,
    #4D5D3D 80%,
    #3A4A2A 100%
  )`,
    congratulate: `radial-gradient(
    circle at 18% 58%,
    #6B2D2D 0%,
    #602929 6%,
    #542524 26%,
    #421F1D 47%,
    #361B18 67%,
    #0E0E08 100%
  )`,
    support: `radial-gradient(
    circle at 28% 50%,
    #2A3A6A 0%,
    #1A2445 16%,
    #2C3965 40%,
    #0E1429 66%,
    #0C1125 84%,
    #101737 100%
  )`,
    love: `radial-gradient(
    circle at 18% 58%,
    #8A1A3A 0%,
    #540F24 26%,
    #390A19 61%,
    #250511 86%,
    #1E040E 100%
  )`,
    thanks: `radial-gradient(
    circle at 18% 58%,
    #8A6020 0%,
    #543910 46%,
    #392608 76%,
    #2C1C04 91%,
    #1E1200 100%
  )`,
    sorry: `radial-gradient(
    circle at 18% 58%,
    #3A3A5A 0%,
    #232337 6%,
    #181826 26%,
    #12121D 47%,
    #0F0F18 67%,
    #0C0C14 100%
  )`,
    default: `radial-gradient(
    circle at 18% 58%,
    #DED2C4 0%,
    #C8BBB1 57%,
    #C1B4AB 67%,
    #BEB1A8 83%,
    #BAADA5 100%
  )`,
} as const

export type OccasionId = keyof typeof occasionGradients