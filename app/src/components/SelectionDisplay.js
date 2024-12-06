import React from 'react';
<<<<<<< HEAD
import { Box, Grid, Card, CardMedia, Typography } from '@mui/material';
import { useResponsiveImageSize } from '../hooks/useResponsiveImageSize';

const SelectionDisplay = ({ images, onImageSelect }) => {
  const { imageHeight, imageWidth } = useResponsiveImageSize('selection');

  return (
    <Box sx={{ 
      minHeight: 'calc(100vh - 160px)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'  // 垂直方向の中央揃え
    }}>
      <Typography variant="h6" align="center" sx={{ mb: 4 }}>
        Please select the image you prefer
      </Typography>
      
      <Box sx={{ 
        maxWidth: imageWidth * 2 + 32,
        width: '100%',
        margin: '0 auto'
      }}>
        <Grid container spacing={4}>
=======
import { Box, Grid, Card, CardMedia, Typography, Button } from '@mui/material';

const SelectionDisplay = ({ images, onImageSelect }) => {
  return (
    <Box>
      <Typography variant="h6" gutterBottom align="center" sx={{ mb: 3 }}>
        Please select the image you prefer
      </Typography>
      
      <Grid container spacing={2}>
>>>>>>> 6be20b55c4b6a32f09cd57e31a34f2675e8730f8
        {images.map((image, index) => (
          <Grid item xs={6} key={index}>
            <Card 
              sx={{ 
<<<<<<< HEAD
                width: imageWidth,
                height: imageWidth,
=======
                position: 'relative',
>>>>>>> 6be20b55c4b6a32f09cd57e31a34f2675e8730f8
                cursor: 'pointer',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'scale(1.02)',
                }
              }}
              onClick={() => onImageSelect(index)}
            >
<<<<<<< HEAD
              <Box sx={{ 
                width: '100%',
                height: '100%',
                position: 'relative'
              }}>
                <CardMedia
                  component="img"
                  image={image.src}
                  alt={`Image ${index + 1}`}
                  sx={{ 
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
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
=======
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
>>>>>>> 6be20b55c4b6a32f09cd57e31a34f2675e8730f8
              </Box>
            </Card>
          </Grid>
        ))}
<<<<<<< HEAD
        </Grid>
      </Box>
=======
      </Grid>
>>>>>>> 6be20b55c4b6a32f09cd57e31a34f2675e8730f8
    </Box>
  );
};

export default SelectionDisplay;
