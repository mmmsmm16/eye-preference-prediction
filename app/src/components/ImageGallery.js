import React, { useEffect } from 'react';
import { Grid, Card, CardMedia, Box, useTheme } from '@mui/material';

const ImageGallery = ({ images, gazeData, showDebug = false }) => {
  const theme = useTheme();

  // デバッグモードでの視線位置表示用のスタイル
  const GazeIndicator = ({ x, y }) => (
    <Box
      sx={{
        position: 'absolute',
        left: `${x * 100}%`,
        top: `${y * 100}%`,
        width: '10px',
        height: '10px',
        borderRadius: '50%',
        backgroundColor: 'red',
        transform: 'translate(-50%, -50%)',
        opacity: 0.7,
        pointerEvents: 'none'
      }}
    />
  );

  return (
    <Box
      sx={{
        width: '100vw',
        height: '100vh',
        padding: theme.spacing(2),
        backgroundColor: 'background.default'
      }}
    >
      <Grid 
        container 
        spacing={2} 
        sx={{
          height: '100%',
          maxWidth: 1920,
          margin: '0 auto'
        }}
      >
        {images.map((image, index) => (
          <Grid item xs={6} key={index} sx={{ height: '50%' }}>
            <Card 
              sx={{ 
                height: '100%',
                position: 'relative',
                '&:hover': {
                  transform: 'scale(1.01)',
                  transition: 'transform 0.2s'
                }
              }}
            >
              <CardMedia
                component="img"
                image={image.src}
                alt={`Image ${index + 1}`}
                sx={{
                  height: '100%',
                  objectFit: 'contain',
                  backgroundColor: 'black'
                }}
              />
              {showDebug && gazeData && (
                <GazeIndicator 
                  x={(gazeData.left_x + gazeData.right_x) / 2}
                  y={(gazeData.left_y + gazeData.right_y) / 2}
                />
              )}
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ImageGallery;
