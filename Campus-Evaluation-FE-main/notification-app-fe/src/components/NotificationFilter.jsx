import {
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";

const filters = [
  "All",
  "Placement",
  "Result",
  "Event",
];

export function NotificationFilter({
  value,
  onChange,
}) {
  return (
    <ToggleButtonGroup
      value={value}
      exclusive
      size="small"
      onChange={(e, value) => onChange(value)}
    >
      {filters.map((type) => (
        <ToggleButton
          key={type}
          value={type}
        >
          {type}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}