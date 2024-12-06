import React from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem,
<<<<<<< HEAD
  Paper,
  Grid 
=======
  Paper 
>>>>>>> 6be20b55c4b6a32f09cd57e31a34f2675e8730f8
} from '@mui/material';

const StartScreen = ({
  imageSets,
  selectedSet,
  onSetSelect,
<<<<<<< HEAD
  models,
  selectedModel,
  onModelSelect,
=======
>>>>>>> 6be20b55c4b6a32f09cd57e31a34f2675e8730f8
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
<<<<<<< HEAD
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <FormControl fullWidth>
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
          </Grid>

          <Grid item xs={12}>
            <FormControl fullWidth>
              <InputLabel id="model-select-label">Select Model</InputLabel>
              <Select
                labelId="model-select-label"
                value={selectedModel || ''}
                label="Select Model"
                onChange={(e) => onModelSelect(e.target.value)}
              >
                {models.map((model) => (
                  <MenuItem key={model.id} value={model.id}>
                    {model.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            <Button
              variant="contained"
              fullWidth
              onClick={onStartSession}
              disabled={!isConnected || !selectedSet || !selectedModel}
            >
              Start Session
            </Button>
          </Grid>
        </Grid>
=======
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
>>>>>>> 6be20b55c4b6a32f09cd57e31a34f2675e8730f8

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
