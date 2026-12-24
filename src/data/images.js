import heroLiving from '../assets/images/hero-living.jpg';
import heroBedroom from '../assets/images/hero-bedroom.jpg';
import heroOffice from '../assets/images/hero-office.jpg';
import heroLounge from '../assets/images/hero-lounge.jpg';
import catWallpaper from '../assets/images/cat-wallpaper.jpg';
import catWallpaper3d from '../assets/images/cat-wallpaper-3d.jpg';
import catWallpaper3dMoon from '../assets/images/cat-wallpaper-3d-moon.jpg';
import catWallpaperDesigner from '../assets/images/cat-wallpaper-designer.jpg';
import catWallpaperFloral from '../assets/images/cat-wallpaper-floral.jpg';
import catWallpaperFloralGold from '../assets/images/cat-wallpaper-floral-gold.jpg';
import catWallpaperFloralGarden from '../assets/images/cat-wallpaper-floral-garden.jpg';
import catWallpaperFloralArch from '../assets/images/cat-wallpaper-floral-arch.jpg';
import catWallpaperFloralRoses from '../assets/images/cat-wallpaper-floral-roses.jpg';
import catWallpaperCustomLeaves from '../assets/images/cat-wallpaper-custom-leaves.jpg';
import catWallpaperCustomPalms from '../assets/images/cat-wallpaper-custom-palms.jpg';
import catWallpaperCustomTropical from '../assets/images/cat-wallpaper-custom-tropical.jpg';
import customWpKidsAlphabet from '../assets/images/custom-wp-kids-alphabet.jpg';
import customWpKidsCastle from '../assets/images/custom-wp-kids-castle.jpg';
import customWpKidsFairies from '../assets/images/custom-wp-kids-fairies.jpg';
import customWpKidsJungle from '../assets/images/custom-wp-kids-jungle.jpg';
import customWpKidsCaptain from '../assets/images/custom-wp-kids-captain.jpg';
import customWpKidsPrincess from '../assets/images/custom-wp-kids-princess.jpg';
import customWpKidsSpace from '../assets/images/custom-wp-kids-space.jpg';
import customWpKidsDeerGiraffe from '../assets/images/custom-wp-kids-deer-giraffe.jpg';
import customWpKidsTurtleParty from '../assets/images/custom-wp-kids-turtle-party.jpg';
import customWpKidsPinkElephant from '../assets/images/custom-wp-kids-pink-elephant.jpg';
import customWpKidsSuperheroes from '../assets/images/custom-wp-kids-superheroes.jpg';
import customWpKidsUnderwater from '../assets/images/custom-wp-kids-underwater.jpg';
import catFlooringWood from '../assets/images/cat-flooring-wood.jpg';
import catCurtains from '../assets/images/cat-curtains.jpg';
import catOfficeCarpet from '../assets/images/cat-office-carpet.jpg';
import catUvMarble from '../assets/images/cat-uv-marble.jpg';
import catWallPanels from '../assets/images/cat-wall-panels.jpg';
import catArtificialGrass from '../assets/images/cat-artificial-grass.svg';
import catGrassWall from '../assets/images/cat-grass-wall.jpg';
import catGrassRoll from '../assets/images/cat-grass-roll.jpg';
import catGrassBalcony from '../assets/images/cat-grass-balcony.jpg';
import catGrassGarden from '../assets/images/cat-grass-garden.jpg';
import catArtwork from '../assets/images/cat-artwork.jpg';
import catHomeDecor from '../assets/images/cat-home-decor.jpg';
import catPamphlet from '../assets/images/cat-pamphlet.svg';

export const IMAGE_MAP = {
  heroLiving,
  heroBedroom,
  heroOffice,
  heroLounge,
  catWallpaper,
  catWallpaper3d,
  catWallpaper3dMoon,
  catWallpaperDesigner,
  catWallpaperFloral,
  catWallpaperFloralGold,
  catWallpaperFloralGarden,
  catWallpaperFloralArch,
  catWallpaperFloralRoses,
  catWallpaperCustomLeaves,
  catWallpaperCustomPalms,
  catWallpaperCustomTropical,
  customWpKidsAlphabet,
  customWpKidsCastle,
  customWpKidsFairies,
  customWpKidsJungle,
  customWpKidsCaptain,
  customWpKidsPrincess,
  customWpKidsSpace,
  customWpKidsDeerGiraffe,
  customWpKidsTurtleParty,
  customWpKidsPinkElephant,
  customWpKidsSuperheroes,
  customWpKidsUnderwater,
  catFlooringWood,
  catCurtains,
  catOfficeCarpet,
  catUvMarble,
  catWallPanels,
  catArtificialGrass,
  catGrassWall,
  catGrassRoll,
  catGrassBalcony,
  catGrassGarden,
  catArtwork,
  catHomeDecor,
  catPamphlet,
};

export function resolveImage(srcOrKey, fallbackKey = 'heroLiving') {
  if (!srcOrKey) return IMAGE_MAP[fallbackKey] || heroLiving;
  if (IMAGE_MAP[srcOrKey]) return IMAGE_MAP[srcOrKey];
  return srcOrKey;
}
