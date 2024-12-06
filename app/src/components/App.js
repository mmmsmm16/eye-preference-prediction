import React, { useState, useEffect, useCallback } from 'react';
import { Container, Box, Button, Typography, LinearProgress } from '@mui/material';
import useEyeTracker from '../hooks/useEyeTracker';
import ImageGallery from './ImageGallery';
import ResultDisplay from './ResultDisplay';
import SelectionDisplay from './SelectionDisplay';
import sessionManager from '../utils/sessionManager';
import imageManager from '../utils/imageManager';
import dataManager from '../utils/dataManager';
import predictionService from '../services/predictionService';
import StartScreen from './StartScreen';

// フェーズの定義
const PHASES = {
  SELECTION: 'selection',    // 視線データ収集フェーズ
  CHOOSING: 'choosing',      // ユーザーの選択フェーズ
  PROCESSING: 'processing',  // 予測処理フェーズ
  RESULT: 'result'          // 結果表示フェーズ
};

const SPACE_KEY = 32;
const DEBUG_KEY = 68; // 'D'キー
// エラーメッセージを定数として定義
const ERROR_MESSAGES = {
  PREDICTION_FAILED: 'Prediction failed. Please try again.',
  SAVE_FAILED: 'Failed to save data. Please try again.',
  CONNECTION_ERROR: 'Connection error. Please check your connection.'
};

// サンプル画像データ（後で実際の画像に置き換え）
// サンプル画像データ
const SAMPLE_IMAGES = [
  { 
    id: 1, 
    src: 'https://picsum.photos/seed/img1/512/512'  // ランダム画像を使用
  },
  { 
    id: 2, 
    src: 'https://picsum.photos/seed/img2/512/512'
  },
  { 
    id: 3, 
    src: 'https://picsum.photos/seed/img3/512/512'
  },
  { 
    id: 4, 
    src: 'https://picsum.photos/seed/img4/512/512'
  }
];
<<<<<<< HEAD
// 利用可能なモデルの定義
const AVAILABLE_MODELS = [
  { id: 'lstm_method1', name: 'LSTM Method 1', type: 'lstm' },
  { id: 'lstm_method2', name: 'LSTM Method 2', type: 'lstm' },
  { id: 'transformer_method1', name: 'Transformer Method 1', type: 'transformer' },
  { id: 'transformer_method2', name: 'Transformer Method 2', type: 'transformer' }
];
=======
>>>>>>> 6be20b55c4b6a32f09cd57e31a34f2675e8730f8

