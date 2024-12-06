const { ipcRenderer } = window.require('electron');

class DataManager {
  constructor() {
    this.gazeDataBuffer = [];
    this.isCollecting = false;
  }

  startCollection() {
    this.isCollecting = true;
    this.gazeDataBuffer = [];
    console.log('Started gaze data collection');
  }

  stopCollection() {
    this.isCollecting = false;
    console.log(`Stopped gaze data collection. Collected ${this.gazeDataBuffer.length} samples`);
  }

  addGazeData(data) {
    if (!this.isCollecting) return;
    
    this.gazeDataBuffer.push({
      timestamp: data.timestamp,
      left_x: data.left_x,
      left_y: data.left_y,
      right_x: data.right_x,
      right_y: data.right_y
    });
  }

  clearGazeBuffer() {
    const buffer = [...this.gazeDataBuffer];
    this.gazeDataBuffer = [];
    console.log(`Cleared buffer, returning ${buffer.length} samples`);
    return buffer;
  }

  async saveStepData(sessionId, stepId, gazeData, trialData) {
    try {
      console.log(`Saving data for session ${sessionId}, step ${stepId}`);
      
      // セッションディレクトリのパスを作成
      const sessionDir = `data/${sessionId}`;
      
      // CSVデータの保存
      const csvContent = this.formatGazeDataToCsv(gazeData);
      const csvResult = await ipcRenderer.invoke('save-data', {
        type: 'csv',
        path: `${sessionDir}/${stepId}_gaze.csv`,
        content: csvContent
      });

      // JSONデータの保存
      const jsonContent = JSON.stringify({
        timestamp: new Date().toISOString(),
        gazeData: {
          sampleCount: gazeData.length,
          duration: gazeData.length > 0 ? 
            gazeData[gazeData.length - 1].timestamp - gazeData[0].timestamp : 0
        },
        ...trialData
      }, null, 2);

      const jsonResult = await ipcRenderer.invoke('save-data', {
        type: 'json',
        path: `${sessionDir}/${stepId}_trial.json`,
        content: jsonContent
      });

      console.log('Data saved successfully');
      return true;

    } catch (error) {
      console.error('Error saving data:', error);
      // エラーを通知するが、アプリケーションの実行は継続
      return false;
    }
  }

  formatGazeDataToCsv(gazeData) {
    if (!Array.isArray(gazeData) || gazeData.length === 0) {
        console.warn('Empty or invalid gaze data');
        return 'timestamp,left_x,left_y,right_x,right_y\n';  // 空のCSVを返す
    }

    const header = 'timestamp,left_x,left_y,right_x,right_y\n';
    const rows = gazeData.map(d => {
        if (!d || typeof d !== 'object') {
            console.warn('Invalid gaze data entry:', d);
            return '';
        }
        return `${d.timestamp || 0},${d.left_x || 0},${d.left_y || 0},${d.right_x || 0},${d.right_y || 0}`;
    }).filter(row => row !== '').join('\n');

    console.log(`Formatted ${gazeData.length} gaze data entries to CSV`);
    return header + rows;
}
}

export default new DataManager();
