// =============================================================================
// MY FIRST CAT — Room Layout & Interaction Points Configuration (Phase 2)
// Per ARCHITECTURE.md §6 & P02 specification.
// Coordinates are percentages (0-100) inside a 3:4 fixed-aspect container.
// Back wall: top 45% (y: 0 - 45). Floor: bottom 55% (y: 45 - 100).
// =============================================================================

/**
 * Target points for cat movement.
 * Each point defines { x, y, facing } in percentage of the room.
 */
export const ROOM_POINTS = {
  // Center resting point on the cozy rug
  home: {
    x: 50,
    y: 68,
    facing: 'right',
  },

  // Food bowl: cat stands slightly right of the bowl, facing left towards it
  foodBowl: {
    x: 22,
    y: 84,
    facing: 'left',
  },

  // Water bowl: cat stands slightly right of the bowl, facing left towards it
  waterBowl: {
    x: 42,
    y: 84,
    facing: 'left',
  },

  // Cat bed: left-back floor, cat rests on the plush cushion
  bed: {
    x: 20,
    y: 53,
    facing: 'left',
  },

  // Scratching post: right-back floor, cat stands to the left facing the post
  scratchingPost: {
    x: 68,
    y: 58,
    facing: 'right',
  },

  // Hiding box: right-middle floor, cat steps into the box
  hidingBox: {
    x: 76,
    y: 68,
    facing: 'left',
  },

  // Feather wand toy: center-front floor, cat stands nearby facing the feathers
  toy: {
    x: 58,
    y: 80,
    facing: 'left',
  },

  // 5 Play spots for feather toy chase (strictly in central open rug area, no object overlaps)
  toySpot1: { x: 46, y: 62, facing: 'left' },
  toySpot2: { x: 45, y: 62, facing: 'right' },
  toySpot3: { x: 48, y: 72, facing: 'left' },
  toySpot4: { x: 46, y: 72, facing: 'right' },
  toySpot5: { x: 39, y: 66, facing: 'right' },

  // Litter tray: far right-front floor (visually far from food & water bowls)
  litterTray: {
    x: 68,
    y: 84,
    facing: 'right',
  },
};

/**
 * Predefined floor spots for Chapter 4 play mission.
 * Positioned in open rug space without overlapping any object tap areas.
 */
export const TOY_SPOTS = [
  { id: 'toySpot1', toyX: 38, toyY: 62, catX: 46, catY: 62, pointId: 'toySpot1' },
  { id: 'toySpot2', toyX: 53, toyY: 62, catX: 45, catY: 62, pointId: 'toySpot2' },
  { id: 'toySpot3', toyX: 40, toyY: 72, catX: 48, catY: 72, pointId: 'toySpot3' },
  { id: 'toySpot4', toyX: 54, toyY: 72, catX: 46, catY: 72, pointId: 'toySpot4' },
  { id: 'toySpot5', toyX: 47, toyY: 66, catX: 39, catY: 66, pointId: 'toySpot5' },
];

/**
 * 7 Interactive Room Objects.
 * Positioned with % coordinates (x, y) and width (w) for responsive scaling.
 * Rendered with z-index matching Math.round(y) for proper depth sorting.
 */
export const ROOM_OBJECTS = [
  {
    id: 'bed',
    point: 'bed',
    label: 'Cat Bed',
    x: 18,
    y: 50,
    w: 28,
  },
  {
    id: 'scratchingPost',
    point: 'scratchingPost',
    label: 'Scratching Post',
    x: 78,
    y: 52,
    w: 18,
  },
  {
    id: 'hidingBox',
    point: 'hidingBox',
    label: 'Hiding Box',
    x: 76,
    y: 68,
    w: 25,
  },
  {
    id: 'toy',
    point: 'toy',
    label: 'Feather Wand Toy',
    x: 48,
    y: 80,
    w: 18,
  },
  {
    id: 'foodBowl',
    point: 'foodBowl',
    label: 'Food Bowl',
    x: 12,
    y: 84,
    w: 14,
  },
  {
    id: 'waterBowl',
    point: 'waterBowl',
    label: 'Water Bowl',
    x: 32,
    y: 84,
    w: 14,
  },
  {
    id: 'litterTray',
    point: 'litterTray',
    label: 'Litter Tray',
    x: 80,
    y: 84,
    w: 26,
  },
];