function App() {
  // 状態管理
  const [isDebugMode, setIsDebugMode] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [phase, setPhase] = useState('selection'); // 'selection' | 'processing' | 'result'
  const [images, setImages] = useState(SAMPLE_IMAGES);
  const [selectedImage, setSelectedImage] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [sessionStarted, setSessionStarted] = useState(false);
  // エラー関連の状態を追加
  const [showErrorDialog, setShowErrorDialog] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [predictionConfidence, setPredictionConfidence] = useState(null);
  const [imageSets, setImageSets] = useState([]);
  const [currentImageSet, setCurrentImageSet] = useState(null);
  const [showConfirmEnd, setShowConfirmEnd] = useState(false);
<<<<<<< HEAD
  const [selectedModel, setSelectedModel] = useState(null);
=======

>>>>>>> 6be20b55c4b6a32f09cd57e31a34f2675e8730f8

  const { 
    gazeData, 
    isConnected: isEyeTrackerConnected, 
    error: eyeTrackerError 
  } = useEyeTracker('ws://host.docker.internal:8765');
<<<<<<< HEAD
  
  const handleModelSelect = useCallback((modelId) => {
    setSelectedModel(modelId);
  }, []);
=======
>>>>>>> 6be20b55c4b6a32f09cd57e31a34f2675e8730f8

    // 画像セットの読み込み
    useEffect(() => {
      const loadImages = async () => {
        try {
          const sets = await imageManager.loadImageSets();
          setImageSets(sets);
          
          if (sets.length > 0) {
            const firstSet = sets[0];
            imageManager.selectImageSet(firstSet);
            setCurrentImageSet(firstSet);
          }
        } catch (error) {
          console.error('Error loading image sets:', error);
          setErrorMessage('Failed to load images');
          setShowErrorDialog(true);
        }
      };
  
      loadImages();
    }, []);

  // キーボードイベントの処理
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.keyCode === SPACE_KEY && phase === 'selection') {
        handleSpacePress();
      } else if (event.keyCode === DEBUG_KEY && event.ctrlKey) {
        setIsDebugMode(prev => !prev);
      }
    };
  
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [phase]);

  // 視線データの処理
  useEffect(() => {
    if (!sessionStarted) return;
    
    if (phase === 'selection' && gazeData) {
      dataManager.addGazeData(gazeData);
    }
  }, [sessionStarted, phase, gazeData]);

  // 新しいトライアルの開始
  const startNewTrial = useCallback(() => {
    try {
      const newImages = imageManager.getRandomImages(4);
      setImages(newImages);
      setPhase(PHASES.SELECTION);
      setSelectedImage(null);
      setPrediction(null);
      setPredictionConfidence(null);
      setCurrentStep(prev => prev + 1);
      dataManager.startCollection();
    } catch (error) {
      console.error('Error starting new trial:', error);
      setErrorMessage('Failed to load new images');
      setShowErrorDialog(true);
    }
  }, [currentImageSet]);

  // セッション開始
  const startSession = useCallback(async () => {
<<<<<<< HEAD
    if (!selectedModel || !currentImageSet) {
      setErrorMessage('Please select both image set and model');
      setShowErrorDialog(true);
      return;
    }

=======
>>>>>>> 6be20b55c4b6a32f09cd57e31a34f2675e8730f8
    try {
      const sessionId = sessionManager.startNewSession();
      setSessionStarted(true);
      startNewTrial();
    } catch (error) {
      console.error('Error starting session:', error);
      setErrorMessage('Failed to start session');
      setShowErrorDialog(true);
    }
<<<<<<< HEAD
  }, [selectedModel, currentImageSet, startNewTrial]);
=======
  }, [startNewTrial]);
