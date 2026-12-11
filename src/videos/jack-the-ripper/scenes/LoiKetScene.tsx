import React from "react";
import { AbsoluteFill } from "remotion";
import { LoiKet } from "../../../kit/scenes/LoiKet";
import { talkWindows } from "../timeline";

export const LoiKetScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#181920" }}>
      <LoiKet
        host="victorianDetective"
        talkWindows={talkWindows("loi-ket")}
        bg="#181920"
        accent="#9b1d20"
        textColor="#f5f5f5"
        line="HẸN GẶP LẠI!"
        buttonAt={45}
      />
    </AbsoluteFill>
  );
};

