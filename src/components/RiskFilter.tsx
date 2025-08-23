import { ToggleButton, ToggleButtonGroup } from '@mui/material';
import React from 'react';

interface Props {
  value: string | null;
  onChange: (val: string | null) => void;
}

const RiskFilter: React.FC<Props> = ({ value, onChange }) => {
  return (
    <ToggleButtonGroup value={value} exclusive onChange={(e, val) => onChange(val)}>
      <ToggleButton value={null}>All</ToggleButton>
      <ToggleButton value="Low">Low</ToggleButton>
      <ToggleButton value="Medium">Medium</ToggleButton>
      <ToggleButton value="High">High</ToggleButton>
    </ToggleButtonGroup>
  );
};

export default RiskFilter;