>>>>>>> 6be20b55c4b6a32f09cd57e31a34f2675e8730f8

  const handleEndSession = useCallback(() => {
    // セッションをリセット
    setSessionStarted(false);
    setPhase(PHASES.SELECTION);
    setSelectedImage(null);
    setPrediction(null);
    setPredictionConfidence(null);
    setCurrentStep(0);
    setCurrentImageSet(null);
  }, []);

  const handleSetSelect = useCallback((imageSet) => {
    setCurrentImageSet(imageSet);
    imageManager.selectImageSet(imageSet);
  }, []);

  // スペースキー押下時の処理
  const handleSpacePress = useCallback(async () => {
    try {
        if (phase === PHASES.SELECTION) {
            setPhase(PHASES.CHOOSING);
            dataManager.stopCollection();
            const gazeBuffer = dataManager.clearGazeBuffer();
            
            console.log('Collected gaze data:', gazeBuffer.length, 'samples');
            
            if (!gazeBuffer || gazeBuffer.length < 10) {
                throw new Error('Not enough gaze data collected');
            }

            // 視線データをセッションに保存
            sessionManager.setCurrentGazeData(gazeBuffer);

            // 予測の実行
            predictionService.getPrediction(gazeBuffer)
                .then(result => {
                    setPrediction(result.predictedIndex);
                    setPredictionConfidence(result.confidence);
                })
                .catch(error => console.error('Prediction error:', error));
        }
    } catch (error) {
        console.error('Error during phase transition:', error);
        setErrorMessage('An error occurred. Please try again.');
        setShowErrorDialog(true);
        setPhase(PHASES.SELECTION);
        dataManager.startCollection();
    }
}, [phase]);

  // 画像選択の処理
  // 画像選択のハンドラー
  const handleImageSelect = useCallback(async (imageIndex) => {
    if (phase === PHASES.CHOOSING) {
        setSelectedImage(imageIndex);
        setPhase(PHASES.RESULT);

        try {
            // 保存されていた視線データを取得
            const gazeBuffer = sessionManager.getCurrentGazeData();

            // データの保存
            const saveResult = await dataManager.saveStepData(
                sessionManager.sessionId,
                currentStep,
                gazeBuffer, // 視線データを含める
                {
                    images: images,
                    prediction: prediction,
                    selected: imageIndex,
                    confidence: predictionConfidence,
                    timestamp: new Date().toISOString()
                }
            );

            if (!saveResult) {
                console.warn('Failed to save data');
            }
        } catch (error) {
            console.error('Error saving data:', error);
        }
    }
}, [phase, prediction, predictionConfidence, currentStep, images]);

  // 次のトライアルへ
  const handleNextTrial = useCallback(() => {
    setSelectedImage(null);
    setPrediction(null);
    setPredictionConfidence(null);
    setPhase(PHASES.SELECTION);
    startNewTrial();
  }, []);

  // 終了確認ダイアログ
  const EndConfirmDialog = () => (
    <Box
      sx={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        bgcolor: 'background.paper',
        boxShadow: 24,
        p: 4,
        borderRadius: 1,
        zIndex: 1000,
        minWidth: 300,
      }}
    >
      <Typography variant="h6" gutterBottom>
        End Session?
      </Typography>
      <Typography sx={{ mb: 3 }}>
        Are you sure you want to end the current session?
      </Typography>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
        <Button onClick={() => setShowConfirmEnd(false)} color="primary">
          Cancel
        </Button>
        <Button 
          onClick={() => {
            setShowConfirmEnd(false);
            handleEndSession();
          }} 
          color="error" 
          variant="contained"
        >
          End Session
        </Button>
      </Box>
    </Box>
  );

  return (
    <Container maxWidth={false} sx={{ height: '100vh', py: 2 }}>
      {!sessionStarted ? (
        <StartScreen
          imageSets={imageSets}
          selectedSet={currentImageSet}
          onSetSelect={handleSetSelect}
<<<<<<< HEAD
          models={AVAILABLE_MODELS}
          selectedModel={selectedModel}
          onModelSelect={handleModelSelect}
=======
>>>>>>> 6be20b55c4b6a32f09cd57e31a34f2675e8730f8
          onStartSession={startSession}
          isConnected={isEyeTrackerConnected}
        />
      ) : (
        <>
          <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h5">
              Eye Preference Prediction System - {currentImageSet}
            </Typography>
            <Box>
              <Typography color={isEyeTrackerConnected ? 'success.main' : 'error.main'}>
                Eye Tracker: {isEyeTrackerConnected ? 'Connected' : 'Disconnected'}
              </Typography>
              {isDebugMode && <Typography>Debug Mode Active (Ctrl+D to toggle)</Typography>}
            </Box>
          </Box>
  
          <LinearProgress 
            variant="determinate" 
            value={currentStep * 10} 
            sx={{ mb: 2 }} 
          />
  
          {phase === PHASES.SELECTION && (
            <ImageGallery 
              images={images}
              gazeData={isDebugMode ? gazeData : null}
            />
          )}
  
          {phase === PHASES.CHOOSING && (
            <SelectionDisplay 
              images={images}
              onImageSelect={handleImageSelect}
            />
          )}
  
          {phase === PHASES.RESULT && (
            <>
              <ResultDisplay 
                images={images}
                predictedIndex={prediction}
                selectedIndex={selectedImage}
                confidence={predictionConfidence}
                gazeData={isDebugMode ? gazeData : null}
                showDebug={isDebugMode}
                onNext={handleNextTrial}
                onEnd={handleEndSession}
              />
              <Box sx={{ mt: 2, display: 'flex', justifyContent: 'between' }}>
                <Typography>
                  Step: {currentStep} | Image Set: {currentImageSet}
                </Typography>
              </Box>
            </>
          )}
        </>
      )}
  
      {showErrorDialog && (
        <Box
          sx={{
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            borderRadius: 1,
            zIndex: 1000,
            minWidth: 300,
          }}
        >
          <Typography variant="h6" component="h2" gutterBottom>
            Error
          </Typography>
          <Typography sx={{ mt: 2 }}>
            {errorMessage}
          </Typography>
          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
            <Button onClick={() => setShowErrorDialog(false)} color="primary">
              OK
            </Button>
          </Box>
        </Box>
      )}
    </Container>
  );
}

export default App;
