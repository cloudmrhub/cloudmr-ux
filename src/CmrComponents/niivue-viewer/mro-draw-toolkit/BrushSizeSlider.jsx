import Slider, { SliderThumb } from "@mui/material/Slider";
import { Stack, Typography } from "@mui/material";

const thumbBridge = {
  color: "#fff",
  onToggle: null,
  origin: null,
};

function sliderSx(thumbColor) {
  return {
    width: "80%",
    color: "#fff",
    "& .MuiSlider-track": { backgroundColor: "#fff", border: "none" },
    "& .MuiSlider-rail": { backgroundColor: "rgba(255,255,255,0.3)" },
    "& .MuiSlider-thumb": {
      backgroundColor: thumbColor,
      border: `2px solid ${thumbColor}`,
      "&:hover, &.Mui-focusVisible, &.Mui-active": {
        boxShadow: "0 0 0 8px rgba(255,255,255,0.16)",
      },
    },
    "& .MuiSlider-mark": { backgroundColor: "#fff" },
    "& .MuiSlider-markActive": { backgroundColor: "#fff" },
    "& .MuiSlider-valueLabel": {
      backgroundColor: "#fff",
      color: "#000",
    },
  };
}

/** Slider thumb. A click (not a drag) runs `thumbBridge.onToggle`. */
function LineThicknessThumb(props) {
  const { children, ...other } = props;
  return (
    <SliderThumb
      {...other}
      onPointerDown={(event) => {
        thumbBridge.origin = { x: event.clientX, y: event.clientY, moved: false };
        if (other.onPointerDown) {
          other.onPointerDown(event);
        }
      }}
      onPointerMove={(event) => {
        const origin = thumbBridge.origin;
        if (origin && Math.hypot(event.clientX - origin.x, event.clientY - origin.y) > 4) {
          origin.moved = true;
        }
        if (other.onPointerMove) {
          other.onPointerMove(event);
        }
      }}
      onPointerUp={(event) => {
        const origin = thumbBridge.origin;
        if (other.onPointerUp) {
          other.onPointerUp(event);
        }
        if (origin && !origin.moved && thumbBridge.onToggle) {
          thumbBridge.onToggle();
        }
        thumbBridge.origin = null;
      }}
      style={{
        ...(other.style || {}),
        backgroundColor: thumbBridge.color,
        border: `2px solid ${thumbBridge.color}`,
      }}
    >
      {children}
    </SliderThumb>
  );
}

export function BrushSizeSlider({
  label,
  brushSize,
  updateBrushSize,
  /** When set, the thumb is this colour and a click toggles the colour list. */
  thumbColor,
  colorsExpanded = false,
  onThumbClick,
}) {
  const colored = Boolean(onThumbClick);
  thumbBridge.color = thumbColor || "#fff";
  thumbBridge.onToggle = onThumbClick || null;

  return (
    <Stack sx={{ mb: 0.5, px: 0.5 }} alignItems="center" width="100%">
      <Typography
        color="white"
        noWrap
        width="100%"
        marginLeft="4px"
        fontSize="12px"
        fontWeight={400}
        sx={{ userSelect: "none", lineHeight: 1.5 }}
      >
        {label}: {brushSize}
      </Typography>
      <Slider
        value={brushSize}
        sx={sliderSx(colored ? thumbBridge.color : "#fff")}
        step={2}
        min={1}
        max={15}
        marks
        components={colored ? { Thumb: LineThicknessThumb } : undefined}
        componentsProps={
          colored
            ? {
                thumb: {
                  title: colorsExpanded ? "Hide colors" : "Show colors",
                  "aria-expanded": colorsExpanded,
                },
              }
            : undefined
        }
        onChange={(_event, value) => updateBrushSize(value)}
      />
    </Stack>
  );
}
