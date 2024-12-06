import React, { useRef } from 'react';
import { 
  Box, 
  Grid, 
  Card, 
  CardMedia, 
  Typography, 
  Button 
} from '@mui/material';

const ResultDisplay = ({ 
  images, 
  predictedIndex, 
  selectedIndex,
  confidence,
  onNext,
  onEnd,
  gazeData,
  showDebug = false 
}) => {
  const canvasRef = useRef(null);

  return (
    <Box>
      <Typography variant="h6" gutterBottom align="center" sx={{ mb: 3 }}>
        Results Comparison
      </Typography>
      
      <Grid container spacing={2}>
        {images.map((image, index) => (
          <Grid item xs={6} key={index}>
            <Card sx={{ 
              position: 'relative',
              border: (() => {
                if (index === selectedIndex && index === predictedIndex) {
                  return '4px solid #4CAF50';  // 緑: 予測と選択が一致
                } else if (index === selectedIndex) {
                  return '4px solid #2196F3';  // 青: ユーザーの選択
                } else if (index === predictedIndex) {
                  return '4px solid #FFA726';  // オレンジ: システムの予測
                }
                return 'none';
              })(),
              transition: 'transform 0.3s ease'
            }}>
              <CardMedia
                component="img"
                height="512"
                width="512"
                image={image.src}
                alt={`Image ${index + 1}`}
              />
              {(index === selectedIndex || index === predictedIndex) && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1
                  }}
                >
                  {index === selectedIndex && (
                    <Box
                      sx={{
                        backgroundColor: '#2196F3',
                        color: 'white',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontWeight: 'bold'
                      }}
                    >
                      Your Choice
                    </Box>
                  )}
                  {index === predictedIndex && (
                    <Box
                      sx={{
                        backgroundColor: '#FFA726',
                        color: 'white',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontWeight: 'bold'
                      }}
                    >
                      Predicted Choice 
                      {confidence && ` (${(confidence * 100).toFixed(1)}%)`}
                    </Box>
                  )}
                </Box>
              )}
            </Card>
          </Grid>
        ))}
      </Grid>

      {selectedIndex === predictedIndex && (
        <Typography 
          variant="h6" 
          align="center" 
          sx={{ mt: 3, color: '#4CAF50' }}
        >
          Prediction matches your choice! 🎯
        </Typography>
      )}

      {/* ボタングループを中央に配置 */}
      <Box sx={{ 
        mt: 4, 
        display: 'flex', 
        justifyContent: 'center',
        gap: 2
      }}>
        <Button
          variant="contained"
          color="primary"
          onClick={onNext}
        >
          Next Trial
        </Button>
        <Button
          variant="outlined"
          color="secondary"
          onClick={onEnd}
        >
          End Session
        </Button>
      </Box>
    </Box>
  );
};

export default ResultDisplay;
