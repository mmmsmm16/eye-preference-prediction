import React from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem,
  Paper 
} from '@mui/material';

const StartScreen = ({
  imageSets,
  selectedSet,
  onSetSelect,
  onStartSession,
  isConnected
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        mt: 8
      }}
    >
      <Typography variant="h4" gutterBottom>
        Eye Preference Prediction System
      </Typography>
      
      <Paper sx={{ p: 4, maxWidth: 400, width: '100%' }}>
        <FormControl fullWidth sx={{ mb: 3 }}>
          <InputLabel id="image-set-select-label">Select Image Set</InputLabel>
          <Select
            labelId="image-set-select-label"
            value={selectedSet || ''}
            label="Select Image Set"
            onChange={(e) => onSetSelect(e.target.value)}
          >
            {imageSets.map((set) => (
              <MenuItem key={set} value={set}>
                {set}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Button
          variant="contained"
          fullWidth
          onClick={onStartSession}
          disabled={!isConnected || !selectedSet}
        >
          Start Session
        </Button>

        {!isConnected && (
          <Typography color="error" sx={{ mt: 2, textAlign: 'center' }}>
            Eye Tracker not connected
          </Typography>
        )}
      </Paper>
    </Box>
  );
};

export default StartScreen;
