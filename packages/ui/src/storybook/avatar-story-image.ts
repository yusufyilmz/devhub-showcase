// Fictional portrait for shared avatar stories.
const portrait = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#c6d9d4"/>
  <path d="M7 64c2-13 12-22 25-22s23 9 25 22" fill="#235459"/>
  <circle cx="32" cy="27" r="13" fill="#b8795b"/>
  <path d="M19 30c-4-10 2-19 13-19 8 0 14 5 14 13-9 0-13-4-15-7-2 7-6 10-12 13" fill="#372629"/>
</svg>`;

export const avatarStoryImage = `data:image/svg+xml,${encodeURIComponent(portrait)}`;
