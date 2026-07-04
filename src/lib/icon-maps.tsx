import {
  PiMapPinLight,
  PiBedLight,
  PiWifiHighLight,
  PiForkKnifeLight,
  PiAirplaneTaxiingLight,
  PiHeadsetLight,
  PiUsersThreeLight,
  PiKeyLight,
  PiBathtubLight,
  PiSnowflakeLight,
  PiTelevisionLight,
  PiBroomLight,
  PiWineLight,
  PiShowerLight,
  PiCoatHangerLight,
  PiBasketLight,
  PiMapTrifoldLight,
  PiCarLight,
  PiCallBellLight,
} from "react-icons/pi";
import type { IconType } from "react-icons";
import type { FeatureIconKey } from "./content/features";
import type { AmenityIconKey } from "./content/amenities";

export const featureIcons: Record<FeatureIconKey, IconType> = {
  location: PiMapPinLight,
  bed: PiBedLight,
  wifi: PiWifiHighLight,
  breakfast: PiForkKnifeLight,
  pickup: PiAirplaneTaxiingLight,
  support: PiHeadsetLight,
  family: PiUsersThreeLight,
  checkin: PiKeyLight,
};

export const amenityIcons: Record<AmenityIconKey, IconType> = {
  jacuzzi: PiBathtubLight,
  ac: PiSnowflakeLight,
  tv: PiTelevisionLight,
  wifi: PiWifiHighLight,
  housekeeping: PiBroomLight,
  minibar: PiWineLight,
  shower: PiShowerLight,
  robe: PiCoatHangerLight,
  fruit: PiBasketLight,
  tours: PiMapTrifoldLight,
  transfer: PiCarLight,
  reception: PiCallBellLight,
};
