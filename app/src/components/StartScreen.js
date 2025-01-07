import React from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem,
  Paper,
  Grid,
  TextField 
} from '@mui/material';

const StartScreen = ({
  imageSets,
  selectedSet,
  onSetSelect,
  models,
  selectedModel,
  onModelSelect,
  onStartSession,
  isConnected,
  numSteps,
  onNumStepsChange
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
            <TextField
              fullWidth
              type="number"
              label="Number of Steps"
              value={numSteps}
              onChange={(e) => onNumStepsChange(parseInt(e.target.value, 10))}
              inputProps={{ min: 1, max: 100 }}
              helperText="Enter the number of trials to perform (1-100)"
            />
          </Grid>

          <Grid item xs={12}>
            <Button
              variant="contained"
              fullWidth
              onClick={onStartSession}
              disabled={!isConnected || !selectedSet || !selectedModel || !numSteps}
            >
              Start Session
            </Button>
          </Grid>
        </Grid>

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
