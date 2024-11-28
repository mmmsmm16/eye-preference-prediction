import React from 'react';
import { Box, Grid, Card, CardMedia, Typography, Button } from '@mui/material';

const SelectionDisplay = ({ images, onImageSelect }) => {
  return (
    <Box>
      <Typography variant="h6" gutterBottom align="center" sx={{ mb: 3 }}>
        Please select the image you prefer
      </Typography>
      
      <Grid container spacing={2}>
        {images.map((image, index) => (
          <Grid item xs={6} key={index}>
            <Card 
              sx={{ 
                position: 'relative',
                cursor: 'pointer',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'scale(1.02)',
                }
              }}
              onClick={() => onImageSelect(index)}
            >
              <CardMedia
                component="img"
                height="512"
                width="512"
                image={image.src}
                alt={`Image ${index + 1}`}
              />
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  bgcolor: 'rgba(0, 0, 0, 0.7)',
                  color: 'white',
                  p: 1,
                  textAlign: 'center'
                }}
              >
                Click to select
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default SelectionDisplay;
