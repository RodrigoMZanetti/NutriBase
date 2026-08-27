import neck from "../assets/neck.png";
import chest from "../assets/chest.png";
import waist from "../assets/waist.png";
import abdomen from "../assets/abdomen.png";
import arm from "../assets/arm.png";
import hip from "../assets/hip.png";
import thigh from "../assets/thigh.png";
import calf from "../assets/calf.png";

const fieldImage: Record<string, string> = {
  neck,
  chest,
  waist,
  abdomen,
  hip,
  rightArm: arm,
  leftArm: arm,
  rightThigh: thigh,
  leftThigh: thigh,
  rightCalf: calf,
  leftCalf: calf,
};

export default fieldImage;
